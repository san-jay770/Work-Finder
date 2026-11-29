import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Briefcase,
  FileText,
  User,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Upload,
  MessageSquare,
  Phone,
  Send,
  Lock,
  ArrowRight,
  Check,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { useJob } from '../../context/JobContext';
import { useAuth } from '../../context/AuthContext';
import { useRegistration } from '../../context/RegistrationContext';
import { useApp } from '../../context/AppContext';

export const WorkerJobApplyPage: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useApp();
  const { getJobById, submitApplication, hasWorkerApplied } = useJob();
  const { savedProfile } = useRegistration();

  const job = jobId ? getJobById(jobId) : undefined;
  const workerId = user?.id || 'worker-demo-1';

  // Wizard Step State
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;

  // Form states
  const [resumeFileName, setResumeFileName] = useState<string>(
    savedProfile?.fullTimeProfessionalDetails?.resumeFile?.name || 'sanjay_resume.pdf'
  );
  const [screeningAnswers, setScreeningAnswers] = useState<Record<string, string>>({
    'How many years of relevant experience do you have with React?': '2 Years',
    'Are you comfortable working on-site / hybrid in the specified location?': 'Yes, comfortable with on-site schedule',
  });
  const [contactPreference, setContactPreference] = useState<'In-App Chat' | 'Phone Call' | 'Both'>('Both');
  const [contactConsent, setContactConsent] = useState(true);
  const [accuracyConfirmed, setAccuracyConfirmed] = useState(true);
  const [validationError, setValidationError] = useState<string | null>(null);

  if (!job) {
    return (
      <ResponsiveContainer>
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <AlertCircle className="w-12 h-12 text-[#718078] mb-3" />
          <h2 className="text-base font-bold text-[#17231D]">Job Not Found</h2>
          <button
            onClick={() => navigate('/worker/search')}
            className="mt-3 px-4 py-2 bg-[#008C52] text-white rounded-xl text-xs font-bold"
          >
            Back to Search
          </button>
        </div>
      </ResponsiveContainer>
    );
  }

  // Already applied check
  if (hasWorkerApplied(workerId, job.id)) {
    return (
      <ResponsiveContainer>
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-3 bg-white">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#008C52] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-base font-black text-[#17231D]">Already Applied</h2>
          <p className="text-xs text-[#718078] max-w-xs">
            You have already submitted an active application for {job.title} at {job.businessName}.
          </p>
          <button
            onClick={() => navigate('/worker/applied')}
            className="px-5 py-2.5 bg-[#008C52] text-white rounded-xl text-xs font-bold"
          >
            View My Applications
          </button>
        </div>
      </ResponsiveContainer>
    );
  }

  const workerName = savedProfile?.personalDetails.fullName || user?.name || 'Sanjay Kumar';
  const workerPhone = savedProfile?.personalDetails.phone || user?.phone || '+91 98765 43210';
  const workerEducation =
    savedProfile?.education?.graduate?.highestQualification ||
    savedProfile?.education?.category ||
    'Graduate / 12th';
  const workerSkills = savedProfile?.fullTimeProfessionalDetails?.skills || [
    'Customer Service',
    'Communication',
    'Problem Solving',
  ];

  const validateStep = (step: number): boolean => {
    setValidationError(null);
    if (step === 2 && job.resumeRequired && !resumeFileName) {
      setValidationError('This position requires uploading or selecting a resume.');
      return false;
    }
    if (step === 3 && job.screeningQuestions && job.screeningQuestions.length > 0) {
      for (const q of job.screeningQuestions) {
        if (!screeningAnswers[q]?.trim()) {
          setValidationError(`Please answer: "${q}"`);
          return false;
        }
      }
    }
    if (step === 4 && !contactConsent) {
      setValidationError('Please give contact consent to allow the employer to reach you.');
      return false;
    }
    if (step === 5 && !accuracyConfirmed) {
      setValidationError('Please confirm that your submitted application information is accurate.');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(totalSteps, prev + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    } else {
      navigate(`/worker/jobs/${job.id}`);
    }
  };

  const handleSubmit = () => {
    if (!validateStep(5)) return;

    const result = submitApplication({
      jobId: job.id,
      workerId,
      workerName,
      workerPhone,
      workerEmail: savedProfile?.personalDetails.email || 'sanjay.worker@jobnest.app',
      workerEducation,
      workerExperience: job.experienceRequirement,
      workerSkills,
      workerLocation: job.city,
      ownerId: job.ownerUserId,
      businessId: job.businessId,
      businessName: job.businessName,
      jobTitle: job.title,
      employmentType: job.employmentType,
      salary:
        job.salaryType === 'FIXED'
          ? `₹${job.salaryAmount} / ${job.paymentFrequency}`
          : `₹${job.salaryMin} - ₹${job.salaryMax}`,
      paymentFrequency: job.paymentFrequency,
      resumeUrl: job.resumeRequired ? 'https://jobnest.app/resumes/worker_resume.pdf' : undefined,
      resumeFileName: job.resumeRequired ? resumeFileName : undefined,
      screeningAnswers,
      contactPreference,
      contactConsent,
    });

    if (result.success && result.application) {
      navigate(`/worker/applications/success/${result.application.id}`);
    } else {
      setValidationError(result.error || 'Failed to submit application.');
    }
  };

  return (
    <ResponsiveContainer>
      <div className="flex-1 flex flex-col bg-white">
        {/* Header */}
        <div className="sticky top-0 z-30 bg-white border-b border-[#E1EAE5] px-4 py-3 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleBack}
              className="w-9 h-9 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <span className="text-[10px] font-bold text-[#008C52] uppercase">
                Step {currentStep} of {totalSteps}
              </span>
              <h1 className="text-sm font-black text-[#17231D]">
                {currentStep === 1 && 'Confirm Profile'}
                {currentStep === 2 && 'Resume Submission'}
                {currentStep === 3 && 'Screening Questions'}
                {currentStep === 4 && 'Contact Preferences'}
                {currentStep === 5 && 'Review & Submit'}
              </h1>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#E1EAE5] h-1 flex">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-full flex-1 transition-all duration-300 ${
                i + 1 <= currentStep ? 'bg-[#008C52]' : 'bg-transparent'
              }`}
            />
          ))}
        </div>

        {/* Error Alert */}
        {validationError && (
          <div className="m-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2 animate-fadeIn">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Selected Job Header Banner */}
        <div className="m-4 p-3.5 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-[#008C52] uppercase">Applying for</span>
            <h2 className="text-xs font-black text-[#17231D]">{job.title}</h2>
            <p className="text-[11px] text-[#718078]">{job.businessName} • {job.city}</p>
          </div>
          <span className="text-[11px] font-bold text-[#006B40] bg-[#E7F6EE] px-2.5 py-1 rounded-lg shrink-0">
            {job.employmentType}
          </span>
        </div>

        {/* Step Body */}
        <div className="flex-1 p-4 pb-28 space-y-5 overflow-y-auto text-xs">
          {/* STEP 1: Confirm Profile */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-black text-[#17231D]">Confirm Candidate Profile</h3>
                <p className="text-xs text-[#718078]">
                  This verified information will be presented to {job.businessName}.
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-[#E1EAE5] bg-white space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#718078] font-bold uppercase">Full Name</span>
                    <p className="text-sm font-bold text-[#17231D]">{workerName}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5" /> Mobile Verified
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E1EAE5]">
                  <div>
                    <span className="text-[10px] text-[#718078] font-bold uppercase">Phone</span>
                    <p className="font-semibold text-[#17231D]">{workerPhone}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#718078] font-bold uppercase">Education</span>
                    <p className="font-semibold text-[#17231D]">{workerEducation}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E1EAE5]">
                  <span className="text-[10px] text-[#718078] font-bold uppercase block mb-1">
                    Key Skills
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {workerSkills.map((s) => (
                      <span
                        key={s}
                        className="text-[11px] font-semibold bg-[#E7F6EE] text-[#006B40] px-2.5 py-0.5 rounded-md"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-3 bg-[#F1FAF5] rounded-xl border border-[#13A66A]/20 flex items-center justify-between">
                <span className="text-xs text-[#006B40]">Need to update your general profile?</span>
                <button
                  type="button"
                  onClick={() => navigate('/worker/register/personal')}
                  className="text-xs font-bold text-[#008C52] underline"
                >
                  Edit Profile
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Resume */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-black text-[#17231D]">Resume / CV</h3>
                <p className="text-xs text-[#718078]">
                  {job.resumeRequired
                    ? 'This employer requires a resume for role screening.'
                    : 'Resume is optional for this position. You can apply with your verified profile.'}
                </p>
              </div>

              {resumeFileName ? (
                <div className="p-4 rounded-2xl border border-[#13A66A] bg-[#E7F6EE]/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#008C52] text-white flex items-center justify-center">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#17231D] block">
                        {resumeFileName}
                      </span>
                      <span className="text-[10px] text-[#008C52] font-semibold">
                        Ready to submit • PDF Document
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setResumeFileName('')}
                    className="text-xs font-bold text-red-600 hover:underline"
                  >
                    Replace
                  </button>
                </div>
              ) : (
                <div className="p-6 rounded-2xl border-2 border-dashed border-[#E1EAE5] text-center space-y-2 hover:border-[#008C52] transition">
                  <Upload className="w-8 h-8 text-[#008C52] mx-auto" />
                  <p className="text-xs font-bold text-[#17231D]">Upload PDF Resume</p>
                  <p className="text-[11px] text-[#718078]">Supports PDF, DOCX up to 5 MB</p>
                  <button
                    type="button"
                    onClick={() => setResumeFileName('sanjay_resume_2026.pdf')}
                    className="mt-2 px-4 py-2 bg-[#008C52] text-white rounded-xl text-xs font-bold inline-block"
                  >
                    Select File (Demo Action)
                  </button>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: Screening Questions */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-black text-[#17231D]">Employer Screening Questions</h3>
                <p className="text-xs text-[#718078]">
                  Please answer these questions set by {job.businessName}.
                </p>
              </div>

              {job.screeningQuestions && job.screeningQuestions.length > 0 ? (
                job.screeningQuestions.map((q, idx) => (
                  <div key={idx} className="space-y-1.5 p-3.5 rounded-2xl border border-[#E1EAE5] bg-white">
                    <label className="block text-xs font-bold text-[#17231D]">
                      {idx + 1}. {q} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={screeningAnswers[q] || ''}
                      onChange={(e) =>
                        setScreeningAnswers((prev) => ({ ...prev, [q]: e.target.value }))
                      }
                      rows={2}
                      className="w-full p-2.5 rounded-xl border border-[#E1EAE5] text-xs font-medium focus:outline-none focus:border-[#008C52]"
                      placeholder="Type your response here..."
                    />
                  </div>
                ))
              ) : (
                <div className="p-5 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] text-center">
                  <CheckCircle2 className="w-6 h-6 text-[#008C52] mx-auto mb-1.5" />
                  <p className="font-bold text-[#17231D]">No screening questions required</p>
                  <p className="text-[11px] text-[#718078] mt-0.5">
                    Click continue to choose your contact preferences.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: Contact Permission */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-black text-[#17231D]">
                  Choose How Employers Can Contact You
                </h3>
                <p className="text-xs text-[#718078]">
                  JobNest keeps your direct phone number confidential until you decide to share it.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'In-App Chat', label: 'Chat Only', icon: MessageSquare },
                  { id: 'Phone Call', label: 'Call Only', icon: Phone },
                  { id: 'Both', label: 'Both', icon: ShieldCheck },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = contactPreference === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setContactPreference(item.id as any)}
                      className={`p-3 rounded-xl border text-center font-bold flex flex-col items-center gap-1.5 transition ${
                        isSelected
                          ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                          : 'bg-white border-[#E1EAE5] text-[#718078]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Consent check */}
              <div className="p-3.5 rounded-2xl bg-[#F1FAF5] border border-[#13A66A]/20 flex items-start gap-2.5">
                <input
                  type="checkbox"
                  id="consent"
                  checked={contactConsent}
                  onChange={(e) => setContactConsent(e.target.checked)}
                  className="w-4 h-4 accent-[#008C52] mt-0.5"
                />
                <label htmlFor="consent" className="text-[11px] text-[#006B40] leading-snug">
                  I give consent for <strong>{job.businessName}</strong> to contact me regarding
                  this job opening through my chosen communication preference.
                </label>
              </div>
            </div>
          )}

          {/* STEP 5: Final Review */}
          {currentStep === 5 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-black text-[#17231D]">Review & Submit Application</h3>
                <p className="text-xs text-[#718078]">
                  Confirm details before sending your application directly to the recruiter.
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-[#E1EAE5] bg-white space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-[#E1EAE5]">
                  <div>
                    <span className="text-[10px] text-[#718078] font-bold uppercase">Applicant</span>
                    <p className="font-bold text-[#17231D]">{workerName}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-[#718078] font-bold uppercase">Contact Mode</span>
                    <p className="font-bold text-[#008C52]">{contactPreference}</p>
                  </div>
                </div>

                {job.resumeRequired && (
                  <div>
                    <span className="text-[10px] text-[#718078] font-bold uppercase block">
                      Attached Resume
                    </span>
                    <p className="font-semibold text-[#17231D]">{resumeFileName}</p>
                  </div>
                )}

                <div>
                  <span className="text-[10px] text-[#718078] font-bold uppercase block">
                    Position Applied For
                  </span>
                  <p className="font-bold text-[#17231D]">{job.title} at {job.businessName}</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-start gap-2.5">
                <input
                  type="checkbox"
                  id="accuracy"
                  checked={accuracyConfirmed}
                  onChange={(e) => setAccuracyConfirmed(e.target.checked)}
                  className="w-4 h-4 accent-[#008C52] mt-0.5"
                />
                <label htmlFor="accuracy" className="text-[11px] text-[#17231D] font-medium leading-snug">
                  I confirm that the information provided in this application is accurate and truthful.
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Actions Bar */}
        <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E1EAE5] p-4 flex items-center justify-between gap-3 max-w-2xl mx-auto shadow-lg">
          <button
            type="button"
            onClick={handleBack}
            className="px-4 py-3 rounded-xl border border-[#E1EAE5] text-xs font-bold text-[#718078] hover:bg-gray-50 transition"
          >
            Back
          </button>

          {currentStep < totalSteps ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex-1 py-3 px-4 rounded-xl bg-[#008C52] text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#006B40] transition shadow-md"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="flex-1 py-3 px-4 rounded-xl bg-[#008C52] text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#006B40] transition shadow-md"
            >
              <Send className="w-4 h-4" />
              <span>Submit Application</span>
            </button>
          )}
        </div>
      </div>
    </ResponsiveContainer>
  );
};

