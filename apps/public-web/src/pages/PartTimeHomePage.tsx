import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Clock,
  Sparkles,
  Navigation,
  ChevronRight,
  Filter,
  Flame,
  Store,
  Compass,
} from 'lucide-react';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../components/common/DevicePreviewToggle';
import { TopHeader } from '../components/navigation/TopHeader';
import { BottomNavigation } from '../components/navigation/BottomNavigation';
import { JobCard } from '../components/jobs/JobCard';
import { JobDetailsModal } from '../components/jobs/JobDetailsModal';
import { LocationModal } from '../components/navigation/LocationModal';
import { NotificationPanel } from '../components/navigation/NotificationPanel';
import { NearbyMapModal } from '../components/navigation/NearbyMapModal';
import { PART_TIME_CATEGORIES } from '../data/partTimeJobs';
import { useApp } from '../context/AppContext';
import { useRegistration } from '../context/RegistrationContext';
import { useJob } from '../context/JobContext';
import { Job } from '../types';

export const PartTimeHomePage: React.FC = () => {
  const navigate = useNavigate();
  const { setActiveModalJob, setIsNearbyMapModalOpen, showToast } = useApp();
  const { isMinor } = useRegistration();
  const { publishedPartTimeJobs } = useJob();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const jobsList: Job[] = publishedPartTimeJobs.length > 0 ? publishedPartTimeJobs : [];

  const filteredJobs = jobsList.filter((job: Job) => {
    // Under 18 safeguard: Filter out shifts ending after 10 PM
    if (isMinor && job.workingHours.includes('10:30 PM')) {
      return false;
    }
    const matchesSearch =
      searchTerm === '' ||
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.business.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' || job.category.toLowerCase().includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        {/* Top Header */}
        <TopHeader
          showLocation
          showRoleBadge
          subtitle="Part-Time Evening Shifts"
        />

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-6">
          <div className="p-4 sm:p-5 space-y-5">
            {/* Search Bar */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    navigate(`/worker/search?q=${encodeURIComponent(searchTerm)}`);
                  }
                }}
                placeholder="Search tea shops, cashier, delivery, helper..."
                className="w-full h-11 pl-10 pr-10 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] focus:ring-1 focus:ring-[#008C52] outline-none transition"
              />
              <button
                onClick={() => navigate('/worker/search/filters')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#718078] hover:text-[#008C52]"
                title="Open Advanced Filters"
              >
                <Filter className="w-4 h-4" />
              </button>
            </div>

            {/* Part-Time Evening Shift Banner */}
            <div className="rounded-2xl bg-gradient-to-r from-[#008C52] to-[#13A66A] text-white p-5 shadow-sm relative overflow-hidden flex items-center justify-between">
              <div className="relative z-10 max-w-[220px] sm:max-w-xs space-y-1.5">
                <div className="inline-flex items-center gap-1 bg-white/20 px-2 py-0.5 rounded-full text-[10px] font-bold">
                  <Flame className="w-3 h-3 text-amber-300" /> Urgent Evening Vacancies
                </div>
                <h2 className="text-base sm:text-lg font-black tracking-tight leading-snug">
                  Earn ₹350 - ₹500 Daily
                </h2>
                <p className="text-[11px] text-[#E7F6EE] leading-relaxed">
                  5:00 PM – 10:00 PM shifts in Rasipuram for college students & evening workers.
                </p>
                <button
                  onClick={() => navigate('/worker/nearby')}
                  className="mt-2 text-[11px] font-bold px-3 py-1 bg-white text-[#006B40] rounded-lg shadow-xs hover:bg-[#F1FAF5] transition flex items-center gap-1"
                >
                  <Compass className="w-3.5 h-3.5 text-[#008C52]" /> View Hyperlocal Map
                </button>
              </div>

              <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/15 backdrop-blur-xs flex items-center justify-center text-3xl shadow-inner border border-white/20">
                ☕
              </div>
            </div>

            {/* Quick Switch to Full-Time */}
            <div className="p-3 rounded-xl bg-[#F1FAF5] border border-[#13A66A]/20 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs">
                <Store className="w-4 h-4 text-[#008C52]" />
                <span className="font-semibold text-[#17231D]">Looking for stable full-time corporate jobs?</span>
              </div>
              <button
                onClick={() => navigate('/home/worker/full-time')}
                className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-0.5"
              >
                Switch <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Category Pills */}
            <div>
              <h3 className="text-xs font-bold text-[#17231D] uppercase tracking-wider mb-2.5">
                Job Categories
              </h3>
              <div className="flex items-center gap-2 overflow-x-auto touch-pan-x pb-1 scrollbar-none">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition ${
                    selectedCategory === 'All'
                      ? 'bg-[#008C52] text-white shadow-xs'
                      : 'bg-[#F7FAF8] text-[#17231D] border border-[#E1EAE5]'
                  }`}
                >
                  All ({jobsList.length})
                </button>
                {PART_TIME_CATEGORIES.map((cat) => (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition flex items-center gap-1.5 ${
                      selectedCategory === cat.name
                        ? 'bg-[#008C52] text-white shadow-xs'
                        : 'bg-[#F7FAF8] text-[#17231D] border border-[#E1EAE5]'
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Verified Part-Time Jobs List */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-black text-[#17231D] tracking-tight">
                    Verified Local Openings
                  </h3>
                  <p className="text-[11px] text-[#718078]">Direct walk-in & daily cash/UPI settlement</p>
                </div>
                <button
                  onClick={() => navigate('/worker/nearby')}
                  className="text-xs font-bold text-[#008C52] hover:text-[#006B40] flex items-center gap-0.5"
                >
                  <Navigation className="w-3 h-3" /> Map View
                </button>
              </div>

              <div className="space-y-3">
                {filteredJobs.map((job: Job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onPress={() => navigate(`/worker/jobs/${job.id}`)}
                  />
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
