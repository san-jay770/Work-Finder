import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Shield, Lock, FileText, Smartphone, Database, Trash2 } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';

export const PrivacyPolicyPage: React.FC = () => {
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
              <Shield className="w-5 h-5 text-[#008C52]" />
              <span className="text-sm font-bold text-[#17231D]">Work Finder Legal &amp; Privacy</span>
            </div>
            <div className="w-10" />
          </div>

          <div className="mt-8 space-y-6 text-[#17231D]">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#008C52] bg-[#E7F6EE] px-3 py-1 rounded-full">
                DPDP Act (India) &amp; Google Play Compliant
              </span>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight mt-3">
                Work Finder Privacy Policy
              </h1>
              <p className="text-xs text-[#718078] mt-1">
                Last updated: November 29, 2026 • Effective Date: November 29, 2026
              </p>
            </div>

            <section className="space-y-3 text-sm leading-relaxed text-[#4A5550]">
              <h2 className="text-lg font-bold text-[#17231D] flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#008C52]" /> 1. Commitment to User Privacy &amp; Free Job Seeking
              </h2>
              <p>
                Work Finder ("we", "our", or "the Platform") operates an employment and recruitment marketplace connecting job seekers ("Workers") with registered business employers ("Owners"). We strictly guarantee that <strong>Workers search and apply for jobs completely free of charge with zero fees, no deductions, and no paywalls.</strong>
              </p>
            </section>

            <section className="space-y-3 text-sm leading-relaxed text-[#4A5550]">
              <h2 className="text-lg font-bold text-[#17231D] flex items-center gap-2">
                <Database className="w-4 h-4 text-[#008C52]" /> 2. Information We Collect
              </h2>
              <p>We collect only the information necessary to facilitate employment matching:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Identity & Contact:</strong> Mobile number (verified via cryptographic OTP), full name, date of birth, gender, and optional profile photograph.</li>
                <li><strong>Worker Profile & Career Details:</strong> Education level (school, college, graduate), institution name, branch/department, graduation year, employment preferences (part-time/full-time, shift timings, available days), skills, work experience, and uploaded resume documents.</li>
                <li><strong>Employer & Business Data:</strong> Business name, legal entity type, business category, business address, phone, GST/MSME/FSSAI verification certificates, and employee count.</li>
                <li><strong>Geographical Location:</strong> Precise or approximate location (latitude/longitude) used strictly when requested to discover nearby job vacancies. Exact device coordinates are never disclosed to employers without consent.</li>
                <li><strong>Communications & Interactions:</strong> In-app messaging, interview schedule updates, applications, and customer support requests.</li>
                <li><strong>Device & Notification Data:</strong> Device token for Firebase Cloud Messaging (FCM) push notifications and technical diagnostics.</li>
                <li><strong>Payment & Billing (Employers Only):</strong> Order details, GST tax records, transaction IDs, and credit ledger entries. We do not store raw credit card numbers or CVVs.</li>
              </ul>
            </section>

            <section className="space-y-3 text-sm leading-relaxed text-[#4A5550]">
              <h2 className="text-lg font-bold text-[#17231D] flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#008C52]" /> 3. How We Use Information
              </h2>
              <p>Your data is processed strictly for the following purposes:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Authenticating login sessions via mobile OTP.</li>
                <li>Displaying job opportunities matching skills, availability, and commute radius.</li>
                <li>Delivering worker applications directly to verified employers.</li>
                <li>Enabling real-time chat and interview scheduling.</li>
                <li>AI resume processing with human-in-the-loop review before updating profiles.</li>
                <li>Fraud prevention, business document verification, and platform integrity.</li>
              </ul>
            </section>

            <section className="space-y-3 text-sm leading-relaxed text-[#4A5550]">
              <h2 className="text-lg font-bold text-[#17231D] flex items-center gap-2">
                <Trash2 className="w-4 h-4 text-[#008C52]" /> 4. Data Retention, Portability & Account Deletion
              </h2>
              <p>
                You retain complete ownership over your personal data. You may request immediate deletion of your account at any time through the in-app settings (<strong>Profile → Settings → Delete Account</strong>) or via our public web deletion portal at <a href="/delete-account" className="text-[#008C52] font-semibold underline">workfinder.in/delete-account</a> without needing to log in.
              </p>
              <p>
                Upon confirming deletion, all worker profiles, resumes, chat messages, and search preferences are permanently expunged or irreversibly anonymized within 30 days, except records required to be retained under applicable statutory laws (such as GST invoice records for business transactions).
              </p>
            </section>

            <section className="space-y-3 text-sm leading-relaxed text-[#4A5550]">
              <h2 className="text-lg font-bold text-[#17231D] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#008C52]" /> 5. Grievance Officer &amp; Contact Information
              </h2>
              <p>
                In accordance with the Digital Personal Data Protection (DPDP) Act, 2023, and Information Technology Rules:
              </p>
              <div className="p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] space-y-1 text-xs">
                <p><strong>Grievance Officer:</strong> Chief Privacy &amp; Compliance Officer, Work Finder</p>
                <p><strong>Email:</strong> privacy@workfinder.in / support@workfinder.in</p>
                <p><strong>Office:</strong> Work Finder Technologies, Old Bus Stand Road, Rasipuram, Namakkal District, Tamil Nadu – 637408, India</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </ResponsiveContainer>
  );
};
