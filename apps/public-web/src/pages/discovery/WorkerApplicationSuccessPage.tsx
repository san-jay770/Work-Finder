import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Calendar,
  Building,
  Briefcase,
  MessageSquare,
  Home,
  FileCheck,
  ShieldCheck,
  Lightbulb,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { useJob } from '../../context/JobContext';
import { useAuth } from '../../context/AuthContext';

export const WorkerApplicationSuccessPage: React.FC = () => {
  const { applicationId } = useParams<{ applicationId: string }>();
  const navigate = useNavigate();
  const { getApplicationById, startChatWithEmployer } = useJob();
  const { user } = useAuth();

  const application = applicationId ? getApplicationById(applicationId) : undefined;

  const homePath =
    user?.jobTypePreference === 'FULL_TIME'
      ? '/home/worker/full-time'
      : '/home/worker/part-time';

  return (
    <ResponsiveContainer>
      <div className="flex-1 flex flex-col justify-between p-5 sm:p-8 bg-white text-center w-full">
        <div className="w-full max-w-lg mx-auto pt-4 space-y-5">
          {/* Green Check Animation Badge */}
          <div className="w-20 h-20 rounded-full bg-[#E7F6EE] text-[#008C52] flex items-center justify-center mx-auto shadow-sm border border-[#13A66A]/20">
            <CheckCircle2 className="w-12 h-12 stroke-[2.2px]" />
          </div>

          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight">
              Application Submitted Successfully!
            </h1>
            <p className="text-xs text-[#718078] leading-relaxed">
              Your application has been sent directly to the employer's dashboard for review.
            </p>
          </div>

          {/* Details Card */}
          <div className="p-4 rounded-2xl border border-[#E1EAE5] bg-[#F7FAF8] text-left space-y-3 text-xs">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] text-[#718078] font-bold uppercase">Position</span>
                <p className="font-bold text-[#17231D] text-sm">
                  {application?.jobTitle || 'Job Application'}
                </p>
              </div>
              <span className="text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2.5 py-0.5 rounded-full">
                Status: Applied
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E1EAE5]">
              <div>
                <span className="text-[10px] text-[#718078] font-bold uppercase">Employer</span>
                <p className="font-semibold text-[#17231D]">
                  {application?.businessName || 'Verified Employer'}
                </p>
              </div>
              <div>
                <span className="text-[10px] text-[#718078] font-bold uppercase">Application Ref</span>
                <p className="font-mono text-[11px] text-[#718078]">
                  #{applicationId?.slice(-6) || 'JOBNEST'}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E1EAE5] text-[11px] text-[#718078] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#008C52]" />
              <span>Applied on {new Date().toLocaleDateString()}</span>
            </div>
          </div>

          {/* Trust Notice */}
          <div className="p-3 bg-[#F1FAF5] rounded-xl border border-[#13A66A]/20 text-[11px] text-[#006B40] leading-snug flex items-start gap-2">
            <Lightbulb className="w-4 h-4 text-[#008C52] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Employers typically review submissions within 24–48 hours. You will receive updates in your <strong>Applied</strong> tab.
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-lg mx-auto pt-8 pb-4 space-y-2.5">
          <button
            type="button"
            onClick={() => navigate('/worker/applied')}
            className="w-full py-3.5 px-4 rounded-xl bg-[#008C52] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#006B40] transition shadow-md"
          >
            <FileCheck className="w-4 h-4" />
            <span>View All My Applications</span>
          </button>

          {application && (
            <button
              type="button"
              onClick={() => {
                startChatWithEmployer(application.jobId);
                navigate(homePath);
              }}
              className="w-full py-3 rounded-xl border border-[#008C52] text-[#008C52] text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#E7F6EE] transition"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Send Message to Recruiter</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => navigate(homePath)}
            className="w-full py-2.5 text-xs font-bold text-[#718078] hover:text-[#17231D] flex items-center justify-center gap-1.5"
          >
            <Home className="w-4 h-4" />
            <span>Back to Worker Home</span>
          </button>
        </div>
      </div>
    </ResponsiveContainer>
  );
};
