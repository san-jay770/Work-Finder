import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  FileText,
  Copy,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Edit2,
  Sliders,
  Building2,
  ChevronRight,
  Save,
  Briefcase,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useAI } from '../../context/AIContext';
import { useAuth } from '../../context/AuthContext';
import { useJobPosting } from '../../context/JobPostingContext';
import { GeneratedJobDescription } from '../../types/ai';
import { AIDemoBadge } from '../../components/ai/AIDemoBadge';

export const OwnerAIJobDescriptionPage: React.FC = () => {
  const navigate = useNavigate();
  const { generateJobDescription, isGeneratingJobDesc } = useAI();
  const { user } = useAuth();
  const { updateAdvancedHireDraft } = useJobPosting();

  const [title, setTitle] = useState('Senior Store Supervisor');
  const [category, setCategory] = useState('Retail & Supermarket');
  const [employmentType, setEmploymentType] = useState('Full-Time');
  const [experience, setExperience] = useState('1–3 Years');
  const [education, setEducation] = useState('Any Graduate / 12th Pass');
  const [skillsText, setSkillsText] = useState('Customer Service, Inventory Management, POS Billing, Tamil Communication');
  const [salary, setSalary] = useState('18000');
  const [paymentFrequency, setPaymentFrequency] = useState('Monthly');
  const [location, setLocation] = useState('Coimbatore');
  const [workingHours, setWorkingHours] = useState('9:00 AM – 7:00 PM (Rotational Shift)');
  const [benefitsText, setBenefitsText] = useState('Annual Bonus, Meal Allowance, Overtime Pay');
  const [responsibilitiesText, setResponsibilitiesText] = useState('');

  const [generatedResult, setGeneratedResult] = useState<GeneratedJobDescription | null>(null);
  const [copiedToast, setCopiedToast] = useState(false);
  const [toneMode, setToneMode] = useState<'standard' | 'short' | 'formal'>('standard');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const skillsArray = skillsText.split(',').map((s) => s.trim()).filter(Boolean);
    const benefitsArray = benefitsText.split(',').map((b) => b.trim()).filter(Boolean);

    const res = await generateJobDescription({
      ownerId: user?.id || 'owner_1',
      businessId: user?.businessName || 'biz_1',
      title,
      category,
      employmentType,
      experience,
      education,
      skills: skillsArray,
      salary,
      paymentFrequency,
      location,
      workingHours,
      benefits: benefitsArray,
      responsibilities: responsibilitiesText,
    });

    setGeneratedResult(res);
  };

  const handleCopyText = () => {
    if (!generatedResult) return;
    const fullText = `
${generatedResult.jobTitle} - ${generatedResult.sourceFields.employmentType}
Location: ${generatedResult.sourceFields.location} | Salary: ₹${generatedResult.sourceFields.salary} / ${generatedResult.sourceFields.paymentFrequency}

OVERVIEW:
${generatedResult.generatedContent.overview}

RESPONSIBILITIES:
${generatedResult.generatedContent.responsibilities.map((r) => `• ${r}`).join('\n')}

REQUIRED SKILLS & QUALIFICATIONS:
• ${generatedResult.generatedContent.requiredSkills.join(', ')}
• ${generatedResult.generatedContent.qualifications}

BENEFITS & PERKS:
${generatedResult.generatedContent.benefits.map((b) => `• ${b}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(fullText);
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2500);
  };

  const handleUseInJobPosting = () => {
    if (!generatedResult) return;
    updateAdvancedHireDraft({
      title: generatedResult.jobTitle,
      category: generatedResult.sourceFields.category,
      employmentType: generatedResult.sourceFields.employmentType as any,
      description: generatedResult.generatedContent.overview,
      responsibilities: generatedResult.generatedContent.responsibilities.join('\n'),
      requiredSkills: generatedResult.generatedContent.requiredSkills,
      salaryAmount: generatedResult.sourceFields.salary,
      paymentFrequency: generatedResult.sourceFields.paymentFrequency as any,
      city: generatedResult.sourceFields.location,
      benefits: generatedResult.generatedContent.benefits,
    });

    navigate('/owner/jobs/advanced-hire');
  };

  return (
    <ResponsiveContainer>
      <TopHeader showLocation showRoleBadge />

      <div className="flex-1 overflow-y-auto pb-6">
        <div className="p-4 sm:p-5 space-y-6">
          {/* Header */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#008C52] uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#008C52]" />
                Employer AI Intelligence
              </span>
              <AIDemoBadge />
            </div>
            <h1 className="text-xl font-bold text-[#17231D] tracking-tight">AI Job Description Assistant</h1>
            <p className="text-xs text-[#718078] leading-relaxed">
              Generate structured, professional, and compliant job descriptions without manual copywriting.
            </p>
          </div>

          {/* Form & Generation View */}
          <form onSubmit={handleGenerate} className="p-5 rounded-3xl bg-white border border-[#E1EAE5] shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider">Position Parameters</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-[11px] font-semibold text-[#17231D] block mb-1">Job Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#17231D] block mb-1">Business Category *</label>
                <input
                  type="text"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#17231D] block mb-1">Employment Type</label>
                <select
                  value={employmentType}
                  onChange={(e) => setEmploymentType(e.target.value)}
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                >
                  <option value="Full-Time">Full-Time</option>
                  <option value="Part-Time">Part-Time</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#17231D] block mb-1">Experience Level</label>
                <input
                  type="text"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#17231D] block mb-1">Salary Offer *</label>
                <input
                  type="text"
                  required
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  placeholder="e.g. 15000"
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#17231D] block mb-1">Payment Frequency</label>
                <select
                  value={paymentFrequency}
                  onChange={(e) => setPaymentFrequency(e.target.value)}
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                >
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-[#17231D] block mb-1">
                Required Skills (Comma separated)
              </label>
              <input
                type="text"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                placeholder="e.g. Customer Service, Cash Handling, Tamil Fluency"
                className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-[#17231D] block mb-1">
                Benefits / Perks (Comma separated)
              </label>
              <input
                type="text"
                value={benefitsText}
                onChange={(e) => setBenefitsText(e.target.value)}
                placeholder="e.g. Daily Meals, Incentives, Tea Allowance"
                className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
              />
            </div>

            <button
              type="submit"
              disabled={isGeneratingJobDesc}
              className="w-full py-3 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center justify-center gap-2"
            >
              {isGeneratingJobDesc ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Professional Description...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Job Description</span>
                </>
              )}
            </button>
          </form>

          {/* Generated Result Card */}
          {generatedResult && (
            <div className="p-5 rounded-3xl bg-white border border-[#E1EAE5] shadow-sm space-y-5 animate-in fade-in">
              <div className="flex items-center justify-between border-b border-[#E1EAE5] pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#008C52]" />
                  <h3 className="font-bold text-sm text-[#17231D]">Generated Description Output</h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyText}
                    className="px-3 py-1.5 bg-[#F7FAF8] hover:bg-[#E1EAE5] text-[#17231D] text-xs font-semibold rounded-lg transition flex items-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedToast ? 'Copied!' : 'Copy Text'}</span>
                  </button>
                </div>
              </div>

              {/* Overview */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#718078] block mb-1">
                  Role Overview
                </span>
                <p className="text-xs text-[#17231D] leading-relaxed p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  {generatedResult.generatedContent.overview}
                </p>
              </div>

              {/* Responsibilities */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#718078] block mb-1">
                  Key Responsibilities
                </span>
                <ul className="text-xs text-[#17231D] space-y-1.5 p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  {generatedResult.generatedContent.responsibilities.map((r, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#008C52] font-bold">•</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills & Working details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  <span className="text-[10px] text-[#718078] font-bold uppercase block mb-1">Skills Included</span>
                  <div className="flex flex-wrap gap-1">
                    {generatedResult.generatedContent.requiredSkills.map((s, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-md bg-[#E7F6EE] text-[#008C52] text-[10px] font-bold">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  <span className="text-[10px] text-[#718078] font-bold uppercase block mb-1">Working Specifics</span>
                  <p className="text-[11px] text-[#17231D] font-medium leading-relaxed">
                    {generatedResult.generatedContent.workingDetails}
                  </p>
                </div>
              </div>

              {/* Action: Use in Job Posting */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={handleUseInJobPosting}
                  className="flex-1 py-3 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center justify-center gap-2"
                >
                  <span>Use in Advanced Hire Posting</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <BottomNavigation role="owner" />
    </ResponsiveContainer>
  );
};
