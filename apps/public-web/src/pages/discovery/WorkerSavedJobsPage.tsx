import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bookmark,
  ChevronLeft,
  Briefcase,
  Search,
  Trash2,
  Send,
  Building,
  MapPin,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { JobDiscoveryCard } from '../../components/discovery/JobDiscoveryCard';
import { useJob } from '../../context/JobContext';
import { EmploymentType } from '../../types';

export const WorkerSavedJobsPage: React.FC = () => {
  const navigate = useNavigate();
  const { getSavedJobs, toggleSaveJob } = useJob();
  const [filterType, setFilterType] = useState<'ALL' | 'Part-Time' | 'Full-Time'>('ALL');

  const savedJobs = getSavedJobs();

  const filteredJobs = savedJobs.filter((job) => {
    if (filterType === 'Part-Time') return job.employmentType === 'Part-Time';
    if (filterType === 'Full-Time') return job.employmentType === 'Full-Time';
    return true;
  });

  return (
    <ResponsiveContainer>
      <div className="flex-1 flex flex-col bg-[#F7FAF8]">
        {/* Sticky Header */}
        <div className="sticky top-0 z-30 bg-white border-b border-[#E1EAE5] px-4 py-3 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="w-9 h-9 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base font-black text-[#17231D]">Saved Jobs</h1>
              <p className="text-[11px] text-[#718078]">
                {savedJobs.length} bookmarked opportunit{savedJobs.length === 1 ? 'y' : 'ies'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/worker/search')}
            className="text-xs font-bold text-[#008C52] hover:underline"
          >
            Explore More
          </button>
        </div>

        {/* Filter Pills */}
        <div className="px-4 py-2.5 bg-white border-b border-[#E1EAE5] flex gap-1.5 overflow-x-auto text-xs font-semibold">
          {[
            { id: 'ALL', label: `All (${savedJobs.length})` },
            {
              id: 'Part-Time',
              label: `Part-Time (${savedJobs.filter((j) => j.employmentType === 'Part-Time').length})`,
            },
            {
              id: 'Full-Time',
              label: `Full-Time (${savedJobs.filter((j) => j.employmentType === 'Full-Time').length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterType(tab.id as any)}
              className={`px-3 py-1.5 rounded-full transition ${
                filterType === tab.id
                  ? 'bg-[#008C52] text-white font-bold shadow-xs'
                  : 'bg-[#F7FAF8] border border-[#E1EAE5] text-[#718078]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Saved List */}
        <div className="flex-1 p-4 pb-24 space-y-3 overflow-y-auto">
          {filteredJobs.length === 0 ? (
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
            filteredJobs.map((job) => (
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
