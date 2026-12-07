import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  Bookmark,
  BookmarkCheck,
  MapPin,
  Clock,
  DollarSign,
  ChevronRight,
  HelpCircle,
  Building2,
  CheckCircle2,
  ArrowUpDown,
  FileText,
  Compass,
  Briefcase,
  Bot,
  Target,
} from 'lucide-react';
import { useAI } from '../../context/AIContext';
import { useJobs } from '../../context/JobContext';
import { JobPost } from '../../types/jobs';
import { MatchBadge } from './MatchBadge';
import { MatchExplanationModal } from './MatchExplanationModal';
import { AIDemoBadge } from './AIDemoBadge';

interface AIRecommendedJobsSectionProps {
  employmentType?: 'Part-Time' | 'Full-Time' | 'All';
  maxJobs?: number;
}

export const AIRecommendedJobsSection: React.FC<AIRecommendedJobsSectionProps> = ({
  employmentType = 'All',
  maxJobs = 5,
}) => {
  const navigate = useNavigate();
  const { allJobs, isJobSaved, toggleSaveJob } = useJobs();
  const { getJobMatch, isMatchingLoading } = useAI();

  const [sortBy, setSortBy] = useState<'MATCH' | 'LATEST' | 'SALARY'>('MATCH');
  const [selectedMatchForModal, setSelectedMatchForModal] = useState<{
    job: JobPost;
    match: any;
  } | null>(null);

  // Filter and sort jobs based on AI match score
  const recommendedJobs = useMemo(() => {
    let list = allJobs.filter((j) => j.publicationStatus === 'PUBLISHED');

    if (employmentType === 'Part-Time') {
      list = list.filter((j) => j.employmentType === 'Part-Time');
    } else if (employmentType === 'Full-Time') {
      list = list.filter((j) => j.employmentType === 'Full-Time');
    }

    // Attach match
    const listWithMatches = list.map((job) => ({
      job,
      match: getJobMatch(job.id),
    }));

    if (sortBy === 'MATCH') {
      listWithMatches.sort((a, b) => (b.match?.overallScore || 0) - (a.match?.overallScore || 0));
    } else if (sortBy === 'SALARY') {
      listWithMatches.sort((a, b) => {
        const salA = parseInt((a.job.salaryAmount || '0').replace(/\D/g, '')) || 0;
        const salB = parseInt((b.job.salaryAmount || '0').replace(/\D/g, '')) || 0;
        return salB - salA;
      });
    }

    return listWithMatches.slice(0, maxJobs);
  }, [allJobs, employmentType, getJobMatch, sortBy, maxJobs]);

  return (
    <div className="space-y-3.5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-black text-[#17231D] tracking-tight flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#008C52]" />
              AI Recommended For You
            </h3>
            <AIDemoBadge showText={false} />
          </div>
          <p className="text-[11px] text-[#718078] mt-0.5">
            Jobs selected based on your skills, interests and saved preferences
          </p>
        </div>

        {/* Sort Options */}
        <div className="flex items-center gap-1 bg-[#F7FAF8] p-1 rounded-xl border border-[#E1EAE5] self-start sm:self-auto">
          <button
            onClick={() => setSortBy('MATCH')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition ${
              sortBy === 'MATCH'
                ? 'bg-white shadow-2xs text-[#008C52]'
                : 'text-[#718078] hover:text-[#17231D]'
            }`}
          >
            Best Match
          </button>
          <button
            onClick={() => setSortBy('LATEST')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition ${
              sortBy === 'LATEST'
                ? 'bg-white shadow-2xs text-[#008C52]'
                : 'text-[#718078] hover:text-[#17231D]'
            }`}
          >
            Latest
          </button>
          <button
            onClick={() => setSortBy('SALARY')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition ${
              sortBy === 'SALARY'
                ? 'bg-white shadow-2xs text-[#008C52]'
                : 'text-[#718078] hover:text-[#17231D]'
            }`}
          >
            Salary
          </button>
        </div>
      </div>

      {/* AI Superchargers Quick Action Bar */}
      <div className="grid grid-cols-1 xs:grid-cols-3 gap-2">
        <Link
          to="/worker/career-assistant"
          className="p-2.5 rounded-xl bg-white border border-[#E1EAE5] hover:border-[#008C52]/40 transition-all flex flex-col items-center text-center group shadow-2xs min-w-0"
        >
          <Bot className="w-4 h-4 text-[#008C52] mb-1.5" aria-hidden="true" />
          <span className="text-[10px] sm:text-xs font-bold text-[#17231D] group-hover:text-[#008C52] truncate max-w-full">Career Assistant</span>
          <span className="text-[9px] sm:text-[10px] text-[#718078] truncate max-w-full">Chat with AI</span>
        </Link>

        <Link
          to="/worker/resume-analyzer"
          className="p-2.5 rounded-xl bg-white border border-[#E1EAE5] hover:border-[#008C52]/40 transition-all flex flex-col items-center text-center group shadow-2xs min-w-0"
        >
          <FileText className="w-4 h-4 text-[#008C52] mb-1.5" aria-hidden="true" />
          <span className="text-[10px] sm:text-xs font-bold text-[#17231D] group-hover:text-[#008C52] truncate max-w-full">Resume Analyzer</span>
          <span className="text-[9px] sm:text-[10px] text-[#718078] truncate max-w-full">Extract Skills</span>
        </Link>

        <Link
          to="/worker/skill-gap-analyzer"
          className="p-2.5 rounded-xl bg-white border border-[#E1EAE5] hover:border-[#008C52]/40 transition-all flex flex-col items-center text-center group shadow-2xs min-w-0"
        >
          <Target className="w-4 h-4 text-[#008C52] mb-1.5" aria-hidden="true" />
          <span className="text-[10px] sm:text-xs font-bold text-[#17231D] group-hover:text-[#008C52] truncate max-w-full">Skill Gaps</span>
          <span className="text-[9px] sm:text-[10px] text-[#718078] truncate max-w-full">Career Roadmap</span>
        </Link>
      </div>

      {/* Recommended Jobs Cards */}
      <div className="space-y-3">
        {recommendedJobs.map(({ job, match }) => {
          const isSaved = isJobSaved(job.id);
          return (
            <div
              key={job.id}
              onClick={() => navigate(`/worker/jobs/${job.id}`)}
              className="p-4 rounded-2xl bg-white border border-[#E1EAE5] hover:border-[#008C52]/50 hover:shadow-xs transition-all cursor-pointer space-y-3 group"
            >
              {/* Top Row: Business & Match Badge */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F1FAF5] text-[#008C52] border border-[#E1EAE5] flex items-center justify-center font-bold text-sm shrink-0">
                    {job.businessName ? job.businessName.charAt(0) : 'J'}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#17231D] group-hover:text-[#008C52] transition-colors line-clamp-1">
                      {job.title}
                    </h4>
                    <p className="text-xs text-[#718078] flex items-center gap-1">
                      <span>{job.businessName}</span>
                      {job.businessVerified && (
                        <CheckCircle2 className="w-3 h-3 text-[#008C52] inline shrink-0" />
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <MatchBadge match={match} jobTitle={job.title} businessName={job.businessName} />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSaveJob(job.id);
                    }}
                    className={`p-1.5 rounded-lg border transition ${
                      isSaved
                        ? 'bg-[#E7F6EE] border-[#008C52] text-[#008C52]'
                        : 'bg-white border-[#E1EAE5] text-[#718078] hover:text-[#008C52]'
                    }`}
                    title={isSaved ? 'Job Saved' : 'Save Job'}
                  >
                    {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Attributes row */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#718078]">
                <span className="font-bold text-[#008C52] bg-[#F1FAF5] px-2 py-0.5 rounded-md">
                  ₹{job.salaryAmount} / {job.paymentFrequency?.toLowerCase()}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {job.city}
                </span>
                <span>•</span>
                <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 text-[11px] font-semibold">
                  {job.employmentType}
                </span>
              </div>

              {/* Why It Matches Box */}
              {match && match.explanations && match.explanations.length > 0 && (
                <div className="p-2.5 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#008C52] flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#008C52]" /> Why this job matches:
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedMatchForModal({ job, match });
                      }}
                      className="text-[10px] font-semibold text-[#008C52] hover:underline flex items-center gap-0.5"
                    >
                      Why am I seeing this? <HelpCircle className="w-2.5 h-2.5" />
                    </button>
                  </div>
                  <ul className="text-[#17231D] text-[11px] space-y-0.5 list-disc list-inside">
                    {match.explanations.slice(0, 2).map((exp: string, idx: number) => (
                      <li key={idx} className="line-clamp-1">
                        {exp}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Matching Skills Chips */}
              {match && match.matchedSkills && match.matchedSkills.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] font-semibold text-[#718078]">Skills overlap:</span>
                  {match.matchedSkills.slice(0, 3).map((s: string, idx: number) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-[#E7F6EE] text-[#008C52] text-[10px] font-bold"
                    >
                      ✓ {s}
                    </span>
                  ))}
                  {match.matchedSkills.length > 3 && (
                    <span className="text-[10px] text-[#718078] font-medium">
                      +{match.matchedSkills.length - 3} more
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {recommendedJobs.length === 0 && (
          <div className="p-6 rounded-2xl bg-white border border-[#E1EAE5] text-center text-[#718078] text-xs">
            No active jobs match your filters. Check back soon for fresh openings.
          </div>
        )}
      </div>

      {/* Explanation Modal */}
      {selectedMatchForModal && (
        <MatchExplanationModal
          match={selectedMatchForModal.match}
          jobTitle={selectedMatchForModal.job.title}
          businessName={selectedMatchForModal.job.businessName}
          onClose={() => setSelectedMatchForModal(null)}
        />
      )}
    </div>
  );
};
