import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, FileText, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';

export const TermsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <ResponsiveContainer maxWidth="max-w-4xl">
      <div className="py-6 sm:py-10 px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-[#E1EAE5] shadow-sm p-6 sm:p-10">
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[#F1FAF5]">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#008C52]" />
              <span className="text-sm font-bold text-[#17231D]">Terms & Conditions</span>
            </div>
            <div className="w-10" />
          </div>

          <div className="mt-8 space-y-6 text-[#17231D]">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#008C52] bg-[#E7F6EE] px-3 py-1 rounded-full">
                Platform Rules & Compliance
              </span>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight mt-3">
                Work Finder Terms of Service
              </h1>
              <p className="text-xs text-[#718078] mt-1">
                Last updated: November 29, 2026 • Applies to all Workers and Employers
              </p>
            </div>

            <section className="space-y-3 text-sm leading-relaxed text-[#4A5550]">
              <h2 className="text-lg font-bold text-[#17231D] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#008C52]" /> 1. Worker Free Access Guarantee
              </h2>
              <div className="p-4 rounded-2xl bg-[#E7F6EE]/40 border border-[#008C52]/30 text-[#006B40] text-sm">
                <strong>Zero Fee Guarantee:</strong> Work Finder is 100% free for job seekers. We do not charge workers for browsing jobs, creating profiles, taking skill assessments, uploading resumes, or applying to vacancies. Any employer or third party demanding money or deposits for job interviews or offers on Work Finder is strictly fraudulent and will be permanently banned.
              </div>
            </section>

            <section className="space-y-3 text-sm leading-relaxed text-[#4A5550]">
              <h2 className="text-lg font-bold text-[#17231D] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#008C52]" /> 2. Employer Verification & Fair Recruitment
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>All business employers must undergo identity and document verification (GST, MSME Udyam, Shop & Establishment, or FSSAI certificate) before publishing job vacancies.</li>
                <li>Employers must clearly state truthful compensation, job timings, work location, and statutory benefits.</li>
                <li>Misleading salary claims, commission-only jobs disguised as fixed salaries, or illegal shift assignments (e.g. night shifts for minors under 18) are strictly prohibited.</li>
              </ul>
            </section>

            <section className="space-y-3 text-sm leading-relaxed text-[#4A5550]">
              <h2 className="text-lg font-bold text-[#17231D] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#D97706]" /> 3. Prohibited Content & Abuse Prevention
              </h2>
              <p>The following activities result in immediate account termination and police reporting where applicable:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Posting fraudulent job advertisements or pyramid schemes.</li>
                <li>Harvesting candidate contact numbers for spam or marketing without consent.</li>
                <li>Harassment, abusive language, or discrimination in worker-employer chat.</li>
                <li>Attempting to bypass platform security, automated scraping, or reverse engineering.</li>
              </ul>
            </section>

            <section className="space-y-3 text-sm leading-relaxed text-[#4A5550]">
              <h2 className="text-lg font-bold text-[#17231D]">
                4. Governing Law & Jurisdiction
              </h2>
              <p>
                These Terms are governed by and construed in accordance with the laws of the Republic of India. Any disputes arising out of or related to platform usage shall be subject to the exclusive jurisdiction of the competent courts in Tamil Nadu, India.
              </p>
            </section>
          </div>
        </div>
      </div>
    </ResponsiveContainer>
  );
};
