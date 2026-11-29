import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  Users,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  MapPin,
  Briefcase,
  GraduationCap,
  MessageSquare,
  Calendar,
  Eye,
  ChevronRight,
  HelpCircle,
  Building2,
  X,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { TopHeader } from '../../components/navigation/TopHeader';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { useJobs } from '../../context/JobContext';
import { useAI } from '../../context/AIContext';
import { CandidateMatch } from '../../types/ai';
import { JobApplication } from '../../types/jobs';
import { AIDemoBadge } from '../../components/ai/AIDemoBadge';

export const OwnerCandidateMatchingPage: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { allJobs, applications, updateApplicationStatus } = useJobs();
  const { getCandidateMatchesForJob } = useAI();

  const job = allJobs.find((j) => j.id === jobId) || allJobs[0];
  const jobApplications = applications.filter((app) => !jobId || app.jobId === jobId);

  const [matches, setMatches] = useState<CandidateMatch[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'MATCH' | 'EXPERIENCE' | 'LATEST'>('MATCH');

  const [inspectingCandidate, setInspectingCandidate] = useState<CandidateMatch | null>(null);
  const [statusChangeToast, setStatusChangeToast] = useState<string | null>(null);

  useEffect(() => {
    if (job) {
      setIsLoading(true);
      getCandidateMatchesForJob(job, jobApplications)
        .then((res) => {
          setMatches(res);
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [job?.id, jobApplications.length]);

  const filteredMatches = useMemo(() => {
    return matches
      .filter((m) => {
        const matchesSearch =
          m.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.matchedSkills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
          m.candidateEducation.toLowerCase().includes(searchQuery.toLowerCase());

        const app = applications.find((a) => a.id === m.applicationId);
        const matchesStatus = selectedStatus === 'ALL' || app?.status === selectedStatus;

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'MATCH') return b.overallScore - a.overallScore;
        return 0;
      });
  }, [matches, searchQuery, selectedStatus, sortBy, applications]);

  const handleShortlist = (appId: string, name: string) => {
    updateApplicationStatus(appId, 'SHORTLISTED', 'Shortlisted after review of AI candidate match profile.');
    setStatusChangeToast(`Candidate ${name} shortlisted.`);
    setTimeout(() => setStatusChangeToast(null), 3000);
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
                Smart Candidate Matching
              </span>
              <AIDemoBadge />
            </div>
            <h1 className="text-xl font-bold text-[#17231D] tracking-tight">
              Candidate Matches for {job ? job.title : 'Job Vacancy'}
            </h1>
            <p className="text-xs text-[#718078] leading-relaxed">
              Transparent skill compatibility scores for applicants who consented to apply for this vacancy.
            </p>
          </div>

          {/* Toast */}
          {statusChangeToast && (
            <div className="p-3.5 rounded-2xl bg-[#E7F6EE] border border-[#008C52] text-[#008C52] text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{statusChangeToast}</span>
            </div>
          )}

          {/* Search & Sort Controls */}
          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search candidates by name, skill, education..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D] focus:border-[#008C52] outline-none"
              />
            </div>

            <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1 text-xs">
              <div className="flex items-center gap-1">
                {['ALL', 'APPLIED', 'SHORTLISTED', 'INTERVIEW', 'SELECTED'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setSelectedStatus(st)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
                      selectedStatus === st
                        ? 'bg-[#17231D] text-white shadow-2xs'
                        : 'bg-[#F7FAF8] text-[#718078] hover:bg-gray-100'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <span className="text-[11px] text-[#718078] font-semibold">Sort:</span>
                <button
                  onClick={() => setSortBy('MATCH')}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                    sortBy === 'MATCH' ? 'text-[#008C52] bg-[#E7F6EE]' : 'text-[#718078]'
                  }`}
                >
                  Best Match
                </button>
              </div>
            </div>
          </div>

          {/* Candidates List */}
          {isLoading ? (
            <div className="p-12 text-center text-xs text-[#718078] bg-white rounded-2xl border border-[#E1EAE5]">
              <Sparkles className="w-6 h-6 text-[#008C52] animate-spin mx-auto mb-2" />
              <span>Calculating transparent candidate compatibility index...</span>
            </div>
          ) : (
            <div className="space-y-3.5">
              {filteredMatches.map((cand) => {
                const app = applications.find((a) => a.id === cand.applicationId);
                return (
                  <div
                    key={cand.id}
                    className="p-4 rounded-2xl bg-white border border-[#E1EAE5] hover:border-[#008C52]/50 hover:shadow-xs transition space-y-3"
                  >
                    {/* Top Row */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#E7F6EE] text-[#008C52] font-bold flex items-center justify-center text-sm border border-[#008C52]/20">
                          {cand.candidateName.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-[#17231D]">{cand.candidateName}</h4>
                          <p className="text-[11px] text-[#718078]">
                            {cand.candidateEducation} • {cand.candidateExperience}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                            cand.overallScore >= 80
                              ? 'bg-[#E7F6EE] text-[#008C52]'
                              : 'bg-amber-50 text-amber-800'
                          }`}
                        >
                          {cand.overallScore}% Match
                        </span>
                      </div>
                    </div>

                    {/* Skills Breakdown */}
                    <div className="space-y-1.5 text-xs">
                      <div className="flex flex-wrap gap-1.5">
                        {cand.matchedSkills.map((s, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md bg-[#E7F6EE] text-[#008C52] text-[10px] font-bold"
                          >
                            ✓ {s}
                          </span>
                        ))}
                        {cand.missingSkills.map((s, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-500 text-[10px]"
                          >
                            Missing: {s}
                          </span>
                        ))}
                      </div>

                      {/* Explanation bullets */}
                      <ul className="text-[#718078] text-[11px] space-y-0.5 list-disc list-inside pt-1">
                        {cand.matchExplanation.slice(0, 2).map((exp, idx) => (
                          <li key={idx}>{exp}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Owner Action Buttons */}
                    <div className="pt-2 border-t border-[#E1EAE5] flex items-center justify-between gap-2">
                      <button
                        onClick={() => setInspectingCandidate(cand)}
                        className="px-3 py-1.5 bg-[#F7FAF8] hover:bg-[#E1EAE5] text-[#17231D] text-xs font-semibold rounded-lg transition flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Why this match?</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        {app?.status === 'APPLIED' && (
                          <button
                            onClick={() => handleShortlist(cand.applicationId, cand.candidateName)}
                            className="px-3 py-1.5 bg-[#E7F6EE] hover:bg-[#d5eedf] text-[#008C52] text-xs font-bold rounded-lg transition"
                          >
                            Shortlist
                          </button>
                        )}
                        <button
                          onClick={() => navigate(`/owner/applicants/${cand.applicationId}`)}
                          className="px-3 py-1.5 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold rounded-lg transition shadow-xs"
                        >
                          Review Dossier
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredMatches.length === 0 && (
                <div className="p-8 text-center text-xs text-[#718078] bg-white rounded-2xl border border-[#E1EAE5]">
                  No applicants currently match the selected filter.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Candidate Match Detail Modal */}
      {inspectingCandidate && (
        <div
          className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setInspectingCandidate(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden p-6 space-y-4 border border-[#E1EAE5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E1EAE5] pb-3">
              <div>
                <span className="text-[10px] font-bold text-[#008C52] uppercase tracking-wider">
                  Explainable Candidate Match
                </span>
                <h3 className="font-bold text-base text-[#17231D] mt-0.5">{inspectingCandidate.candidateName}</h3>
              </div>
              <button
                onClick={() => setInspectingCandidate(null)}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-4 rounded-xl bg-[#F1FAF5] border border-[#008C52]/20 flex items-center justify-between">
                <div>
                  <span className="text-[#718078] text-[11px] block">Calculated Compatibility</span>
                  <span className="text-2xl font-bold text-[#008C52] mt-0.5">
                    {inspectingCandidate.overallScore}%
                  </span>
                </div>
                <div className="text-right text-[11px] text-[#718078]">
                  <span>Skills: {inspectingCandidate.scoreBreakdown.skillScore}%</span>
                  <br />
                  <span>Experience: {inspectingCandidate.scoreBreakdown.experienceScore}%</span>
                </div>
              </div>

              <div>
                <span className="font-bold text-[#17231D] block mb-1">Match Factor Analysis</span>
                <ul className="space-y-1.5 text-[#17231D] bg-[#F7FAF8] p-3 rounded-xl border border-[#E1EAE5]">
                  {inspectingCandidate.matchExplanation.map((exp, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#008C52] shrink-0 mt-0.5" />
                      <span>{exp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {inspectingCandidate.missingRequirements.length > 0 && (
                <div>
                  <span className="font-bold text-[#718078] block mb-1">Unmet or Unlisted Criteria</span>
                  <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-amber-900 space-y-1">
                    {inspectingCandidate.missingRequirements.map((m, idx) => (
                      <div key={idx}>• {m}</div>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-3 rounded-xl bg-gray-50 text-[11px] text-gray-600 leading-relaxed border border-gray-200">
                <span className="font-bold text-[#17231D]">Policy Notice:</span> AI match score is advisory. All final
                interview and selection decisions remain the sole discretion of the business owner.
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={() => setInspectingCandidate(null)}
                className="flex-1 py-2.5 bg-[#17231D] hover:bg-black text-white text-xs font-bold rounded-xl transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNavigation role="owner" />
    </ResponsiveContainer>
  );
};
