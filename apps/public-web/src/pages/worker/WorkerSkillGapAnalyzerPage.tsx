import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  Target,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  ArrowRight,
  BookOpen,
  ChevronRight,
  HelpCircle,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useAI } from '../../context/AIContext';
import { useRegistration } from '../../context/RegistrationContext';
import { useJobs } from '../../context/JobContext';
import { AIDemoBadge } from '../../components/ai/AIDemoBadge';

export const WorkerSkillGapAnalyzerPage: React.FC = () => {
  const navigate = useNavigate();
  const { analyzeSkillGap, skillGapResult, isSkillGapLoading } = useAI();
  const { savedProfile, updateFullTimeProfessionalDetails } = useRegistration();
  const { allJobs } = useJobs();

  const commonRoles = [
    'React Developer',
    'Python Developer',
    'Retail Sales Associate',
    'Tea Shop / Cafe Helper',
    'Accounts Assistant',
    'Delivery Partner',
    'Data Analyst',
  ];

  const defaultRole =
    savedProfile?.fullTimeProfessionalDetails?.preferredRole ||
    savedProfile?.partTimePreferences?.preferredRole ||
    'React Developer';

  const [selectedRole, setSelectedRole] = useState(defaultRole);
  const [goalSavedToast, setGoalSavedToast] = useState<string | null>(null);

  useEffect(() => {
    analyzeSkillGap(selectedRole);
  }, [selectedRole]);

  const handleSaveGoal = (skill: string) => {
    setGoalSavedToast(`Goal set: Focus on mastering ${skill}!`);
    setTimeout(() => setGoalSavedToast(null), 3000);
  };

  const handleAddSkillToProfile = (skill: string) => {
    const existingSkills = savedProfile?.fullTimeProfessionalDetails?.skills || [];
    if (!existingSkills.includes(skill)) {
      updateFullTimeProfessionalDetails({
        skills: [...existingSkills, skill],
      });
      setGoalSavedToast(`Added "${skill}" to your verified JobNest skills!`);
      // Re-run
      analyzeSkillGap(selectedRole);
      setTimeout(() => setGoalSavedToast(null), 3000);
    }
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
                <Target className="w-3.5 h-3.5 text-[#008C52]" />
                Skill Gap Intelligence
              </span>
              <AIDemoBadge />
            </div>
            <h1 className="text-xl font-bold text-[#17231D] tracking-tight">Discover Your Skill Gaps</h1>
            <p className="text-xs text-[#718078] leading-relaxed">
              Compare your current profile against market demands in Tamil Nadu to discover learning priorities.
            </p>
          </div>

          {/* Toast Notification */}
          {goalSavedToast && (
            <div className="p-3.5 rounded-2xl bg-[#E7F6EE] border border-[#008C52] text-[#008C52] text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{goalSavedToast}</span>
            </div>
          )}

          {/* Role Selector Card */}
          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] space-y-2.5 shadow-xs">
            <label className="text-xs font-bold text-[#17231D] block">Choose Target Job Role</label>
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {commonRoles.map((role) => (
                <button
                  key={role}
                  onClick={() => setSelectedRole(role)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                    selectedRole === role
                      ? 'bg-[#008C52] text-white shadow-xs'
                      : 'bg-[#F7FAF8] text-[#17231D] border border-[#E1EAE5] hover:bg-gray-100'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          {/* Results View */}
          {isSkillGapLoading ? (
            <div className="p-12 text-center text-xs text-[#718078] bg-white rounded-2xl border border-[#E1EAE5]">
              <Sparkles className="w-6 h-6 text-[#008C52] animate-spin mx-auto mb-2" />
              <span>Benchmarking role competencies against active JobNest postings...</span>
            </div>
          ) : skillGapResult ? (
            <div className="space-y-5 animate-in fade-in">
              {/* Overlap Summary Card */}
              <div className="p-5 rounded-2xl bg-[#F1FAF5] border border-[#008C52]/20 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-[#718078] uppercase">Target Alignment</span>
                  <div className="text-2xl font-black text-[#008C52] mt-0.5">
                    {skillGapResult.matchedSkills.length} /{' '}
                    {skillGapResult.matchedSkills.length + skillGapResult.missingOrUnlistedSkills.length} Skills Matched
                  </div>
                  <p className="text-xs text-[#17231D] mt-1">
                    Target Role: <span className="font-bold">{skillGapResult.targetJobRole}</span>
                  </p>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-white text-[#008C52] flex items-center justify-center border border-[#E1EAE5] shadow-xs shrink-0">
                  <Target className="w-7 h-7 text-[#008C52]" aria-hidden="true" />
                </div>
              </div>

              {/* Existing Matching Skills */}
              <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-[#008C52] uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Existing Matching Skills ({skillGapResult.matchedSkills.length})
                  </h3>
                  <span className="text-[11px] text-[#718078]">Present in your profile</span>
                </div>

                {skillGapResult.matchedSkills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {skillGapResult.matchedSkills.map((sk) => (
                      <span
                        key={sk}
                        className="px-3 py-1.5 rounded-xl bg-[#E7F6EE] text-[#008C52] text-xs font-bold border border-[#008C52]/20 shadow-2xs"
                      >
                        ✓ {sk}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#718078]">No direct skill matches found in your profile yet.</p>
                )}
              </div>

              {/* Missing or Unlisted Skills */}
              <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                    Not Listed In Your Profile ({skillGapResult.missingOrUnlistedSkills.length})
                  </h3>
                  <span className="text-[11px] text-[#718078]">High demand for {selectedRole}</span>
                </div>

                <div className="space-y-2">
                  {skillGapResult.missingOrUnlistedSkills.map((sk) => (
                    <div
                      key={sk}
                      className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-center justify-between"
                    >
                      <div>
                        <span className="font-bold text-xs text-[#17231D] block">{sk}</span>
                        <span className="text-[10px] text-[#718078]">
                          Frequently required by employers in Tamil Nadu
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleAddSkillToProfile(sk)}
                          className="px-2.5 py-1 bg-[#E7F6EE] hover:bg-[#d5eedf] text-[#008C52] text-[11px] font-bold rounded-lg transition"
                          title="I already have this skill"
                        >
                          I Have This
                        </button>
                        <button
                          onClick={() => handleSaveGoal(sk)}
                          className="px-2.5 py-1 bg-white border border-[#E1EAE5] hover:bg-gray-100 text-[#17231D] text-[11px] font-bold rounded-lg transition"
                        >
                          Set Goal
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggested Learning Priorities */}
              <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] space-y-3 shadow-xs">
                <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#008C52]" />
                  Suggested Practical Learning Priorities
                </h3>
                <div className="space-y-2 text-xs text-[#17231D]">
                  {skillGapResult.suggestedLearningPriorities.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#F1FAF5] border border-[#008C52]/20 flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#008C52] text-white flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Supporting Actual Published JobNest Jobs */}
              {skillGapResult.supportingJobs.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-[#17231D] uppercase tracking-wider">
                      Active Jobs Hiring for These Skills
                    </h3>
                    <Link
                      to="/worker/search"
                      className="text-[11px] font-bold text-[#008C52] hover:underline flex items-center gap-0.5"
                    >
                      View All <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="space-y-2.5">
                    {skillGapResult.supportingJobs.map((j) => (
                      <Link
                        key={j.jobId}
                        to={`/worker/jobs/${j.jobId}`}
                        className="p-3.5 rounded-2xl bg-white border border-[#E1EAE5] hover:border-[#008C52]/50 hover:shadow-xs transition block space-y-1.5 group"
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-xs text-[#17231D] group-hover:text-[#008C52] transition">
                            {j.title}
                          </h4>
                          <span className="text-[10px] text-[#008C52] font-bold bg-[#E7F6EE] px-2 py-0.5 rounded-md">
                            Live Listing
                          </span>
                        </div>
                        <p className="text-[11px] text-[#718078]">{j.businessName}</p>
                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {j.requiredSkills.slice(0, 3).map((s, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 text-[10px]">
                              {s}
                            </span>
                          ))}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <BottomNavigation role="worker" />
    </ResponsiveContainer>
  );
};
