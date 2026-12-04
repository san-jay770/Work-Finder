import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, ArrowRight } from 'lucide-react';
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
        <div className="sticky top-0 z-30 bg-white border-b border-[#E1EAE5] px-4 py-3 flex items-center justify-between shadow-xs">
          <div>
            <h1 className="text-base font-black text-[#17231D]">Saved Jobs</h1>
            <p className="text-[11px] text-[#718078]">
              {savedJobs.length} bookmarked opportunit{savedJobs.length === 1 ? 'y' : 'ies'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/worker/search')}
            className="text-xs font-bold text-[#008C52] hover:underline"
          >
            Explore More
          </button>
        </div>

        {/* Saved List */}
        <div className="flex-1 p-4 pb-6 space-y-3 overflow-y-auto">
          {savedJobs.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-3xl border border-[#E1EAE5] space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center mx-auto">
                <Bookmark className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-[#17231D]">No Saved Jobs Found</h3>
              <p className="text-xs text-[#718078] max-w-xs mx-auto">
                Save jobs you are interested in by tapping the bookmark icon on any job card.
              </p>
              <button
                type="button"
                onClick={() => navigate('/worker/search')}
                className="mt-2 px-4 py-2 bg-[#008C52] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
              >
                <span>Browse Jobs</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            savedJobs.map((job) => (
              <JobDiscoveryCard key={job.id} job={job} />
            ))
          )}
        </div>

        {/* Bottom Nav */}
        <BottomNavigation role="worker" />
      </div>
    </ResponsiveContainer>
  );
};
