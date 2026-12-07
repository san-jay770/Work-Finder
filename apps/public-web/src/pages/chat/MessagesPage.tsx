import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  ChevronLeft,
  Send,
  Paperclip,
  Search,
  MessageSquare,
  Briefcase,
  ShieldAlert,
  MoreVertical,
  Check,
  CheckCheck,
  AlertCircle,
  Clock,
  Sparkles,
  Phone,
  Store,
  User,
  Filter,
  Lock,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Conversation, Message } from '../../types/hiring';

interface MessagesPageProps {
  role?: 'worker' | 'owner';
}

export const MessagesPage: React.FC<MessagesPageProps> = ({ role: propRole }) => {
  const { conversationId } = useParams<{ conversationId?: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { showToast } = useApp();
  const {
    getConversationsForUser,
    getConversationById,
    getMessagesForConversation,
    sendMessage,
    markConversationRead,
  } = useChat();

  const activeRole = propRole || (location.pathname.startsWith('/owner') ? 'owner' : 'worker');
  const conversations = getConversationsForUser(user?.id, activeRole);

  // Active conversation
  const activeConversation = conversationId
    ? getConversationById(conversationId)
    : conversations.length > 0
    ? conversations[0]
    : undefined;

  const messages = conversationId ? getMessagesForConversation(conversationId) : [];

  // State
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterUnreadOnly, setFilterUnreadOnly] = useState(false);
  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mark active conversation read
  useEffect(() => {
    if (conversationId) {
      markConversationRead(conversationId, activeRole);
    }
  }, [conversationId, activeRole]);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, conversationId]);

  // Handle send
  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || !conversationId) return;

    sendMessage(
      conversationId,
      inputText.trim(),
      user?.id,
      activeRole,
      user?.name || (activeRole === 'owner' ? 'Employer' : 'Worker')
    );

    setInputText('');
  };

  const handleAttachment = () => {
    if (!conversationId) return;
    const demoFileName = activeRole === 'worker' ? 'Certificate_Verification.pdf' : 'Store_Location_Map.pdf';
    sendMessage(
      conversationId,
      `Shared a file: ${demoFileName}`,
      user?.id,
      activeRole,
      user?.name,
      {
        name: demoFileName,
        size: '1.2 MB',
        type: 'application/pdf',
      }
    );
    showToast(`Attached ${demoFileName} to conversation.`);
  };

  // Filter conversations
  const filteredConversations = conversations.filter((c) => {
    const counterpartName = activeRole === 'worker' ? c.ownerName : c.workerName;
    const matchesSearch =
      searchQuery.trim() === '' ||
      counterpartName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.lastMessageText.toLowerCase().includes(searchQuery.toLowerCase());

    const isUnread = activeRole === 'worker' ? c.unreadWorkerCount > 0 : c.unreadOwnerCount > 0;
    if (filterUnreadOnly && !isUnread) return false;

    return matchesSearch;
  });

  const getCounterpartInfo = (conv: Conversation) => {
    if (activeRole === 'worker') {
      return {
        name: conv.ownerName,
        avatar: conv.ownerAvatar || 'EM',
        subtitle: `${conv.businessName} • ${conv.jobTitle}`,
      };
    }
    return {
      name: conv.workerName,
      avatar: conv.workerAvatar || 'WK',
      subtitle: `Applicant for ${conv.jobTitle}`,
    };
  };

  // On mobile: if conversationId is provided, show only chat pane. Otherwise show conversation list.
  const isMobileChatActive = !!conversationId;

  return (
    <ResponsiveContainer isDashboard={true}>
      <TopHeader showRoleBadge subtitle="In-App Messaging" />

      {/* Main Container - Split-pane on desktop, single on mobile */}
      <div className="flex-1 flex overflow-hidden bg-white">
        {/* Left Column: Conversation List */}
        <div
          className={`w-full md:w-80 lg:w-96 border-r border-[#E1EAE5] flex flex-col bg-white shrink-0 ${
            isMobileChatActive ? 'hidden md:flex' : 'flex'
          }`}
        >
          {/* List Header */}
          <div className="p-4 border-b border-[#E1EAE5] space-y-3 bg-[#F7FAF8]">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-[#17231D]">Messages</h2>
              <button
                onClick={() => setFilterUnreadOnly(!filterUnreadOnly)}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition ${
                  filterUnreadOnly
                    ? 'bg-[#008C52] text-white border-[#008C52]'
                    : 'bg-white text-[#718078] border-[#E1EAE5] hover:text-[#17231D]'
                }`}
              >
                Unread Only
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#718078] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conversations or jobs..."
                className="w-full h-10 pl-9 pr-3 text-xs rounded-xl border border-[#E1EAE5] bg-white text-[#17231D] focus:border-[#008C52] outline-none"
              />
            </div>
          </div>

          {/* Conversation Items */}
          <div className="flex-1 overflow-y-auto divide-y divide-[#F1FAF5]">
            {filteredConversations.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-[#F1FAF5] text-[#008C52] flex items-center justify-center mx-auto">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold text-[#17231D]">No Conversations Found</h4>
                <p className="text-[11px] text-[#718078]">
                  Messages with verified employers or candidate applicants will appear here.
                </p>
              </div>
            ) : (
              filteredConversations.map((conv) => {
                const info = getCounterpartInfo(conv);
                const isSelected = conv.id === conversationId;
                const unreadCount = activeRole === 'worker' ? conv.unreadWorkerCount : conv.unreadOwnerCount;

                return (
                  <button
                    key={conv.id}
                    onClick={() => {
                      const basePath = activeRole === 'owner' ? '/owner/messages' : '/worker/messages';
                      navigate(`${basePath}/${conv.id}`);
                    }}
                    className={`w-full p-4 text-left flex items-start gap-3 transition ${
                      isSelected
                        ? 'bg-[#E7F6EE]/40 border-l-4 border-l-[#008C52]'
                        : 'hover:bg-[#F7FAF8]'
                    }`}
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#008C52] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                      {info.avatar}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="text-xs font-bold text-[#17231D] truncate">
                          {info.name}
                        </h4>
                        <span className="text-[10px] text-[#718078] shrink-0">
                          {new Date(conv.lastMessageAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>

                      <p className="text-[11px] font-semibold text-[#008C52] truncate mt-0.5">
                        {conv.jobTitle}
                      </p>

                      <p className="text-xs text-[#718078] truncate mt-0.5">
                        {conv.lastMessageText}
                      </p>
                    </div>

                    {unreadCount > 0 && (
                      <span className="w-5 h-5 rounded-full bg-[#008C52] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Chat Pane */}
        {conversationId && activeConversation ? (
          <div className="flex-1 flex flex-col h-full bg-[#F7FAF8]">
            {/* Top Chat Header */}
            <div className="p-3.5 sm:p-4 bg-white border-b border-[#E1EAE5] flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    const basePath = activeRole === 'owner' ? '/owner/messages' : '/worker/messages';
                    navigate(basePath);
                  }}
                  className="w-8 h-8 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#718078] hover:bg-[#F7FAF8] md:hidden"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="w-10 h-10 rounded-xl bg-[#008C52] text-white flex items-center justify-center font-bold text-xs shadow-xs">
                  {getCounterpartInfo(activeConversation).avatar}
                </div>

                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#17231D]">
                    {getCounterpartInfo(activeConversation).name}
                  </h3>
                  <p className="text-[11px] text-[#718078] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                    <span>Active on JobNest</span>
                  </p>
                </div>
              </div>

              {/* Header Right Actions */}
              <div className="relative">
                <button
                  onClick={() => setIsOptionsOpen(!isOptionsOpen)}
                  className="w-8 h-8 rounded-full hover:bg-[#F7FAF8] flex items-center justify-center text-[#718078]"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>

                {isOptionsOpen && (
                  <div className="absolute right-0 top-10 w-44 bg-white rounded-xl shadow-lg border border-[#E1EAE5] py-1 z-30 text-xs">
                    <button
                      onClick={() => {
                        setIsOptionsOpen(false);
                        setIsPrivacyModalOpen(true);
                      }}
                      className="w-full text-left px-3 py-2 text-[#718078] hover:bg-[#F7FAF8] hover:text-[#17231D]"
                    >
                      Privacy & Safety
                    </button>
                    <button
                      onClick={() => {
                        setIsOptionsOpen(false);
                        showToast('Report submitted for admin review.');
                      }}
                      className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50"
                    >
                      Report Conversation
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Job Context Banner */}
            <div className="px-4 py-2.5 bg-[#F1FAF5] border-b border-[#13A66A]/20 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#008C52] shrink-0" />
                <div>
                  <span className="font-bold text-[#17231D]">{activeConversation.jobTitle}</span>
                  <span className="text-[#718078] ml-2 font-medium">
                    {activeConversation.businessName} • {activeConversation.salary}
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  if (activeRole === 'worker') {
                    navigate(`/worker/jobs/${activeConversation.jobId}`);
                  } else {
                    navigate('/owner/jobs');
                  }
                }}
                className="text-[11px] font-bold text-[#008C52] hover:underline shrink-0"
              >
                View Job →
              </button>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {/* Security Banner */}
              <div className="p-2.5 rounded-xl bg-white border border-[#E1EAE5] text-center text-[11px] text-[#718078] max-w-md mx-auto flex items-center justify-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#008C52] shrink-0" aria-hidden="true" />
                <span>Safe hiring conversation. Mobile numbers are protected. Only discuss job requirements, timings and walk-in logistics.</span>
              </div>

              {messages.map((msg) => {
                const isMe = msg.senderRole === activeRole;

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] sm:max-w-md p-3.5 rounded-2xl text-xs space-y-1 shadow-2xs ${
                        isMe
                          ? 'bg-[#008C52] text-white rounded-br-xs'
                          : 'bg-white text-[#17231D] border border-[#E1EAE5] rounded-bl-xs'
                      }`}
                    >
                      {!isMe && (
                        <span className="text-[10px] font-bold text-[#008C52] block mb-0.5">
                          {msg.senderName}
                        </span>
                      )}

                      <p className="leading-relaxed whitespace-pre-wrap">{msg.messageText}</p>

                      {/* Attachment if present */}
                      {msg.attachmentReference && (
                        <div
                          className={`p-2 rounded-lg flex items-center gap-2 mt-2 ${
                            isMe ? 'bg-white/15 text-white' : 'bg-[#F7FAF8] border border-[#E1EAE5] text-[#17231D]'
                          }`}
                        >
                          <Paperclip className="w-3.5 h-3.5 shrink-0" />
                          <div className="truncate flex-1">
                            <span className="font-bold text-[11px] truncate block">
                              {msg.attachmentReference.name}
                            </span>
                            <span className="text-[9px] opacity-80">
                              {msg.attachmentReference.size}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Timestamp & Status */}
                      <div
                        className={`flex items-center justify-end gap-1 text-[10px] pt-0.5 ${
                          isMe ? 'text-white/80' : 'text-[#718078]'
                        }`}
                      >
                        <span>
                          {new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {isMe && (
                          <span>
                            {msg.deliveryStatus === 'read' ? (
                              <CheckCheck className="w-3.5 h-3.5 text-white" />
                            ) : (
                              <Check className="w-3.5 h-3.5 text-white/70" />
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSend}
              className="p-3 bg-white border-t border-[#E1EAE5] flex items-center gap-2"
            >
              <button
                type="button"
                onClick={handleAttachment}
                className="w-10 h-10 rounded-xl border border-[#E1EAE5] flex items-center justify-center text-[#718078] hover:text-[#008C52] hover:bg-[#F7FAF8] transition shrink-0"
                title="Attach Document"
              >
                <Paperclip className="w-4 h-4" />
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 h-11 px-4 text-xs rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none"
              />

              <button
                type="submit"
                disabled={!inputText.trim()}
                className="w-11 h-11 rounded-xl bg-[#008C52] disabled:bg-[#E1EAE5] text-white flex items-center justify-center transition shadow-xs shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          /* Empty state on desktop when no conversation is selected */
          <div className="hidden md:flex flex-1 flex-col items-center justify-center p-8 text-center bg-[#F7FAF8]">
            <div className="w-16 h-16 rounded-2xl bg-[#E7F6EE] text-[#008C52] flex items-center justify-center mb-3">
              <MessageSquare className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-[#17231D]">Select a Conversation</h3>
            <p className="text-xs text-[#718078] max-w-sm mt-1">
              Choose an applicant or employer conversation from the list to start messaging.
            </p>
          </div>
        )}
      </div>

      {/* Privacy & Safety Modal */}
      {isPrivacyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-md bg-white rounded-2xl p-5 shadow-2xl border border-[#E1EAE5] space-y-4">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-[#008C52]" />
              <h3 className="text-base font-bold text-[#17231D]">Safety & Privacy Guidelines</h3>
            </div>
            <div className="text-xs text-[#718078] space-y-2 leading-relaxed">
              <p>
                JobNest protects worker and owner confidentiality. Phone numbers are kept masked until both parties consent to direct voice communication.
              </p>
              <p>
                • Never share bank account details, UPI PINs, or password information.
              </p>
              <p>
                • JobNest verified employers never ask for advance security deposit payments.
              </p>
            </div>
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setIsPrivacyModalOpen(false)}
                className="px-4 py-2 bg-[#008C52] text-white text-xs font-bold rounded-xl"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNavigation role={activeRole} />
    </ResponsiveContainer>
  );
};
