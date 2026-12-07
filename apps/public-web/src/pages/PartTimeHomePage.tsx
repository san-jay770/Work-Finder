import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Navigation,
  Filter,
  Flame,
  Compass,
  Briefcase,
  Coffee,
  ShoppingCart,
  UtensilsCrossed,
  ShoppingBag,
  Bike,
  Package,
  Car,
  BookOpen,
  Clock,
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

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'cat-tea': Coffee,
  'cat-supermarket': ShoppingCart,
  'cat-restaurant': UtensilsCrossed,
  'cat-retail': ShoppingBag,
  'cat-delivery': Bike,
  'cat-warehouse': Package,
  'cat-driver': Car,
  'cat-tuition': BookOpen,
};

export const PartTimeHomePage: React.FC = () => {
  const navigate = useNavigate();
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
      selectedCategory === 'All' ||
      job.category.toLowerCase().includes(selectedCategory.toLowerCase());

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
          <div className="p-4 sm:p-6 space-y-5">
            {/* Search Bar & Filter Trigger */}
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
                  placeholder="Search tea shops, cashier, delivery, helper..."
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

            {/* Part-Time Evening Shift Banner */}
            <div className="rounded-2xl bg-gradient-to-r from-[#008C52] to-[#13A66A] text-white p-5 sm:p-6 shadow-sm relative overflow-hidden flex items-center justify-between gap-4">
              <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-white/10 pointer-events-none" />
              <div className="relative z-10 flex-1 min-w-0 space-y-2">
                <div className="inline-flex items-center gap-1 bg-white/20 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold">
                  <Flame className="w-3 h-3 text-amber-300 shrink-0" />
                  <span>Urgent Evening Vacancies</span>
                </div>
                <h2 className="text-lg sm:text-xl md:text-2xl font-black tracking-tight leading-snug">
                  Earn ₹350 - ₹500 Daily
                </h2>
                <p className="text-xs sm:text-sm text-[#E7F6EE] leading-relaxed max-w-md">
                  5:00 PM – 10:00 PM shifts in Rasipuram for college students & evening workers.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/worker/nearby')}
                  className="mt-1 text-xs font-bold px-3.5 py-2 bg-white text-[#006B40] rounded-xl shadow-xs hover:bg-[#F1FAF5] transition inline-flex items-center gap-1.5"
                >
                  <Compass className="w-3.5 h-3.5 text-[#008C52]" />
                  <span>View Hyperlocal Map</span>
                </button>
              </div>

              <div className="relative z-10 w-14 h-14 sm:w-20 sm:h-20 rounded-2xl bg-white/15 backdrop-blur-xs flex items-center justify-center shadow-inner border border-white/20 shrink-0">
                <Clock className="w-7 h-7 sm:w-9 sm:h-9 text-white" aria-hidden="true" />
              </div>
            </div>

            {/* Category Pills */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-xs font-bold text-[#17231D] uppercase tracking-wider">
                  Job Categories
                </h3>
                <span className="text-[11px] text-[#718078] font-medium">
                  {PART_TIME_CATEGORIES.length + 1} categories
                </span>
              </div>
              <div
                data-no-swipe="true"
                className="flex items-center gap-2 overflow-x-auto touch-pan-x pb-1 scrollbar-none"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition ${
                    selectedCategory === 'All'
                      ? 'bg-[#008C52] text-white shadow-xs'
                      : 'bg-white text-[#17231D] border border-[#E1EAE5] hover:border-[#008C52]/40'
                  }`}
                >
                  All ({jobsList.length})
                </button>
                {PART_TIME_CATEGORIES.map((cat) => {
                  const IconComponent = CATEGORY_ICONS[cat.id] || Briefcase;
                  const isActive = selectedCategory === cat.name;
                  return (
                    <button
                      type="button"
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.name)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition flex items-center gap-1.5 ${
                        isActive
                          ? 'bg-[#008C52] text-white shadow-xs'
                          : 'bg-white text-[#17231D] border border-[#E1EAE5] hover:border-[#008C52]/40'
                      }`}
                    >
                      <IconComponent
                        className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-[#008C52]'}`}
                        aria-hidden="true"
                      />
                      <span>{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Verified Part-Time Jobs List */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-black text-[#17231D] tracking-tight">
                    Verified Local Openings
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#718078]">
                    Direct walk-in & daily cash/UPI settlement
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/worker/nearby')}
                  className="text-xs font-bold text-[#008C52] bg-[#E7F6EE] hover:bg-[#D1EFE0] px-3 py-1.5 rounded-xl flex items-center gap-1 shrink-0 transition"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Map View</span>
                </button>
              </div>

              {filteredJobs.length === 0 ? (
                <div className="p-8 text-center bg-white rounded-2xl border border-[#E1EAE5] space-y-2.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center mx-auto">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-[#17231D]">No Matching Part-Time Jobs</h4>
                  <p className="text-xs text-[#718078]">
                    Try clearing your search or choosing another category.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('All');
                    }}
                    className="px-4 py-2 rounded-xl bg-[#008C52] text-white text-xs font-bold"
                  >
                    Show All Openings
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {filteredJobs.map((job: Job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      onPress={() => navigate(`/worker/jobs/${job.id}`)}
                    />
                  ))}
                </div>
              )}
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
