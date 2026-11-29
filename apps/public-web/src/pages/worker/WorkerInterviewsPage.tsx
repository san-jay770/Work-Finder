import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  Phone,
  CheckCircle2,
  XCircle,
  AlertCircle,
  MessageSquare,
  Building2,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useHiring } from '../../context/HiringContext';
import { useChat } from '../../context/ChatContext';
import { Interview } from '../../types/hiring';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { SecondaryButton } from '../../components/common/SecondaryButton';

export const WorkerInterviewsPage: React.FC = () => {
  const navigate = useNavigate();
  const { getInterviewsForWorker, respondToInterview } = useHiring();
  const { getOrCreateConversation } = useChat();

  const workerInterviews = getInterviewsForWorker();

  // Filter tabs: UPCOMING, COMPLETED, CANCELLED, RESCHEDULED
  const [activeTab, setActiveTab] = useState<'UPCOMING' | 'COMPLETED' | 'ALL'>('UPCOMING');

  // Reschedule Request Modal State
  const [rescheduleModal, setRescheduleModal] = useState<{
    isOpen: boolean;
    interview: Interview | null;
  }>({
    isOpen: false,
    interview: null,
  });

  const [preferredDate, setPreferredDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });
  const [preferredTime, setPreferredTime] = useState<string>('05:30 PM');
  const [rescheduleReason, setRescheduleReason] = useState<string>('');

  const todayStr = new Date().toISOString().split('T')[0];

  const upcoming = workerInterviews.filter(
    (i) => i.status !== 'COMPLETED' && i.status !== 'CANCELLED' && i.status !== 'DECLINED'
  );
  const completed = workerInterviews.filter(
    (i) => i.status === 'COMPLETED' || i.scheduledDate < todayStr
  );

  const displayedList =
    activeTab === 'UPCOMING'
      ? upcoming
      : activeTab === 'COMPLETED'
      ? completed
      : workerInterviews;

  const handleStartChat = (interview: Interview) => {
    const conv = getOrCreateConversation({
      jobId: interview.jobId,
      jobTitle: interview.jobTitle,
      businessName: interview.businessName,
      workerId: interview.workerId,
      workerName: interview.candidateName,
      ownerId: interview.ownerId,
    });
    navigate(`/worker/messages/${conv.id}`);
  };

  const submitReschedule = () => {
    if (!rescheduleModal.interview) return;
    respondToInterview(rescheduleModal.interview.id, 'RESCHEDULE_REQUESTED', {
      preferredDate,
      preferredTime,
      reason: rescheduleReason || 'College examination / personal shift conflict.',
    });
    setRescheduleModal({ isOpen: false, interview: null });
    setRescheduleReason('');
  };

  return (
    <ResponsiveContainer>
      <TopHeader showRoleBadge subtitle="My Interviews" />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        <div className="p-4 sm:p-5 space-y-4">
          {/* Page Heading */}
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#008C52] bg-[#E7F6EE] px-2.5 py-0.5 rounded-full inline-block mb-1">
              Interview Invitations
            </span>
            <h1 className="text-xl font-black text-[#17231D] tracking-tight">
              My Interviews
            </h1>
            <p className="text-xs text-[#718078]">
              Track scheduled walk-ins, phone discussions, and video rounds with employers.
            </p>
          </div>

          {/* Section Tabs */}
          <div className="flex border-b border-[#E1EAE5]">
            <button
              onClick={() => setActiveTab('UPCOMING')}
              className={`pb-2.5 px-3 text-xs font-bold transition border-b-2 flex items-center gap-1.5 ${
                activeTab === 'UPCOMING'
                  ? 'border-[#008C52] text-[#008C52]'
                  : 'border-transparent text-[#718078]'
              }`}
            >
              <span>Upcoming</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#E7F6EE] text-[#008C52]">
                {upcoming.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('COMPLETED')}
              className={`pb-2.5 px-3 text-xs font-bold transition border-b-2 flex items-center gap-1.5 ${
                activeTab === 'COMPLETED'
                  ? 'border-[#008C52] text-[#008C52]'
                  : 'border-transparent text-[#718078]'
              }`}
            >
              <span>Completed</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-gray-100 text-[#718078]">
                {completed.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('ALL')}
              className={`pb-2.5 px-3 text-xs font-bold transition border-b-2 flex items-center gap-1.5 ${
                activeTab === 'ALL'
                  ? 'border-[#008C52] text-[#008C52]'
                  : 'border-transparent text-[#718078]'
              }`}
            >
              <span>All ({workerInterviews.length})</span>
            </button>
          </div>

          {/* Interview Cards List */}
          <div className="space-y-3.5">
            {displayedList.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-[#E1EAE5] space-y-2">
                <div className="w-12 h-12 rounded-full bg-[#F1FAF5] text-[#008C52] flex items-center justify-center mx-auto">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-[#17231D]">No Interviews Found</h3>
                <p className="text-xs text-[#718078] max-w-xs mx-auto">
                  When employers shortlist your job applications, their interview invitations will appear here.
                </p>
                <button
                  onClick={() => navigate('/worker/search')}
                  className="mt-2 text-xs font-bold text-[#008C52] hover:underline"
                >
                  Discover More Jobs →
                </button>
              </div>
            ) : (
              displayedList.map((interview) => {
                const isPendingResponse = interview.status === 'SCHEDULED';
                const isAccepted = interview.status === 'ACCEPTED';
                const isRescheduleRequested = interview.status === 'RESCHEDULE_REQUESTED';
                const isRescheduled = interview.status === 'RESCHEDULED';

                return (
                  <div
                    key={interview.id}
                    className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-3.5 hover:border-[#13A66A]/40 transition"
                  >
                    {/* Top Row: Business Name & Job */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#008C52] text-white flex items-center justify-center font-black text-sm shadow-sm shrink-0">
                          {interview.businessName.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#17231D]">
                            {interview.jobTitle}
                          </h3>
                          <p className="text-xs font-semibold text-[#008C52]">
                            {interview.businessName}
                          </p>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                          isAccepted
                            ? 'bg-[#E7F6EE] text-[#006B40] border-[#13A66A]/30'
                            : isRescheduleRequested
                            ? 'bg-amber-50 text-amber-800 border-amber-300'
                            : isRescheduled
                            ? 'bg-teal-50 text-teal-800 border-teal-200'
                            : 'bg-blue-50 text-blue-700 border-blue-200'
                        }`}
                      >
                        {interview.status}
                      </span>
                    </div>

                    {/* Reschedule Pending Notice */}
                    {isRescheduleRequested && (
                      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 space-y-1">
                        <span className="font-bold flex items-center gap-1 text-amber-900">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                          Reschedule Request Sent to Employer
                        </span>
                        <p className="text-[11px]">
                          Requested Slot: {interview.rescheduleRequest?.preferredDate} at {interview.rescheduleRequest?.preferredTime}. Waiting for employer confirmation.
                        </p>
                      </div>
                    )}

                    {/* Time, Date & Mode Box */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-[#F7FAF8] p-3 rounded-xl border border-[#E1EAE5]">
                      <div className="flex items-center gap-2 text-[#718078]">
                        <Calendar className="w-4 h-4 text-[#008C52] shrink-0" />
                        <div>
                          <span className="text-[10px] text-[#718078] block">Date & Timing</span>
                          <span className="font-bold text-[#17231D]">
                            {interview.scheduledDate} • {interview.startTime} – {interview.endTime}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-[#718078]">
                        {interview.mode === 'In-Person' ? (
                          <MapPin className="w-4 h-4 text-[#008C52] shrink-0" />
                        ) : (
                          <Video className="w-4 h-4 text-[#008C52] shrink-0" />
                        )}
                        <div>
                          <span className="text-[10px] text-[#718078] block">Mode / Location</span>
                          <span className="font-bold text-[#17231D] truncate block max-w-[200px]">
                            {interview.mode === 'In-Person'
                              ? interview.location || 'Store Walk-In'
                              : 'Online Video (Google Meet)'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Instructions */}
                    {interview.instructions && (
                      <div className="text-[11px] text-[#718078] leading-relaxed">
                        <strong className="text-[#17231D]">Instructions:</strong> {interview.instructions}
                      </div>
                    )}

                    {/* Worker Action Buttons */}
                    <div className="pt-2 border-t border-[#E1EAE5] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {interview.mode === 'Video' && interview.meetingLink && (
                          <a
                            href={interview.meetingLink}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 rounded-xl bg-[#E7F6EE] text-[#006B40] text-xs font-bold hover:bg-[#D1EFE0] transition flex items-center gap-1"
                          >
                            <Video className="w-3.5 h-3.5" />
                            <span>Join Meeting</span>
                          </a>
                        )}

                        <button
                          onClick={() => handleStartChat(interview)}
                          className="px-3 py-1.5 rounded-xl border border-[#E1EAE5] text-xs font-bold text-[#17231D] hover:bg-[#F7FAF8] transition flex items-center gap-1"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-[#008C52]" />
                          <span>Chat Employer</span>
                        </button>
                      </div>

                      {/* Response Controls (Accept, Reschedule, Decline) */}
                      {isPendingResponse && (
                        <div className="flex items-center gap-1.5 ml-auto">
                          <button
                            onClick={() => respondToInterview(interview.id, 'ACCEPTED')}
                            className="px-3 py-1.5 rounded-xl bg-[#008C52] text-white text-xs font-bold hover:bg-[#006B40] transition flex items-center gap-1 shadow-xs"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Accept</span>
                          </button>

                          <button
                            onClick={() =>
                              setRescheduleModal({
                                isOpen: true,
                                interview,
                              })
                            }
                            className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-300 text-xs font-bold hover:bg-amber-100 transition"
                          >
                            Reschedule
                          </button>

                          <button
                            onClick={() => respondToInterview(interview.id, 'DECLINED')}
                            className="px-2.5 py-1.5 rounded-xl text-red-600 hover:bg-red-50 text-xs font-bold transition"
                          >
                            Decline
                          </button>
                        </div>
                      )}

                      {isAccepted && (
                        <span className="text-xs font-bold text-[#008C52] flex items-center gap-1 ml-auto">
                          <CheckCircle2 className="w-4 h-4" /> You accepted this invitation
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Reschedule Modal */}
      {rescheduleModal.isOpen && rescheduleModal.interview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E1EAE5] p-5 space-y-4">
            <div>
              <h3 className="text-base font-bold text-[#17231D]">Request Reschedule</h3>
              <p className="text-xs text-[#718078] mt-0.5">
                Propose a new timing for your interview with {rescheduleModal.interview.businessName}
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1">
                  Preferred New Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full h-11 px-3 text-xs font-semibold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1">
                  Preferred New Time
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full h-11 px-3 text-xs font-semibold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none"
                >
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:30 AM">11:30 AM</option>
                  <option value="02:30 PM">02:30 PM</option>
                  <option value="04:30 PM">04:30 PM</option>
                  <option value="05:30 PM">05:30 PM</option>
                  <option value="06:00 PM">06:00 PM</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#17231D] mb-1">
                  Reason for Rescheduling (Optional)
                </label>
                <textarea
                  rows={2}
                  value={rescheduleReason}
                  onChange={(e) => setRescheduleReason(e.target.value)}
                  placeholder="e.g. College exams till 4 PM, travel delay..."
                  className="w-full p-2.5 text-xs rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] outline-none resize-none"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <SecondaryButton
                fullWidth
                onClick={() => setRescheduleModal({ isOpen: false, interview: null })}
              >
                Cancel
              </SecondaryButton>
              <PrimaryButton fullWidth onClick={submitReschedule}>
                Submit Request
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNavigation role="worker" />
    </ResponsiveContainer>
  );
};
