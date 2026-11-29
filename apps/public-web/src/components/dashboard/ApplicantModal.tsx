import React from 'react';
import { Phone, Mail, GraduationCap, Briefcase, Calendar, CheckCircle, MessageSquare } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import { PrimaryButton } from '../common/PrimaryButton';
import { SecondaryButton } from '../common/SecondaryButton';

export const ApplicantModal: React.FC = () => {
  const {
    activeModalApplicant,
    setActiveModalApplicant,
    isApplicantShortlisted,
    toggleShortlistApplicant,
    showToast,
  } = useApp();

  if (!activeModalApplicant) return null;

  const isShortlisted = isApplicantShortlisted(activeModalApplicant.id);

  return (
    <Modal
      isOpen={!!activeModalApplicant}
      onClose={() => setActiveModalApplicant(null)}
      title="Candidate Profile"
    >
      <div className="space-y-4">
        {/* Profile Card */}
        <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
          <div
            className={`w-14 h-14 rounded-full ${activeModalApplicant.avatarBg} text-white flex items-center justify-center font-bold text-lg shrink-0 shadow-sm`}
          >
            {activeModalApplicant.avatar}
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#17231D]">{activeModalApplicant.name}</h3>
            <p className="text-xs font-semibold text-[#008C52]">
              Applied for: {activeModalApplicant.appliedJob}
            </p>
            <p className="text-[11px] text-[#718078] flex items-center gap-1 mt-0.5">
              <Calendar className="w-3 h-3" /> Received {activeModalApplicant.appliedDate}
            </p>
          </div>
        </div>

        {/* Qualification & Experience */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-3 rounded-lg border border-[#E1EAE5] bg-white">
            <span className="text-[11px] text-[#718078] flex items-center gap-1">
              <GraduationCap className="w-3 h-3 text-[#008C52]" /> Education
            </span>
            <p className="font-bold text-[#17231D] mt-1">{activeModalApplicant.qualification}</p>
          </div>
          <div className="p-3 rounded-lg border border-[#E1EAE5] bg-white">
            <span className="text-[11px] text-[#718078] flex items-center gap-1">
              <Briefcase className="w-3 h-3 text-[#008C52]" /> Experience
            </span>
            <p className="font-bold text-[#17231D] mt-1">{activeModalApplicant.experience}</p>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-2 text-xs">
          <h4 className="font-bold text-[#17231D] uppercase tracking-wider text-[11px]">
            Direct Contact
          </h4>
          <div className="p-2.5 rounded-lg border border-[#E1EAE5] flex items-center justify-between">
            <span className="flex items-center gap-2 text-[#718078]">
              <Phone className="w-4 h-4 text-[#008C52]" /> +91 {activeModalApplicant.phone}
            </span>
            <a
              href={`tel:+91${activeModalApplicant.phone}`}
              className="px-2.5 py-1 text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] rounded-md hover:bg-[#D1EFE0]"
            >
              Call Candidate
            </a>
          </div>

          <div className="p-2.5 rounded-lg border border-[#E1EAE5] flex items-center justify-between">
            <span className="flex items-center gap-2 text-[#718078]">
              <Mail className="w-4 h-4 text-[#008C52]" /> {activeModalApplicant.email}
            </span>
            <a
              href={`mailto:${activeModalApplicant.email}`}
              className="px-2.5 py-1 text-[11px] font-bold text-[#718078] hover:text-[#17231D]"
            >
              Email
            </a>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <SecondaryButton
            fullWidth
            onClick={() => {
              toggleShortlistApplicant(activeModalApplicant.id);
            }}
          >
            {isShortlisted ? 'Un-shortlist' : 'Shortlist Candidate'}
          </SecondaryButton>
          <PrimaryButton
            fullWidth
            onClick={() => {
              showToast(`Interview invitation sent to ${activeModalApplicant.name}! 📞`);
              setActiveModalApplicant(null);
            }}
          >
            Invite to Interview
          </PrimaryButton>
        </div>
      </div>
    </Modal>
  );
};
