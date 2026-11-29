import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Activity,
  Clock,
  Save,
  RotateCcw,
  ToggleLeft,
  ToggleRight,
  BarChart3,
  Users,
  FileText,
  Lock,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAI } from '../../context/AIContext';
import { useAdmin } from '../../context/AdminContext';
import { DEFAULT_AI_MATCHING_WEIGHTS } from '../../types/ai';

export const AdminAIInsightsPage: React.FC = () => {
  const { config, updateConfig, usageStats } = useAI();
  const { recordAuditLog } = useAdmin();

  const [weights, setWeights] = useState(config.matchingWeights);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const totalWeight =
    weights.skills +
    weights.experience +
    weights.education +
    weights.location +
    weights.salary +
    weights.availability;

  const handleSaveWeights = (e: React.FormEvent) => {
    e.preventDefault();
    if (totalWeight !== 100) {
      alert(`Total weights must sum to exactly 100% (currently ${totalWeight}%). Please adjust.`);
      return;
    }

    updateConfig({ matchingWeights: weights });
    recordAuditLog(
      'AI_WEIGHTS_UPDATED',
      'SETTING',
      'ai_matching_weights',
      'AI Scoring Weights Formula',
      `Updated weights: Skills ${weights.skills}%, Exp ${weights.experience}%, Edu ${weights.education}%, Loc ${weights.location}%`
    );

    setToastMessage('AI matching formula weights updated and deployed across all marketplace queries.');
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleResetDefaults = () => {
    setWeights(DEFAULT_AI_MATCHING_WEIGHTS);
  };

  return (
    <AdminLayout title="AI Governance">
      <div className="space-y-6">
        {/* Toast */}
        {toastMessage && (
          <div className="p-4 rounded-xl bg-[#E7F6EE] border border-[#008C52] text-[#008C52] text-sm font-semibold flex items-center justify-between shadow-xs animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#008C52]" />
              <span>{toastMessage}</span>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#008C52] animate-pulse" />
              <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">AI Intelligence & Governance</h1>
            </div>
            <p className="text-sm text-[#718078] mt-1">
              Audit matching telemetry, toggle AI features, configure transparent scoring formulas, and inspect safety policies
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-[#E7F6EE] text-[#008C52] text-xs font-bold border border-[#008C52]/20 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>{config.demoMode ? 'Demo AI Mode (Deterministic Engine)' : 'FastAPI Cloud Service'}</span>
            </span>
          </div>
        </div>

        {/* 4 Telemetry Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Job Match Runs</span>
              <div className="w-8 h-8 rounded-lg bg-[#F1FAF5] text-[#008C52] flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-[#17231D] mt-2">{usageStats.jobMatchingRequests}</div>
            <div className="text-xs text-[#718078] mt-1">Across Part-Time & Full-Time</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Resumes Analyzed</span>
              <div className="w-8 h-8 rounded-lg bg-[#E7F6EE] text-[#008C52] flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-[#008C52] mt-2">{usageStats.resumeAnalysisRequests}</div>
            <div className="text-xs text-[#718078] mt-1">100% User Consented</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Career Chat Inquiries</span>
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-blue-600 mt-2">{usageStats.careerAssistantRequests}</div>
            <div className="text-xs text-[#718078] mt-1">Grounded career answers</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Avg Latency</span>
              <div className="w-8 h-8 rounded-lg bg-gray-100 text-gray-700 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-[#17231D] mt-2">{usageStats.averageResponseTimeMs} ms</div>
            <div className="text-xs text-[#008C52] font-semibold mt-1">0 Failed Requests</div>
          </div>
        </div>

        {/* Feature Switches & Matching Weights Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: AI Feature Kill-Switches */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E1EAE5] shadow-xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E1EAE5] pb-3">
              <div>
                <h3 className="font-bold text-sm text-[#17231D]">AI Feature Toggles</h3>
                <p className="text-xs text-[#718078]">Enable or suspend individual AI capabilities</p>
              </div>
              <Activity className="w-4 h-4 text-[#008C52]" />
            </div>

            <div className="space-y-3 pt-1">
              {[
                {
                  key: 'jobRecommendationsEnabled',
                  label: 'Personalized Job Matching',
                  desc: 'Recommends jobs on Worker Home with match badges',
                  value: config.jobRecommendationsEnabled,
                },
                {
                  key: 'resumeAnalyzerEnabled',
                  label: 'AI Resume Analyzer',
                  desc: 'Extracts skills & education with user consent review',
                  value: config.resumeAnalyzerEnabled,
                },
                {
                  key: 'careerAssistantEnabled',
                  label: 'AI Career Assistant',
                  desc: 'Conversational chat for career & interview guidance',
                  value: config.careerAssistantEnabled,
                },
                {
                  key: 'skillGapAnalyzerEnabled',
                  label: 'Skill Gap Analyzer',
                  desc: 'Compares worker profile against target role demands',
                  value: config.skillGapAnalyzerEnabled,
                },
                {
                  key: 'jobDescriptionGenEnabled',
                  label: 'Job Description Generator',
                  desc: 'Helps employers draft structured job postings',
                  value: config.jobDescriptionGenEnabled,
                },
                {
                  key: 'candidateMatchingEnabled',
                  label: 'Owner Candidate Matching',
                  desc: 'Scores applicant compatibility for employers',
                  value: config.candidateMatchingEnabled,
                },
              ].map((feat) => (
                <div
                  key={feat.key}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]"
                >
                  <div className="pr-2">
                    <span className="text-xs font-bold text-[#17231D] block">{feat.label}</span>
                    <span className="text-[11px] text-[#718078] leading-tight block mt-0.5">{feat.desc}</span>
                  </div>
                  <button
                    onClick={() => updateConfig({ [feat.key]: !feat.value })}
                    className="text-[#008C52] shrink-0"
                  >
                    {feat.value ? (
                      <ToggleRight className="w-7 h-7 text-[#008C52]" />
                    ) : (
                      <ToggleLeft className="w-7 h-7 text-gray-400" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Configurable Matching Weights Slider */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E1EAE5] shadow-xs p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#E1EAE5] pb-3">
              <div>
                <h3 className="font-bold text-sm text-[#17231D]">Explainable Match Scoring Weights</h3>
                <p className="text-xs text-[#718078]">Formula weights used for candidate & job compatibility</p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                    totalWeight === 100 ? 'bg-[#E7F6EE] text-[#008C52]' : 'bg-red-50 text-red-600'
                  }`}
                >
                  Total: {totalWeight}%
                </span>
                <button
                  type="button"
                  onClick={handleResetDefaults}
                  className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg"
                  title="Reset to 30/20/15/15/10/10 Defaults"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <form onSubmit={handleSaveWeights} className="space-y-4">
              {[
                { key: 'skills', label: 'Skills Match Weight', val: weights.skills, min: 10, max: 50 },
                { key: 'experience', label: 'Experience Match Weight', val: weights.experience, min: 10, max: 40 },
                { key: 'location', label: 'Location Match Weight', val: weights.location, min: 5, max: 30 },
                { key: 'availability', label: 'Work Type & Shift Weight', val: weights.availability, min: 5, max: 25 },
                { key: 'education', label: 'Education Match Weight', val: weights.education, min: 5, max: 25 },
                { key: 'salary', label: 'Salary Compatibility Weight', val: weights.salary, min: 5, max: 25 },
              ].map((dim) => (
                <div key={dim.key} className="space-y-1 text-xs">
                  <div className="flex justify-between items-center font-semibold">
                    <span className="text-[#17231D]">{dim.label}</span>
                    <span className="font-bold text-[#008C52]">{dim.val}%</span>
                  </div>
                  <input
                    type="range"
                    min={dim.min}
                    max={dim.max}
                    value={dim.val}
                    onChange={(e) =>
                      setWeights((prev) => ({
                        ...prev,
                        [dim.key]: parseInt(e.target.value) || 0,
                      }))
                    }
                    className="w-full h-2 bg-[#F1FAF5] rounded-lg appearance-none cursor-pointer accent-[#008C52]"
                  />
                </div>
              ))}

              <div className="pt-3 border-t border-[#E1EAE5] flex justify-end">
                <button
                  type="submit"
                  disabled={totalWeight !== 100}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-xs ${
                    totalWeight === 100
                      ? 'bg-[#008C52] hover:bg-[#006B40] text-white cursor-pointer'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <Save className="w-4 h-4" />
                  <span>Save Formula Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Ethical AI & Anti-Bias Verification Ledger */}
        <div className="bg-white rounded-2xl border border-[#E1EAE5] shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-[#17231D]">Ethical AI & Compliance Safeguards</h3>
              <p className="text-xs text-[#718078]">Hard constraints enforced in code before any AI ranking executes</p>
            </div>
            <Lock className="w-4 h-4 text-[#008C52]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#008C52] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#17231D] block">Zero Protected Personal Characteristics</span>
                <p className="text-[#718078] text-[11px] mt-0.5">
                  Religion, caste, race, gender, and personal attributes are completely excluded from scoring.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#008C52] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#17231D] block">Hard Eligibility Gate Prior to Ranking</span>
                <p className="text-[#718078] text-[11px] mt-0.5">
                  Published status, minor curfew protection, and strict radius limits are verified before AI scores.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#008C52] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#17231D] block">Human-in-the-Loop Final Hiring Decisions</span>
                <p className="text-[#718078] text-[11px] mt-0.5">
                  AI scores are purely advisory. Automated rejection or automatic hiring based on AI is prohibited.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#008C52] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#17231D] block">Mandatory User Consent for Resumes</span>
                <p className="text-[#718078] text-[11px] mt-0.5">
                  Uploaded resumes are processed only after explicit consent, and profile updates require user confirmation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
