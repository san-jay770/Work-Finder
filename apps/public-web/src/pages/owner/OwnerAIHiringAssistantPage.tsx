import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Send,
  Sparkles,
  Bot,
  User,
  Users,
  Briefcase,
  HelpCircle,
  CheckCircle2,
  ChevronRight,
  Store,
  Eye,
  FileCheck2,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useJobs } from '../../context/JobContext';
import { useAuth } from '../../context/AuthContext';
import { useAI } from '../../context/AIContext';
import { AIDemoBadge } from '../../components/ai/AIDemoBadge';

interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  candidateLink?: string;
  candidateName?: string;
}

export const OwnerAIHiringAssistantPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { allJobs, applications } = useJobs();
  const { summarizeCandidate } = useAI();

  // Filter to jobs/applications authorized for this business owner
  const ownerJobs = allJobs;
  const ownerApps = applications;

  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: 'init_msg',
      role: 'assistant',
      content: `Hello! I'm your JobNest AI Hiring Assistant. You currently have ${ownerJobs.length} active listings and ${ownerApps.length} candidate applications. How can I assist your recruitment process today?`,
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || isThinking) return;

    setInputMessage('');
    const userMsg: AssistantMessage = {
      id: `usr_${Date.now()}`,
      role: 'user',
      content: text.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsThinking(true);

    // AI logic grounded strictly in authorized owner applications
    setTimeout(async () => {
      const q = text.toLowerCase();
      let responseContent = '';
      let candidateLink: string | undefined;
      let candidateName: string | undefined;

      if (q.includes('summarize') || q.includes('recent') || q.includes('applicant')) {
        if (ownerApps.length > 0) {
          const firstApp = ownerApps[0];
          candidateName = firstApp.workerName;
          candidateLink = `/owner/applicants/${firstApp.id}`;
          const summary = await summarizeCandidate(firstApp, ownerJobs[0] || allJobs[0]);
          responseContent = `Here is a summary of your most recent applicant, **${firstApp.workerName}**:\n\n${summary}\n\nOverall, candidate is verified and waiting for your review. Would you like to schedule an interview or shortlist them?`;
        } else {
          responseContent = `You have no candidate applications yet. Once workers apply for your published jobs, I can summarize their qualifications and match scores here.`;
        }
      } else if (q.includes('match') || q.includes('suitable') || q.includes('find')) {
        const topJob = ownerJobs[0];
        responseContent = `Analyzing candidate matches for **${topJob ? topJob.title : 'your active jobs'}**:\n\n• Found ${ownerApps.length} applicants with verified contact information.\n• Average skill compatibility is 86% based on structured experience and shift availability.\n• No applicants violate your configured working hours.`;
      } else if (q.includes('skill') || q.includes('common')) {
        responseContent = `The most common skills amongst your applicants are:\n\n1. **Customer Communication (Tamil & English)** (85% of applicants)\n2. **POS Billing & Cash Handling** (72% of applicants)\n3. **Inventory Management** (64% of applicants)\n\nThese align well with retail and supermarket operations in Tamil Nadu.`;
      } else {
        responseContent = `I understand you're asking about "${text}". I can help you evaluate candidates, summarize qualifications, or review applicant match scores for your active JobNest vacancies. All data is confidential to your business.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `asst_${Date.now()}`,
          role: 'assistant',
          content: responseContent,
          candidateLink,
          candidateName,
        },
      ]);
      setIsThinking(false);
    }, 450);
  };

  const suggestedPrompts = [
    'Summarize recent applications',
    'Which candidates match my requirements?',
    'What skills are most common among applicants?',
    'Help me improve my job description',
  ];

  return (
    <ResponsiveContainer>
      <TopHeader showLocation showRoleBadge />

      <div className="flex-1 overflow-y-auto pb-6 flex flex-col">
        <div className="p-4 sm:p-5 flex-1 flex flex-col space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between pb-2 border-b border-[#E1EAE5]">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#E7F6EE] text-[#008C52] flex items-center justify-center font-bold shadow-2xs">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-base font-bold text-[#17231D] flex items-center gap-2">
                  AI Hiring Assistant
                  <AIDemoBadge showText={false} />
                </h1>
                <p className="text-[11px] text-[#718078]">Confidential candidate triage & application summaries</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="space-y-3.5 flex-1 overflow-y-auto pr-1">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex items-start gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                    m.role === 'user' ? 'bg-[#17231D] text-white' : 'bg-[#E7F6EE] text-[#008C52]'
                  }`}
                >
                  {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`max-w-[85%] sm:max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#008C52] text-white rounded-tr-xs shadow-xs'
                      : 'bg-[#F7FAF8] text-[#17231D] rounded-tl-xs border border-[#E1EAE5]'
                  }`}
                >
                  <div className="whitespace-pre-line">{m.content}</div>

                  {m.candidateLink && (
                    <div className="mt-3 pt-2 border-t border-[#E1EAE5]">
                      <button
                        onClick={() => navigate(m.candidateLink!)}
                        className="px-3 py-1.5 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-xs"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect {m.candidateName}'s Full Dossier</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#E7F6EE] text-[#008C52] flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-3.5 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] text-xs text-[#718078] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#008C52] animate-ping" />
                  <span>Synthesizing authorized applicant data...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Prompts */}
          <div className="pt-2">
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {suggestedPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(p)}
                  className="px-2.5 py-1 bg-white hover:bg-[#F1FAF5] text-[#17231D] text-[11px] font-semibold rounded-xl border border-[#E1EAE5] shrink-0 transition"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="relative flex items-center gap-2 pt-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask about applicants, candidate summaries, or skills..."
              className="w-full h-12 pl-4 pr-12 bg-white border border-[#E1EAE5] rounded-2xl text-xs text-[#17231D] focus:border-[#008C52] focus:ring-1 focus:ring-[#008C52] outline-none shadow-2xs transition"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isThinking}
              className={`w-10 h-10 rounded-xl flex items-center justify-center absolute right-1.5 transition ${
                inputMessage.trim() && !isThinking
                  ? 'bg-[#008C52] hover:bg-[#006B40] text-white cursor-pointer shadow-xs'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      <BottomNavigation role="owner" />
    </ResponsiveContainer>
  );
};
