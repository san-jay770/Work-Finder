import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  Phone,
  FileText,
  User,
  Briefcase,
  AlertCircle,
  X,
  CheckCircle,
} from 'lucide-react';
import { useHiring } from '../../context/HiringContext';
import { useJob } from '../../context/JobContext';
import { JobApplication } from '../../types/jobs';
import { InterviewMode } from '../../types/hiring';
import { PrimaryButton } from '../common/PrimaryButton';
import { SecondaryButton } from '../common/SecondaryButton';

interface ScheduleInterviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  application?: JobApplication;
  candidateId?: string;
  candidateName?: string;
  jobId?: string;
  jobTitle?: string;
}

export const ScheduleInterviewModal: React.FC<ScheduleInterviewModalProps> = ({
  isOpen,
  onClose,
  application,
  candidateName: propCandidateName,
  jobId: propJobId,
  jobTitle: propJobTitle,
}) => {
  const { scheduleInterview } = useHiring();
  const { getOwnerApplications, getOwnerJobs } = useJob();

  const ownerApplications = getOwnerApplications();
  const ownerJobs = getOwnerJobs();

  // Selected application
  const [selectedAppId, setSelectedAppId] = useState<string>(
    application?.id || (ownerApplications.length > 0 ? ownerApplications[0].id : '')
  );

  const activeApp = application || ownerApplications.find((a) => a.id === selectedAppId);

  // Form Fields
  const [scheduledDate, setScheduledDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [startTime, setStartTime] = useState<string>('11:00 AM');
  const [endTime, setEndTime] = useState<string>('11:30 AM');
  const [mode, setMode] = useState<InterviewMode>('In-Person');
  const [location, setLocation] = useState<string>('Shop #4, Bus Stand Road, Rasipuram');
  const [meetingLink, setMeetingLink] = useState<string>('https://meet.google.com/jobnest-interview');
  const [instructions, setInstructions] = useState<string>(
    'Please bring your original Aadhaar card and educational qualification certificates.'
  );
  const [recruiterContact, setRecruiterContact] = useState<string>('+91 98421 98765');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!scheduledDate) {
      setError('Please select an interview date.');
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];
    if (scheduledDate < todayStr) {
      setError('Interview date cannot be in the past.');
      return;
    }

    if (mode === 'In-Person' && !location.trim()) {
      setError('Please provide an interview location/address for in-person interviews.');
      return;
    }

    if (mode === 'Video' && !meetingLink.trim()) {
      setError('Please provide a video meeting link (e.g., Google Meet or Zoom).');
      return;
    }

    const targetApp = activeApp;
    const workerId = targetApp?.workerId || 'worker-demo-1';
    const candidateName = targetApp?.workerName || propCandidateName || 'Candidate';
    const targetJobId = targetApp?.jobId || propJobId || 'pt-01';
    const targetJobTitle = targetApp?.jobTitle || propJobTitle || 'Job Role';
    const businessName = targetApp?.businessName || 'JobNest Verified Employer';

    scheduleInterview({
      applicationId: targetApp?.id || `app-${Date.now()}`,
      jobId: targetJobId,
      jobTitle: targetJobTitle,
      businessName,
      candidateName,
      candidatePhone: targetApp?.workerPhone,
      candidateEmail: targetApp?.workerEmail,
      workerId,
      ownerId: targetApp?.ownerId || 'owner-demo',
      scheduledDate,
      startTime,
      endTime,
      mode,
      location: mode === 'In-Person' ? location : undefined,
      meetingLink: mode === 'Video' ? meetingLink : undefined,
      instructions,
      recruiterContact,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#E1EAE5] overflow-hidden my-6">
        {/* Modal Header */}
        <div className="p-5 border-b border-[#E1EAE5] flex items-center justify-between bg-[#F7FAF8]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#E7F6EE] text-[#008C52] flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#17231D]">Schedule Interview</h3>
              <p className="text-xs text-[#718078]">Send formal invitation to candidate</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#718078] hover:bg-white hover:text-[#17231D]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Candidate & Job Selection (if not preselected) */}
          {!application && ownerApplications.length > 0 && (
            <div>
              <label className="block text-xs font-bold text-[#17231D] mb-1.5">
                Select Candidate & Application
              </label>
              <select
                value={selectedAppId}
                onChange={(e) => setSelectedAppId(e.target.value)}
                className="w-full h-11 px-3 text-xs font-semibold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none"
              >
                {ownerApplications.map((app) => (
                  <option key={app.id} value={app.id}>
                    {app.workerName} — {app.jobTitle} ({app.status})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Candidate Info Summary Box */}
          {activeApp && (
            <div className="p-3 rounded-xl bg-[#F1FAF5] border border-[#13A66A]/20 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#008C52] block">
                  Inviting Candidate
                </span>
                <h4 className="text-xs font-bold text-[#17231D]">{activeApp.workerName}</h4>
                <p className="text-[11px] text-[#718078]">
                  {activeApp.jobTitle} • {activeApp.workerEducation || 'Applicant'}
                </p>
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-[#008C52] border border-[#E1EAE5]">
                {activeApp.status}
              </span>
            </div>
          )}

          {/* Interview Mode Selector */}
          <div>
            <label className="block text-xs font-bold text-[#17231D] mb-1.5">
              Interview Mode
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'In-Person', label: 'In-Person', icon: MapPin },
                { id: 'Video', label: 'Video Call', icon: Video },
                { id: 'Phone', label: 'Phone', icon: Phone },
              ].map((m) => {
                const Icon = m.icon;
                const isSelected = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id as InterviewMode)}
                    className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition ${
                      isSelected
                        ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40] shadow-xs'
                        : 'border-[#E1EAE5] bg-white text-[#718078] hover:border-[#008C52]/40'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date & Timings */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#17231D] mb-1">
                Interview Date
              </label>
              <input
                type="date"
                value={scheduledDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="w-full h-11 px-3 text-xs font-semibold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#17231D] mb-1">
                Start Time
              </label>
              <select
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full h-11 px-3 text-xs font-semibold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none"
              >
                <option value="09:00 AM">09:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="11:30 AM">11:30 AM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="03:00 PM">03:00 PM</option>
                <option value="04:00 PM">04:00 PM</option>
                <option value="05:00 PM">05:00 PM</option>
                <option value="05:30 PM">05:30 PM</option>
                <option value="06:00 PM">06:00 PM</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#17231D] mb-1">
                End Time
              </label>
              <select
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full h-11 px-3 text-xs font-semibold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none"
              >
                <option value="09:30 AM">09:30 AM</option>
                <option value="10:30 AM">10:30 AM</option>
                <option value="11:30 AM">11:30 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="02:30 PM">02:30 PM</option>
                <option value="03:30 PM">03:30 PM</option>
                <option value="04:30 PM">04:30 PM</option>
                <option value="05:30 PM">05:30 PM</option>
                <option value="06:00 PM">06:00 PM</option>
                <option value="06:30 PM">06:30 PM</option>
              </select>
            </div>
          </div>

          {/* Mode Specific Address or URL */}
          {mode === 'In-Person' && (
            <div>
              <label className="block text-xs font-bold text-[#17231D] mb-1">
                Interview Location / Address *
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Shop / Office address, landmark, floor..."
                className="w-full h-11 px-3 text-xs font-semibold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none"
              />
            </div>
          )}

          {mode === 'Video' && (
            <div>
              <label className="block text-xs font-bold text-[#17231D] mb-1">
                Video Meeting Link *
              </label>
              <input
                type="url"
                value={meetingLink}
                onChange={(e) => setMeetingLink(e.target.value)}
                placeholder="https://meet.google.com/..."
                className="w-full h-11 px-3 text-xs font-semibold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none"
              />
            </div>
          )}

          {/* Instructions */}
          <div>
            <label className="block text-xs font-bold text-[#17231D] mb-1">
              Instructions for Candidate
            </label>
            <textarea
              rows={2}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Documents to bring, who to ask for upon arrival..."
              className="w-full p-3 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none resize-none"
            />
          </div>

          {/* Recruiter Contact */}
          <div>
            <label className="block text-xs font-bold text-[#17231D] mb-1">
              Recruiter / Store Helpline Contact
            </label>
            <input
              type="text"
              value={recruiterContact}
              onChange={(e) => setRecruiterContact(e.target.value)}
              placeholder="+91 98421 XXXXX"
              className="w-full h-11 px-3 text-xs font-semibold rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none"
            />
          </div>

          {/* Bottom Actions */}
          <div className="flex gap-2.5 pt-2">
            <SecondaryButton fullWidth onClick={onClose} type="button">
              Cancel
            </SecondaryButton>
            <PrimaryButton fullWidth type="submit">
              Send Interview Invitation
            </PrimaryButton>
          </div>
        </form>
      </div>
    </div>
  );
};
