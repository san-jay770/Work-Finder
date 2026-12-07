import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Send,
  Sparkles,
  Bot,
  User,
  Plus,
  Trash2,
  Briefcase,
  HelpCircle,
  GraduationCap,
  MessageSquare,
  CheckCircle2,
  ChevronRight,
  BookOpen,
  Lightbulb,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useAI } from '../../context/AIContext';
import { useRegistration } from '../../context/RegistrationContext';
import { useJobs } from '../../context/JobContext';
import { InterviewQuestion } from '../../types/ai';
import { AIDemoBadge } from '../../components/ai/AIDemoBadge';

export const WorkerCareerAssistantPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    activeConversation,
    sendCareerMessage,
    startNewCareerConversation,
    clearCareerConversation,
    isCareerAssistantLoading,
    getInterviewQuestions,
  } = useAI();
  const { savedProfile } = useRegistration();
  const { allJobs } = useJobs();

  const [inputMessage, setInputMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'CHAT' | 'INTERVIEW_PREP'>('CHAT');

  // Interview Prep state
  const [interviewRole, setInterviewRole] = useState(
    savedProfile?.fullTimeProfessionalDetails?.preferredRole ||
      savedProfile?.partTimePreferences?.preferredRole ||
      'Software Developer'
  );
  const [interviewType, setInterviewType] = useState<'HR' | 'Technical' | 'General'>('Technical');
  const [interviewQuestions, setInterviewQuestions] = useState<InterviewQuestion[]>([]);
  const [selectedQuestion, setSelectedQuestion] = useState<InterviewQuestion | null>(null);
  const [userPracticeAnswer, setUserPracticeAnswer] = useState('');
  const [feedbackResult, setFeedbackResult] = useState<{
    clarity: string;
    strengths: string[];
    tips: string[];
  } | null>(null);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversation?.messages, isCareerAssistantLoading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isCareerAssistantLoading) return;
    const msg = inputMessage;
    setInputMessage('');
    await sendCareerMessage(msg);
  };

  const handleLoadInterviewQuestions = async () => {
    setIsGeneratingQuestions(true);
    setFeedbackResult(null);
    setUserPracticeAnswer('');
    try {
      const qs = await getInterviewQuestions(interviewRole, interviewType, 'Fresher to 2 Years');
      setInterviewQuestions(qs);
      if (qs.length > 0) setSelectedQuestion(qs[0]);
    } finally {
      setIsGeneratingQuestions(false);
    }
  };

  const handleEvaluatePracticeAnswer = () => {
    if (!userPracticeAnswer.trim()) return;
    setFeedbackResult({
      clarity: 'Strong and articulate response.',
      strengths: [
        'Well structured with practical examples.',
        'Directly answers the primary question.',
        'Positive and professional tone.',
      ],
      tips: [
        'Remember to pause briefly after your main point before summarizing.',
        'Mention specific metrics where possible (e.g., number of customers served or projects completed).',
      ],
    });
  };

  const suggestedQuestions = [
    'Which jobs suit my profile?',
    'How can I improve my resume?',
    'What skills should I learn?',
    'Help me prepare for an interview',
    'How can I get my first job in Tamil Nadu?',
  ];

  return (
    <ResponsiveContainer>
      <TopHeader showLocation showRoleBadge />

      <div className="flex-1 overflow-y-auto pb-6 flex flex-col">
        <div className="p-4 sm:p-5 flex-1 flex flex-col space-y-4">
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-2 border-b border-[#E1EAE5]">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#E7F6EE] text-[#008C52] flex items-center justify-center font-bold shadow-2xs">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-base font-bold text-[#17231D] flex items-center gap-2">
                  AI Career Assistant
                  <AIDemoBadge showText={false} />
                </h1>
                <p className="text-[11px] text-[#718078]">Grounded in your JobNest profile and active listings</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={startNewCareerConversation}
                className="px-2.5 py-1.5 bg-white border border-[#E1EAE5] hover:bg-[#F7FAF8] text-[#17231D] text-xs font-semibold rounded-xl flex items-center gap-1 shadow-2xs"
                title="New Chat Session"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New</span>
              </button>
            </div>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-[#F7FAF8] rounded-2xl border border-[#E1EAE5]">
            <button
              onClick={() => setActiveTab('CHAT')}
              className={`py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                activeTab === 'CHAT' ? 'bg-white shadow-2xs text-[#008C52]' : 'text-[#718078]'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Career Guidance Chat</span>
            </button>
            <button
              onClick={() => setActiveTab('INTERVIEW_PREP')}
              className={`py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                activeTab === 'INTERVIEW_PREP' ? 'bg-white shadow-2xs text-[#008C52]' : 'text-[#718078]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Interview Preparation</span>
            </button>
          </div>

          {/* TAB 1: Chat Conversation */}
          {activeTab === 'CHAT' && (
            <div className="flex-1 flex flex-col justify-between space-y-4">
              {/* Message List */}
              <div className="space-y-3.5 flex-1 overflow-y-auto pr-1">
                {activeConversation?.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                        msg.role === 'user' ? 'bg-[#17231D] text-white' : 'bg-[#E7F6EE] text-[#008C52]'
                      }`}
                    >
                      {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>

                    <div
                      className={`max-w-[85%] sm:max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-[#008C52] text-white rounded-tr-xs shadow-xs'
                          : 'bg-[#F7FAF8] text-[#17231D] rounded-tl-xs border border-[#E1EAE5]'
                      }`}
                    >
                      <div className="whitespace-pre-line">{msg.content}</div>

                      {/* Follow-up suggestions */}
                      {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                        <div className="mt-3 pt-2.5 border-t border-[#E1EAE5]/60 space-y-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#718078] block">
                            Suggested follow-ups:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {msg.suggestedFollowUps.map((sug, idx) => (
                              <button
                                key={idx}
                                onClick={() => sendCareerMessage(sug)}
                                className="px-2.5 py-1 bg-white hover:bg-[#E7F6EE] text-[#008C52] text-[11px] font-semibold rounded-lg border border-[#E1EAE5] transition text-left"
                              >
                                {sug}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isCareerAssistantLoading && (
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#E7F6EE] text-[#008C52] flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] text-xs text-[#718078] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#008C52] animate-ping" />
                      <span>Thinking with JobNest Career Intelligence...</span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Suggested Questions Pills */}
              <div className="pt-2">
                <span className="text-[10px] font-bold text-[#718078] uppercase tracking-wider block mb-1.5">
                  Try Asking:
                </span>
                <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                  {suggestedQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => sendCareerMessage(q)}
                      className="px-2.5 py-1 bg-white hover:bg-[#F1FAF5] text-[#17231D] text-[11px] font-semibold rounded-xl border border-[#E1EAE5] shrink-0 transition"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Input Form */}
              <form onSubmit={handleSend} className="relative flex items-center gap-2 pt-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask a question about your career, skills, or jobs..."
                  className="w-full h-12 pl-4 pr-12 bg-white border border-[#E1EAE5] rounded-2xl text-xs text-[#17231D] focus:border-[#008C52] focus:ring-1 focus:ring-[#008C52] outline-none shadow-2xs transition"
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim() || isCareerAssistantLoading}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center absolute right-1.5 transition ${
                    inputMessage.trim() && !isCareerAssistantLoading
                      ? 'bg-[#008C52] hover:bg-[#006B40] text-white cursor-pointer shadow-xs'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {/* TAB 2: Interview Preparation */}
          {activeTab === 'INTERVIEW_PREP' && (
            <div className="space-y-5 animate-in fade-in">
              <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] space-y-3">
                <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider">
                  Configure Interview Simulator
                </h3>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="text-[11px] font-semibold text-[#17231D] block mb-1">Target Role</label>
                    <input
                      type="text"
                      value={interviewRole}
                      onChange={(e) => setInterviewRole(e.target.value)}
                      placeholder="e.g. Retail Cashier / React Developer"
                      className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-[#17231D] block mb-1">Interview Type</label>
                    <select
                      value={interviewType}
                      onChange={(e) => setInterviewType(e.target.value as any)}
                      className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                    >
                      <option value="Technical">Technical Interview</option>
                      <option value="HR">HR & Culture Interview</option>
                      <option value="General">General / Behavioral</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleLoadInterviewQuestions}
                  disabled={isGeneratingQuestions}
                  className="w-full py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Practice Questions</span>
                </button>
              </div>

              {/* Questions List */}
              {interviewQuestions.length > 0 && (
                <div className="space-y-4">
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {interviewQuestions.map((q, idx) => (
                      <button
                        key={q.id}
                        onClick={() => {
                          setSelectedQuestion(q);
                          setFeedbackResult(null);
                          setUserPracticeAnswer('');
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-bold shrink-0 transition ${
                          selectedQuestion?.id === q.id
                            ? 'bg-[#008C52] text-white shadow-xs'
                            : 'bg-white border border-[#E1EAE5] text-[#17231D]'
                        }`}
                      >
                        Question #{idx + 1}
                      </button>
                    ))}
                  </div>

                  {selectedQuestion && (
                    <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] space-y-4 shadow-xs">
                      <div>
                        <span className="text-[10px] font-bold text-[#008C52] uppercase tracking-wider block">
                          {selectedQuestion.category} Question
                        </span>
                        <h3 className="font-bold text-sm text-[#17231D] mt-1">{selectedQuestion.question}</h3>
                      </div>

                      <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] text-xs space-y-1">
                        <span className="font-bold text-[#008C52] text-[11px] block">Suggested Answer Structure:</span>
                        <p className="text-[#17231D] text-xs leading-relaxed">
                          {selectedQuestion.suggestedAnswerStructure}
                        </p>
                        <span className="text-[11px] text-[#718078] flex items-start gap-1.5 pt-1">
                          <Lightbulb className="w-3.5 h-3.5 text-[#008C52] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>Coach Tip: {selectedQuestion.tips}</span>
                        </span>
                      </div>

                      {/* Practice Textarea */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-[#17231D] block">Your Practice Answer</label>
                        <textarea
                          rows={4}
                          value={userPracticeAnswer}
                          onChange={(e) => setUserPracticeAnswer(e.target.value)}
                          placeholder="Type or dictate how you would answer this in an interview..."
                          className="w-full p-3 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none"
                        />

                        <button
                          onClick={handleEvaluatePracticeAnswer}
                          disabled={!userPracticeAnswer.trim()}
                          className={`w-full py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs ${
                            userPracticeAnswer.trim()
                              ? 'bg-[#008C52] hover:bg-[#006B40] text-white cursor-pointer'
                              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Get Instant AI Feedback</span>
                        </button>
                      </div>

                      {/* Feedback Display */}
                      {feedbackResult && (
                        <div className="p-4 rounded-xl bg-[#E7F6EE] border border-[#008C52] space-y-2 text-xs animate-in fade-in">
                          <span className="font-bold text-[#008C52] block">{feedbackResult.clarity}</span>
                          <div className="space-y-1 text-[#17231D]">
                            <span className="font-semibold text-[11px] block text-[#008C52]">Key Strengths:</span>
                            {feedbackResult.strengths.map((s, idx) => (
                              <div key={idx} className="flex items-center gap-1.5 text-xs">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#008C52] shrink-0" />
                                <span>{s}</span>
                              </div>
                            ))}
                          </div>
                          <div className="space-y-1 text-[#17231D] pt-1">
                            <span className="font-semibold text-[11px] block text-amber-800">Improvement Tips:</span>
                            {feedbackResult.tips.map((t, idx) => (
                              <div key={idx} className="flex items-center gap-1.5 text-xs text-amber-900">
                                <span>• {t}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <BottomNavigation role="worker" />
    </ResponsiveContainer>
  );
};
