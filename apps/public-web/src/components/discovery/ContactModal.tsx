import React, { useEffect, useState } from 'react';
import {
  MessageSquare,
  Phone,
  ShieldCheck,
  X,
  AlertCircle,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { JobPost } from '../../types';
import { useJob } from '../../context/JobContext';
import { useApp } from '../../context/AppContext';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: JobPost;
  initialMode?: 'chat' | 'call';
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  job,
  initialMode = 'chat',
}) => {
  const { startChatWithEmployer, canCallEmployer } = useJob();
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'chat' | 'call'>(initialMode);
  const [chatMessage, setChatMessage] = useState(
    `Hello, I am interested in the ${job.title} position at ${job.businessName}. Are vacancies still open?`
  );
  const [chatSent, setChatSent] = useState(false);
  const [callInitiated, setCallInitiated] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialMode);
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const callStatus = canCallEmployer(job.id);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    startChatWithEmployer(job.id);
    setChatSent(true);
    setTimeout(() => {
      setChatSent(false);
      onClose();
    }, 1800);
  };

  const handleInitiateCall = () => {
    setCallInitiated(true);
    showToast(`Calling ${job.businessName}... 📞`);
    setTimeout(() => {
      setCallInitiated(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
      <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#E1EAE5]">
          <div>
            <h3 className="text-base font-bold text-[#17231D]">Contact Employer</h3>
            <p className="text-xs text-[#718078]">{job.businessName} • {job.title}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full text-[#718078] hover:bg-gray-100 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="flex rounded-xl bg-[#F0F4F2] p-1 gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('chat')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              activeTab === 'chat'
                ? 'bg-white text-[#008C52] shadow-xs'
                : 'text-[#718078] hover:text-[#17231D]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>In-App Chat</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('call')}
            className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              activeTab === 'call'
                ? 'bg-white text-[#008C52] shadow-xs'
                : 'text-[#718078] hover:text-[#17231D]'
            }`}
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Phone Call</span>
          </button>
        </div>

        {/* Privacy badge */}
        <div className="p-2.5 rounded-xl bg-[#F1FAF5] border border-[#13A66A]/20 flex items-center gap-2 text-xs text-[#006B40]">
          <Lock className="w-4 h-4 text-[#008C52] shrink-0" />
          <span className="text-[11px] leading-tight">
            <strong>Privacy Protected:</strong> Your personal contact info is safeguarded under JobNest privacy guidelines.
          </span>
        </div>

        {/* Chat tab */}
        {activeTab === 'chat' && (
          <form onSubmit={handleSendChat} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-[#17231D] mb-1">
                Your Message to Employer
              </label>
              <textarea
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                rows={4}
                className="w-full text-xs rounded-xl border border-[#E1EAE5] p-3 focus:outline-none focus:border-[#008C52] text-[#17231D]"
                placeholder="Type your message or query here..."
              />
            </div>

            {chatSent ? (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2 font-bold justify-center">
                <CheckCircle2 className="w-4 h-4 text-[#008C52]" />
                <span>Message sent! Employer will reply in your messages.</span>
              </div>
            ) : (
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#008C52] text-white font-bold text-xs hover:bg-[#006B40] transition shadow-md flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send Chat Message</span>
              </button>
            )}
          </form>
        )}

        {/* Call tab */}
        {activeTab === 'call' && (
          <div className="space-y-3 py-2">
            {callStatus.allowed ? (
              <div className="space-y-4 text-center">
                <div className="w-12 h-12 rounded-full bg-[#E7F6EE] text-[#008C52] flex items-center justify-center mx-auto">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#17231D]">
                    Call {job.businessName} Recruiter
                  </h4>
                  <p className="text-xs text-[#718078] mt-1">
                    Contact hours: {job.startTime || '9:00 AM'} to {job.endTime || '6:00 PM'}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] text-xs">
                  <span className="text-[#718078]">Business Line:</span>
                  <div className="text-base font-black text-[#17231D] tracking-wider mt-0.5">
                    {callStatus.phoneNumber}
                  </div>
                </div>

                {callInitiated ? (
                  <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#008C52]" />
                    <span>Connecting call through device dialer...</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleInitiateCall}
                    className="w-full py-3 rounded-xl bg-[#008C52] text-white font-bold text-xs hover:bg-[#006B40] transition shadow-md flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Now (Demo Action)</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2">
                <div className="flex items-center gap-2 font-bold">
                  <AlertCircle className="w-4 h-4 text-amber-700" />
                  <span>Call Option Not Enabled</span>
                </div>
                <p className="text-[11px] leading-relaxed text-amber-800">
                  {callStatus.reason}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('chat')}
                  className="w-full py-2 bg-amber-600 text-white rounded-lg font-bold text-xs hover:bg-amber-700 transition"
                >
                  Use In-App Chat Instead
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
