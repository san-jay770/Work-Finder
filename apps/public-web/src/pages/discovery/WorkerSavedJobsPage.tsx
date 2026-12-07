import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, ArrowRight, Search } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { JobDiscoveryCard } from '../../components/discovery/JobDiscoveryCard';
import { useJob } from '../../context/JobContext';

export const WorkerSavedJobsPage: React.FC = () => {
  const navigate = useNavigate();
  const { getSavedJobs } = useJob();

  const savedJobs = getSavedJobs();

  return (
    <ResponsiveContainer>
      <div className="flex-1 flex flex-col bg-[#F7FAF8]">
        {/* Sticky Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E1EAE5] px-4 sm:px-5 py-3 flex items-center justify-between gap-3 shadow-[0_2px_10px_rgba(20,50,35,0.04)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#E7F6EE] text-[#008C52] flex items-center justify-center shrink-0 border border-[#13A66A]/20">
              <Bookmark className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-black text-[#17231D] tracking-tight truncate">
                Saved Jobs
              </h1>
              <p className="text-[11px] sm:text-xs text-[#718078] truncate">
                {savedJobs.length} bookmarked opportunit{savedJobs.length === 1 ? 'y' : 'ies'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/worker/search')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E7F6EE] hover:bg-[#D1EFE0] text-xs font-bold text-[#006B40] transition shrink-0"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Explore More</span>
          </button>
        </header>

        {/* Saved List */}
        <div className="flex-1 p-4 sm:p-6 pb-8 overflow-y-auto">
          {savedJobs.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-3xl border border-[#E1EAE5] space-y-3 max-w-md mx-auto mt-4 shadow-subtle">
              <div className="w-12 h-12 rounded-2xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center mx-auto">
                <Bookmark className="w-6 h-6" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#17231D]">No Saved Jobs Found</h3>
              <p className="text-xs text-[#718078] max-w-xs mx-auto leading-relaxed">
                Save jobs you are interested in by tapping the bookmark icon on any job card.
              </p>
              <button
                type="button"
                onClick={() => navigate('/worker/search')}
                className="mt-2 px-4 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition"
              >
                <span>Browse Jobs</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {savedJobs.map((job) => (
                <JobDiscoveryCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>

        {/* Bottom Nav */}
        <BottomNavigation role="worker" />
      </div>
    </ResponsiveContainer>
  );
};
