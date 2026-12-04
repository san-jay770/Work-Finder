import React, { createContext, useContext, useState, useEffect } from 'react';
import { JobFilterCriteria, EmploymentType, PaymentFrequency } from '../types';

interface LocationInfo {
  name: string;
  latitude?: number;
  longitude?: number;
  isGps: boolean;
  error?: string;
}

interface DiscoveryContextType {
  filters: JobFilterCriteria;
  setFilters: React.Dispatch<React.SetStateAction<JobFilterCriteria>>;
  updateFilters: (partial: Partial<JobFilterCriteria>) => void;
  resetFilters: () => void;
  activeFilterCount: number;

  // Search History & Suggestions
  recentSearches: string[];
  addRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;

  // Location / GPS
  currentLocation: LocationInfo;
  setCurrentLocation: (loc: LocationInfo) => void;
  requestGpsLocation: () => Promise<{ success: boolean; lat?: number; lng?: number; error?: string }>;
  radiusKm: number;
  setRadiusKm: (radius: number) => void;
}

const DEFAULT_FILTERS: JobFilterCriteria = {
  query: '',
  employmentTypes: [],
  categories: [],
  salaryFrequency: undefined,
  salaryMin: undefined,
  salaryMax: undefined,
  experienceLevels: [],
  educationLevels: [],
  schedules: [],
  workModes: [],
  verifiedOnly: false,
  sortBy: 'relevance',
  radiusKm: 5,
};

const RECENT_SEARCHES_KEY = 'jobnest_recent_searches';
const FILTERS_STORAGE_KEY = 'jobnest_active_filters';

const DiscoveryContext = createContext<DiscoveryContextType | undefined>(undefined);

export const DiscoveryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [filters, setFilters] = useState<JobFilterCriteria>(() => {
    try {
      const saved = localStorage.getItem(FILTERS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return DEFAULT_FILTERS;
  });

  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_SEARCHES_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return ['Tea Stall', 'Cashier', 'React Developer', 'Part-Time Evening', 'Rasipuram'];
  });

  const [currentLocation, setCurrentLocation] = useState<LocationInfo>({
    name: 'Rasipuram, Tamil Nadu',
    latitude: 11.4588,
    longitude: 78.1751,
    isGps: false,
  });

  const [radiusKm, setRadiusKmState] = useState<number>(5);

  useEffect(() => {
    try {
      localStorage.setItem(FILTERS_STORAGE_KEY, JSON.stringify(filters));
    } catch {}
  }, [filters]);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(recentSearches));
    } catch {}
  }, [recentSearches]);

  const updateFilters = (partial: Partial<JobFilterCriteria>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const addRecentSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => s.toLowerCase() !== trimmed.toLowerCase());
      return [trimmed, ...filtered].slice(0, 8);
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  const setRadiusKm = (r: number) => {
    setRadiusKmState(r);
    updateFilters({ radiusKm: r });
  };

  // Browser GPS detection
  const requestGpsLocation = (): Promise<{ success: boolean; lat?: number; lng?: number; error?: string }> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        const err = 'Geolocation is not supported by your browser.';
        setCurrentLocation((prev) => ({ ...prev, error: err }));
        resolve({ success: false, error: err });
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          const loc: LocationInfo = {
            name: 'Current GPS Location',
            latitude: lat,
            longitude: lng,
            isGps: true,
          };
          setCurrentLocation(loc);
          updateFilters({ latitude: lat, longitude: lng });
          resolve({ success: true, lat, lng });
        },
        (error) => {
          let errorMsg = 'GPS location permission denied.';
          if (error.code === error.POSITION_UNAVAILABLE) {
            errorMsg = 'GPS location is unavailable.';
          } else if (error.code === error.TIMEOUT) {
            errorMsg = 'GPS request timed out.';
          }
          setCurrentLocation((prev) => ({
            ...prev,
            isGps: false,
            error: errorMsg,
          }));
          resolve({ success: false, error: errorMsg });
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
      );
    });
  };

  // Calculate active filter count
  const activeFilterCount =
    (filters.employmentTypes?.length || 0) +
    (filters.categories?.length || 0) +
    (filters.salaryFrequency ? 1 : 0) +
    (filters.salaryMin || filters.salaryMax ? 1 : 0) +
    (filters.experienceLevels?.length || 0) +
    (filters.educationLevels?.length || 0) +
    (filters.schedules?.length || 0) +
    (filters.workModes?.length || 0) +
    (filters.verifiedOnly ? 1 : 0) +
    (filters.radiusKm && filters.radiusKm !== 5 ? 1 : 0);

  return (
    <DiscoveryContext.Provider
      value={{
        filters,
        setFilters,
        updateFilters,
        resetFilters,
        activeFilterCount,
        recentSearches,
        addRecentSearch,
        clearRecentSearches,
        currentLocation,
        setCurrentLocation,
        requestGpsLocation,
        radiusKm,
        setRadiusKm,
      }}
    >
      {children}
    </DiscoveryContext.Provider>
  );
};

export const useDiscovery = () => {
  const context = useContext(DiscoveryContext);
  if (!context) {
    throw new Error('useDiscovery must be used within a DiscoveryProvider');
  }
  return context;
};
