import React, { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  X,
  MapPin,
  Clock,
  Briefcase,
  TrendingUp,
  ArrowUpDown,
  Navigation,
  Zap,
  Building2,
  Sprout,
  Laptop,
  Moon,
  Coffee,
  ShoppingCart,
  Code2,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { JobDiscoveryCard } from '../../components/discovery/JobDiscoveryCard';
import { LocationPickerModal } from '../../components/discovery/LocationPickerModal';
import { useDiscovery } from '../../context/DiscoveryContext';
import { useJob } from '../../context/JobContext';
import { filterAndRankJobs } from '../../services/jobDiscoveryService';
import { EmploymentType } from '../../types';

const SUGGESTED_CATEGORIES = [
  { label: 'Part-Time Jobs', icon: Zap, type: 'Part-Time' },
  { label: 'Full-Time Jobs', icon: Building2, type: 'Full-Time' },
  { label: 'Nearby Jobs', icon: MapPin, nearby: true },
  { label: 'Fresher Jobs', icon: Sprout, query: 'Fresher' },
  { label: 'Remote Jobs', icon: Laptop, mode: 'Remote' },
  { label: 'Evening Jobs', icon: Moon, query: 'Evening' },
  { label: 'Tea Stall & Cafe', icon: Coffee, category: 'Tea Stall' },
  { label: 'Supermarket', icon: ShoppingCart, category: 'Supermarket' },
  { label: 'IT & Software', icon: Code2, category: 'IT and Software' },
];

export const WorkerJobSearchPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { allJobs } = useJob();
  const {
    filters,
    updateFilters,
    resetFilters,
    activeFilterCount,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
    currentLocation,
  } = useDiscovery();

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [searchInputValue, setSearchInputValue] = useState(filters.query || searchParams.get('q') || '');

  // Handle Search Input submit / blur
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchInputValue.trim();
    updateFilters({ query: q });
    if (q) addRecentSearch(q);
  };

  const handleClearSearch = () => {
    setSearchInputValue('');
    updateFilters({ query: '' });
  };

  const handleQuickPick = (item: typeof SUGGESTED_CATEGORIES[0]) => {
    if (item.nearby) {
      navigate('/worker/nearby');
      return;
    }
    if (item.type) {
      updateFilters({ employmentTypes: [item.type as EmploymentType] });
    }
    if (item.query) {
      setSearchInputValue(item.query);
      updateFilters({ query: item.query });
      addRecentSearch(item.query);
    }
    if (item.category) {
      updateFilters({ categories: [item.category] });
    }
    if (item.mode) {
      updateFilters({ workModes: [item.mode as any] });
    }
  };

  // Run unified search and filtering
  const searchResults = useMemo(() => {
    return filterAndRankJobs(allJobs, {
      ...filters,
      latitude: currentLocation.latitude,
      longitude: currentLocation.longitude,
    });
  }, [allJobs, filters, currentLocation]);

  return (
    <ResponsiveContainer>
      <div className="flex-1 flex flex-col bg-[#F7FAF8]">
        {/* Sticky Search Header */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E1EAE5] px-4 sm:px-5 pt-3 pb-2.5 shadow-[0_2px_10px_rgba(20,50,35,0.04)] space-y-2.5">
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#E7F6EE] text-[#008C52] flex items-center justify-center shrink-0 border border-[#13A66A]/20">
                <Briefcase className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-black text-[#17231D] tracking-tight truncate">
                  Find Your Next Job
                </h1>
                <p className="text-[11px] sm:text-xs text-[#718078] truncate">
                  Search verified local & corporate vacancies
                </p>
              </div>
            </div>

            {/* Location selector pill */}
            <button
              type="button"
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#E7F6EE] border border-[#13A66A]/20 text-xs font-bold text-[#006B40] hover:bg-[#D1EFE0] transition shrink-0"
            >
              {currentLocation.isGps ? (
                <Navigation className="w-3.5 h-3.5 fill-[#008C52]" />
              ) : (
                <MapPin className="w-3.5 h-3.5 text-[#008C52]" />
              )}
              <span className="truncate max-w-[110px] sm:max-w-[150px]">
                {currentLocation.name.split(',')[0]}
              </span>
            </button>
          </div>

          {/* Search Input Box with Filter and Clear Button */}
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchInputValue}
                onChange={(e) => setSearchInputValue(e.target.value)}
                onBlur={() => {
                  if (searchInputValue !== filters.query) {
                    updateFilters({ query: searchInputValue.trim() });
                    if (searchInputValue.trim()) addRecentSearch(searchInputValue.trim());
                  }
                }}
                placeholder="Search jobs, roles, companies or skills..."
                className="w-full h-11 pl-9 pr-8 bg-[#F7FAF8] rounded-xl border border-[#E1EAE5] text-xs font-semibold text-[#17231D] focus:outline-none focus:border-[#008C52] focus:bg-white transition"
              />
              {searchInputValue && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#718078] hover:text-[#17231D] p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Advanced Filters Button */}
            <button
              type="button"
              onClick={() => navigate('/worker/search/filters')}
              className={`h-11 px-3.5 rounded-xl border flex items-center gap-1.5 text-xs font-bold transition shrink-0 relative ${
                activeFilterCount > 0
                  ? 'bg-[#008C52] border-[#008C52] text-white shadow-xs'
                  : 'bg-white border-[#E1EAE5] text-[#17231D] hover:border-[#008C52]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-white text-[#008C52] text-[10px] font-black flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </form>

          {/* Suggested Quick Filter Pills */}
          <div
            data-no-swipe="true"
            className="flex gap-1.5 overflow-x-auto no-scrollbar touch-pan-x pb-0.5"
          >
            {SUGGESTED_CATEGORIES.map((item) => {
              const IconComp = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleQuickPick(item)}
                  className="px-2.5 py-1 rounded-lg bg-[#F7FAF8] hover:bg-[#E7F6EE] border border-[#E1EAE5] hover:border-[#13A66A]/30 text-[11px] font-semibold text-[#17231D] whitespace-nowrap transition inline-flex items-center gap-1.5"
                >
                  <IconComp className="w-3.5 h-3.5 text-[#008C52] shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search Results Summary & Sort Row */}
        <div className="p-4 pb-2 flex items-center justify-between text-xs">
          <div>
            <span className="font-bold text-[#17231D]">
              {searchResults.length} job{searchResults.length === 1 ? '' : 's'} found
            </span>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-2 text-[11px] font-semibold text-red-600 hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-1">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#718078]" />
            <select
              value={filters.sortBy || 'relevance'}
              onChange={(e) => updateFilters({ sortBy: e.target.value as any })}
              className="bg-transparent text-xs font-bold text-[#008C52] focus:outline-none cursor-pointer"
            >
              <option value="relevance">Relevance</option>
              <option value="latest">Latest</option>
              <option value="nearest">Nearest First</option>
              <option value="salary_high_low">Salary: High to Low</option>
              <option value="salary_low_high">Salary: Low to High</option>
            </select>
          </div>
        </div>

        {/* Recent Searches (shown when no text in query or first opening) */}
        {!searchInputValue && recentSearches.length > 0 && (
          <div className="px-4 py-2">
            <div className="flex items-center justify-between text-[11px] text-[#718078] mb-1.5">
              <span className="font-bold uppercase tracking-wider">Recent Searches</span>
              <button
                type="button"
                onClick={clearRecentSearches}
                className="hover:text-red-600 transition"
              >
                Clear all
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {recentSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setSearchInputValue(term);
                    updateFilters({ query: term });
                  }}
                  className="px-2.5 py-1 rounded-full bg-white border border-[#E1EAE5] text-xs font-medium text-[#17231D] hover:border-[#008C52] transition flex items-center gap-1"
                >
                  <Clock className="w-3 h-3 text-[#718078]" />
                  <span>{term}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results List */}
        <div className="flex-1 p-4 sm:p-6 pb-8 overflow-y-auto">
          {searchResults.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-3xl border border-[#E1EAE5] space-y-3 max-w-md mx-auto">
              <div className="w-12 h-12 rounded-2xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center mx-auto">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-[#17231D]">No Jobs Found</h3>
              <p className="text-xs text-[#718078] max-w-xs mx-auto">
                No vacancies matched your search criteria. Try removing filters or searching for a broader term.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchInputValue('');
                  resetFilters();
                }}
                className="mt-2 px-4 py-2 bg-[#008C52] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {searchResults.map(({ job, distanceKm }) => (
                <JobDiscoveryCard
                  key={job.id}
                  job={job}
                  distanceKm={distanceKm}
                />
              ))}
            </div>
          )}
        </div>

        {/* Bottom Navigation */}
        <BottomNavigation role="worker" />

        {/* Location Picker Modal */}
        <LocationPickerModal
          isOpen={isLocationModalOpen}
          onClose={() => setIsLocationModalOpen(false)}
        />
      </div>
    </ResponsiveContainer>
  );
};
