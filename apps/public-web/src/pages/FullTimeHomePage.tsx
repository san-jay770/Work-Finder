import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Sparkles,
  Navigation,
  Briefcase,
  ChevronRight,
  Filter,
} from 'lucide-react';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../components/common/DevicePreviewToggle';
import { TopHeader } from '../components/navigation/TopHeader';
import { BottomNavigation } from '../components/navigation/BottomNavigation';
import { JobCard } from '../components/jobs/JobCard';
import { CompanyCard } from '../components/jobs/CompanyCard';
import { JobDetailsModal } from '../components/jobs/JobDetailsModal';
import { LocationModal } from '../components/navigation/LocationModal';
import { NotificationPanel } from '../components/navigation/NotificationPanel';
import { NearbyMapModal } from '../components/navigation/NearbyMapModal';
import { AIRecommendedJobsSection } from '../components/ai/AIRecommendedJobsSection';
import { FULL_TIME_COMPANIES } from '../data/fullTimeJobs';
import { useApp } from '../context/AppContext';
import { useJob } from '../context/JobContext';

export const FullTimeHomePage: React.FC = () => {
  const navigate = useNavigate();
  const { setActiveModalJob, showToast } = useApp();
  const { publishedFullTimeJobs, publishedPartTimeJobs } = useJob();

  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'recommended' | 'nearby' | 'part-time' | 'full-time'>('recommended');

  const allJobs = [...publishedFullTimeJobs, ...publishedPartTimeJobs];

  const filteredJobs = allJobs.filter((job) => {
    const matchesSearch =
      searchTerm === '' ||
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.business.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (job.skills && job.skills.some((s: string) => s.toLowerCase().includes(searchTerm.toLowerCase())));

    if (activeTab === 'part-time') return matchesSearch && job.jobType === 'Part-Time';
    if (activeTab === 'full-time') return matchesSearch && job.jobType === 'Full-Time';
    if (activeTab === 'nearby') return matchesSearch && (job.distance?.includes('km') || job.location.includes('Coimbatore'));
    return matchesSearch;
  });

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        {/* Top Header */}
        <TopHeader showLocation showRoleBadge subtitle="Full-Time Opportunities" />

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-6">
          <div className="p-4 sm:p-6 space-y-5">
            {/* Search Input Bar */}
            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      navigate(`/worker/search?q=${encodeURIComponent(searchTerm)}`);
                    }
                  }}
                  placeholder="Search jobs, companies, or skills..."
                  className="w-full h-11 pl-10 pr-4 text-xs sm:text-sm font-medium rounded-xl border border-[#E1EAE5] bg-white text-[#17231D] shadow-2xs focus:border-[#008C52] focus:ring-2 focus:ring-[#008C52]/15 outline-none transition"
                />
              </div>
              <button
                type="button"
                onClick={() => navigate('/worker/search/filters')}
                className="h-11 px-3.5 rounded-xl border border-[#E1EAE5] bg-white text-[#17231D] hover:border-[#008C52] hover:text-[#008C52] flex items-center gap-1.5 text-xs font-bold shadow-2xs transition shrink-0"
                title="Open Advanced Filters"
              >
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">Filters</span>
              </button>
            </div>

            {/* Green Hero Banner */}
            <div className="rounded-2xl bg-gradient-to-r from-[#008C52] to-[#006B40] text-white p-5 sm:p-6 shadow-sm relative overflow-hidden flex items-center justify-between gap-4">
              {/* Decorative shapes */}
              <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 pointer-events-none" />
              <div className="absolute right-12 top-2 w-16 h-16 rounded-full bg-[#13A66A]/20 pointer-events-none" />

              <div className="relative z-10 flex-1 min-w-0 space-y-2">
                <h2 className="text-lg sm:text-xl md:text-2xl font-black tracking-tight leading-snug">
                  Your next opportunity is here!
                </h2>
                <p className="text-xs sm:text-sm text-[#E7F6EE] leading-relaxed max-w-md">
                  Explore jobs that match your skills, experience and goals.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('recommended')}
                  className="mt-1 text-xs font-bold px-3.5 py-2 bg-white text-[#006B40] rounded-xl shadow-xs hover:bg-[#F1FAF5] transition"
                >
                  Explore Top Matches
                </button>
              </div>

              {/* Graphic icon badge */}
              <div className="relative z-10 w-14 h-14 sm:w-20 sm:h-20 rounded-2xl bg-white/15 backdrop-blur-xs flex items-center justify-center shadow-inner border border-white/20 shrink-0">
                <Briefcase className="w-7 h-7 sm:w-9 sm:h-9 text-white" aria-hidden="true" />
              </div>
            </div>

            {/* Quick Action Cards (Recommended & Nearby) */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('recommended')}
                className={`py-3 px-3 rounded-xl text-center border text-xs font-bold transition flex items-center justify-center gap-2 ${
                  activeTab === 'recommended'
                    ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                    : 'border-[#E1EAE5] bg-white text-[#718078] hover:border-[#13A66A]/40'
                }`}
              >
                <Sparkles className="w-4 h-4 text-[#008C52] shrink-0" />
                <span>Recommended</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/worker/nearby')}
                className={`py-3 px-3 rounded-xl text-center border text-xs font-bold transition flex items-center justify-center gap-2 ${
                  activeTab === 'nearby'
                    ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                    : 'border-[#E1EAE5] bg-white text-[#718078] hover:border-[#13A66A]/40'
                }`}
              >
                <Navigation className="w-4 h-4 text-[#008C52] shrink-0" />
                <span>Nearby</span>
              </button>
            </div>

            {/* AI Recommended Jobs Section */}
            <AIRecommendedJobsSection employmentType="Full-Time" maxJobs={3} />

            {/* Featured Jobs Section Header */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-black text-[#17231D] tracking-tight">
                  Featured Jobs
                </h3>
                <button
                  onClick={() => navigate('/worker/search')}
                  className="text-xs font-bold text-[#008C52] hover:text-[#006B40] flex items-center gap-0.5"
                >
                  View All <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Job Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {filteredJobs.slice(0, 4).map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onPress={() => navigate(`/worker/jobs/${job.id}`)}
                  />
                ))}
              </div>
            </div>

            {/* Top Hiring Companies Section */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-black text-[#17231D] tracking-tight">
                  Top Employers & Companies
                </h3>
                <span className="text-xs font-semibold text-[#718078]">Verified</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FULL_TIME_COMPANIES.slice(0, 2).map((comp) => (
                  <CompanyCard key={comp.id} company={comp} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modals */}
        <JobDetailsModal />
        <LocationModal />
        <NotificationPanel />
        <NearbyMapModal />

        {/* Bottom Navigation */}
        <BottomNavigation role="worker" />
      </ResponsiveContainer>
    </>
  );
};
