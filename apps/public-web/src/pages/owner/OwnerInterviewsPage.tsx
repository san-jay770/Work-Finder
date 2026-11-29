import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  Phone,
  PlusCircle,
  CheckCircle,
  AlertCircle,
  XCircle,
  ChevronRight,
  MessageSquare,
  User,
  Briefcase,
  AlertTriangle,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useHiring } from '../../context/HiringContext';
import { useChat } from '../../context/ChatContext';
import { Interview } from '../../types/hiring';
import { ScheduleInterviewModal } from '../../components/hiring/ScheduleInterviewModal';

export const OwnerInterviewsPage: React.FC = () => {
  const navigate = useNavigate();
  const { interviewId } = useParams<{ interviewId?: string }>();
  const { getInterviewsForOwner, confirmReschedule, updateInterviewStatus } = useHiring();
  const { getOrCreateConversation } = useChat();

  const ownerInterviews = getInterviewsForOwner();

  // Tabs
  const [activeTab, setActiveTab] = useState<'UPCOMING' | 'PAST'>('UPCOMING');
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState<Interview | null>(
    interviewId ? ownerInterviews.find((i) => i.id === interviewId) || null : null
  );

  // Reschedule approval modal state
  const [rescheduleModalState, setRescheduleModalState] = useState<{
    isOpen: boolean;
    interview: Interview | null;
  }>({
    isOpen: false,
    interview: null,
  });

  const todayStr = new Date().toISOString().split('T')[0];

  const upcomingInterviews = ownerInterviews.filter(
    (i) => i.scheduledDate >= todayStr && i.status !== 'COMPLETED' && i.status !== 'CANCELLED'
  );

  const pastInterviews = ownerInterviews.filter(
    (i) => i.scheduledDate < todayStr || i.status === 'COMPLETED' || i.status === 'CANCELLED'
  );

  const displayedList = activeTab === 'UPCOMING' ? upcomingInterviews : pastInterviews;

  const handleStartChat = (interview: Interview) => {
    const conv = getOrCreateConversation({
      jobId: interview.jobId,
      jobTitle: interview.jobTitle,
      businessName: interview.businessName,
      workerId: interview.workerId,
      workerName: interview.candidateName,
      ownerId: interview.ownerId,
    });
    navigate(`/owner/messages/${conv.id}`);
  };

  const getStatusBadge = (status: Interview['status']) => {
    switch (status) {
      case 'SCHEDULED':
        return { text: 'Scheduled', style: 'bg-blue-50 text-blue-700 border-blue-200' };
      case 'ACCEPTED':
        return { text: 'Accepted by Candidate', style: 'bg-[#E7F6EE] text-[#006B40] border-[#13A66A]/30' };
      case 'RESCHEDULE_REQUESTED':
        return { text: 'Reschedule Requested', style: 'bg-amber-50 text-amber-800 border-amber-300' };
      case 'RESCHEDULED':
        return { text: 'Rescheduled', style: 'bg-teal-50 text-teal-800 border-teal-200' };
      case 'COMPLETED':
        return { text: 'Completed', style: 'bg-gray-100 text-gray-700 border-gray-300' };
      case 'CANCELLED':
        return { text: 'Cancelled', style: 'bg-red-50 text-red-700 border-red-200' };
      case 'DECLINED':
        return { text: 'Declined by Candidate', style: 'bg-rose-50 text-rose-700 border-rose-200' };
      default:
        return { text: status, style: 'bg-gray-50 text-gray-700 border-gray-200' };
    }
  };

  return (
    <ResponsiveContainer isDashboard>
      <TopHeader showRoleBadge subtitle="Interview Management" />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        <div className="p-4 sm:p-6 space-y-5">
          {/* Page Heading & Action */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#008C52] bg-[#E7F6EE] px-2.5 py-0.5 rounded-full inline-block mb-1">
                Interview Operations
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight">
                Schedule Interviews
              </h1>
              <p className="text-xs text-[#718078]">
                Organize walk-in interactions, video rounds, and phone screenings with applicants.
              </p>
            </div>

            <button
              onClick={() => setIsScheduleModalOpen(true)}
              className="px-4 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold rounded-xl shadow-sm transition flex items-center gap-1.5 self-start sm:self-auto"
            >
              <PlusCircle className="w-4 h-4" />
              <span>+ Schedule Interview</span>
            </button>
          </div>

          {/* Section Tabs: Upcoming & Past */}
          <div className="flex border-b border-[#E1EAE5]">
            <button
              onClick={() => setActiveTab('UPCOMING')}
              className={`pb-3 px-4 text-xs font-bold transition border-b-2 flex items-center gap-2 ${
                activeTab === 'UPCOMING'
                  ? 'border-[#008C52] text-[#008C52]'
                  : 'border-transparent text-[#718078] hover:text-[#17231D]'
              }`}
            >
              <span>Upcoming Interviews</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E7F6EE] text-[#008C52]">
                {upcomingInterviews.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('PAST')}
              className={`pb-3 px-4 text-xs font-bold transition border-b-2 flex items-center gap-2 ${
                activeTab === 'PAST'
                  ? 'border-[#008C52] text-[#008C52]'
                  : 'border-transparent text-[#718078] hover:text-[#17231D]'
              }`}
            >
              <span>Past & Completed</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-[#718078]">
                {pastInterviews.length}
              </span>
            </button>
          </div>

          {/* Interviews List */}
          <div className="space-y-3.5">
            {displayedList.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-[#E1EAE5] space-y-2">
                <div className="w-12 h-12 rounded-full bg-[#F1FAF5] text-[#008C52] flex items-center justify-center mx-auto">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-[#17231D]">
                  No {activeTab === 'UPCOMING' ? 'Upcoming' : 'Past'} Interviews
                </h3>
                <p className="text-xs text-[#718078] max-w-sm mx-auto">
                  {activeTab === 'UPCOMING'
                    ? 'You have no scheduled interview rounds at the moment. Pick an applicant from your applicants list to schedule.'
                    : 'No past interviews recorded in your history.'}
                </p>
                {activeTab === 'UPCOMING' && (
                  <button
                    onClick={() => navigate('/owner/applicants')}
                    className="mt-2 text-xs font-bold text-[#008C52] hover:underline"
                  >
                    Browse Applicants →
                  </button>
                )}
              </div>
            ) : (
              displayedList.map((interview) => {
                const badge = getStatusBadge(interview.status);
                const hasRescheduleRequest = interview.status === 'RESCHEDULE_REQUESTED';

                return (
                  <div
                    key={interview.id}
                    className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs hover:border-[#13A66A]/40 transition space-y-3.5"
                  >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-[#008C52] text-white flex items-center justify-center font-black text-sm shadow-sm shrink-0">
                          {interview.candidateName.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-bold text-[#17231D]">
                              {interview.candidateName}
                            </h3>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-[#F7FAF8] border border-[#E1EAE5] text-[#718078]">
                              {interview.mode}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-[#008C52] mt-0.5">
                            {interview.jobTitle}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`text-[11px] font-bold px-3 py-1 rounded-full border self-start sm:self-auto ${badge.style}`}
                      >
                        {badge.text}
                      </span>
                    </div>

                    {/* Reschedule Request Notice Box */}
                    {hasRescheduleRequest && interview.rescheduleRequest && (
                      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-xs space-y-2">
                        <div className="flex items-center gap-1.5 font-bold text-amber-900">
                          <AlertTriangle className="w-4 h-4 text-amber-600" />
                          <span>Candidate requested a change of interview timing</span>
                        </div>
                        <p className="text-amber-800">
                          Requested New Slot: <strong className="text-amber-950">{interview.rescheduleRequest.preferredDate} at {interview.rescheduleRequest.preferredTime}</strong>
                        </p>
                        {interview.rescheduleRequest.reason && (
                          <p className="text-amber-700 italic">
                            Reason: "{interview.rescheduleRequest.reason}"
                          </p>
                        )}
                        <div className="pt-1 flex gap-2">
                          <button
                            onClick={() =>
                              setRescheduleModalState({
                                isOpen: true,
                                interview,
                              })
                            }
                            className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs"
                          >
                            Approve New Slot
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Date, Time & Mode Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs bg-[#F7FAF8] p-3 rounded-xl border border-[#E1EAE5]">
                      <div className="flex items-center gap-2 text-[#718078]">
                        <Calendar className="w-4 h-4 text-[#008C52] shrink-0" />
                        <div>
                          <span className="text-[10px] font-semibold block text-[#718078]">Date</span>
                          <span className="font-bold text-[#17231D]">{interview.scheduledDate}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-[#718078]">
                        <Clock className="w-4 h-4 text-[#008C52] shrink-0" />
                        <div>
                          <span className="text-[10px] font-semibold block text-[#718078]">Time</span>
                          <span className="font-bold text-[#17231D]">
                            {interview.startTime} – {interview.endTime}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-[#718078]">
                        {interview.mode === 'In-Person' ? (
                          <MapPin className="w-4 h-4 text-[#008C52] shrink-0" />
                        ) : interview.mode === 'Video' ? (
                          <Video className="w-4 h-4 text-[#008C52] shrink-0" />
                        ) : (
                          <Phone className="w-4 h-4 text-[#008C52] shrink-0" />
                        )}
                        <div className="truncate">
                          <span className="text-[10px] font-semibold block text-[#718078]">Mode</span>
                          <span className="font-bold text-[#17231D] truncate block">
                            {interview.mode === 'In-Person'
                              ? interview.location || 'Store Location'
                              : interview.mode === 'Video'
                              ? 'Google Meet Video'
                              : 'Phone Screen'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Instructions */}
                    {interview.instructions && (
                      <p className="text-[11px] text-[#718078] leading-relaxed">
                        <strong className="text-[#17231D]">Instructions:</strong> {interview.instructions}
                      </p>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E1EAE5]">
                      <div className="flex items-center gap-2">
                        {interview.mode === 'Video' && interview.meetingLink && (
                          <a
                            href={interview.meetingLink}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 rounded-xl bg-[#E7F6EE] text-[#006B40] text-xs font-bold hover:bg-[#D1EFE0] transition flex items-center gap-1.5"
                          >
                            <Video className="w-3.5 h-3.5" />
                            <span>Join Meeting</span>
                          </a>
                        )}

                        <button
                          onClick={() => handleStartChat(interview)}
                          className="px-3 py-1.5 rounded-xl border border-[#E1EAE5] text-xs font-bold text-[#17231D] hover:bg-[#F7FAF8] transition flex items-center gap-1.5"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-[#008C52]" />
                          <span>Chat with Candidate</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-2 ml-auto">
                        {interview.status !== 'COMPLETED' && (
                          <button
                            onClick={() => updateInterviewStatus(interview.id, 'COMPLETED')}
                            className="px-3 py-1.5 rounded-xl bg-white border border-[#E1EAE5] text-xs font-bold text-[#008C52] hover:bg-[#F1FAF5] transition flex items-center gap-1"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                            <span>Mark Completed</span>
                          </button>
                        )}
                        <button
                          onClick={() => setSelectedInterview(interview)}
                          className="px-3 py-1.5 rounded-xl border border-[#E1EAE5] text-xs font-bold text-[#718078] hover:text-[#17231D]"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* New Interview Modal */}
      <ScheduleInterviewModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
      />

      {/* Reschedule Confirmation Modal */}
      {rescheduleModalState.isOpen && rescheduleModalState.interview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-[#E1EAE5] p-5 space-y-4">
            <h3 className="text-base font-bold text-[#17231D]">Approve Reschedule Slot</h3>
            <p className="text-xs text-[#718078]">
              Confirm new interview slot requested by {rescheduleModalState.interview.candidateName}:
            </p>

            <div className="p-3 rounded-xl bg-[#F1FAF5] border border-[#13A66A]/20 text-xs space-y-1">
              <span className="text-[11px] text-[#718078] block">Proposed Date & Time</span>
              <p className="font-black text-sm text-[#008C52]">
                {rescheduleModalState.interview.rescheduleRequest?.preferredDate} at {rescheduleModalState.interview.rescheduleRequest?.preferredTime}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setRescheduleModalState({ isOpen: false, interview: null })}
                className="flex-1 h-11 rounded-xl border border-[#E1EAE5] text-xs font-bold text-[#718078]"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const req = rescheduleModalState.interview!.rescheduleRequest!;
                  confirmReschedule(
                    rescheduleModalState.interview!.id,
                    req.preferredDate,
                    req.preferredTime,
                    '06:00 PM'
                  );
                  setRescheduleModalState({ isOpen: false, interview: null });
                }}
                className="flex-1 h-11 rounded-xl bg-[#008C52] text-white text-xs font-bold shadow-sm"
              >
                Confirm Reschedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNavigation role="owner" />
    </ResponsiveContainer>
  );
};
