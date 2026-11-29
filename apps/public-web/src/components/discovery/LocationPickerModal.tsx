import React, { useState } from 'react';
import {
  MapPin,
  Navigation,
  Search,
  X,
  Check,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useDiscovery } from '../../context/DiscoveryContext';

interface LocationPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_LOCATIONS = [
  { name: 'Rasipuram, Tamil Nadu', lat: 11.4588, lng: 78.1751, label: 'Rasipuram' },
  { name: 'Namakkal, Tamil Nadu', lat: 11.2189, lng: 78.1674, label: 'Namakkal' },
  { name: 'Tiruchengode, Tamil Nadu', lat: 11.3789, lng: 77.8931, label: 'Tiruchengode' },
  { name: 'Salem, Tamil Nadu', lat: 11.6643, lng: 78.146, label: 'Salem' },
  { name: 'Coimbatore, Tamil Nadu', lat: 11.0168, lng: 76.9558, label: 'Coimbatore' },
  { name: 'Chennai, Tamil Nadu', lat: 13.0827, lng: 80.2707, label: 'Chennai' },
];

export const LocationPickerModal: React.FC<LocationPickerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { currentLocation, setCurrentLocation, updateFilters, requestGpsLocation } = useDiscovery();
  const [searchQuery, setSearchQuery] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSelectPreset = (preset: typeof PRESET_LOCATIONS[0]) => {
    setCurrentLocation({
      name: preset.name,
      latitude: preset.lat,
      longitude: preset.lng,
      isGps: false,
    });
    updateFilters({
      location: preset.name,
      latitude: preset.lat,
      longitude: preset.lng,
    });
    onClose();
  };

  const handleUseGps = async () => {
    setGpsLoading(true);
    setGpsError(null);
    const result = await requestGpsLocation();
    setGpsLoading(false);
    if (result.success) {
      onClose();
    } else {
      setGpsError(result.error || 'GPS location permission denied. You can select your city manually below.');
    }
  };

  const handleCustomSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const name = `${searchQuery.trim()}, Tamil Nadu`;
    setCurrentLocation({
      name,
      isGps: false,
    });
    updateFilters({
      location: name,
    });
    onClose();
  };

  const filteredPresets = PRESET_LOCATIONS.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
      <div className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#E1EAE5]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#E7F6EE] text-[#008C52] flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#17231D]">Select Work Location</h3>
              <p className="text-xs text-[#718078]">Find jobs near your home or preferred area</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full text-[#718078] hover:bg-gray-100 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* GPS Trigger Button */}
        <div className="py-3">
          <button
            type="button"
            onClick={handleUseGps}
            disabled={gpsLoading}
            className="w-full p-3.5 rounded-2xl bg-[#E7F6EE] hover:bg-[#D1EFE0] border border-[#13A66A]/30 text-[#006B40] font-bold text-xs flex items-center justify-between transition shadow-xs"
          >
            <div className="flex items-center gap-2.5">
              {gpsLoading ? (
                <Loader2 className="w-5 h-5 animate-spin text-[#008C52]" />
              ) : (
                <Navigation className="w-5 h-5 text-[#008C52]" />
              )}
              <div className="text-left">
                <span className="block font-bold">Use Current GPS Location</span>
                <span className="text-[11px] font-normal text-[#718078]">
                  Auto-detect exact latitude & longitude
                </span>
              </div>
            </div>
            {currentLocation.isGps && (
              <span className="text-[11px] bg-[#008C52] text-white px-2 py-0.5 rounded-full font-bold">
                Active
              </span>
            )}
          </button>

          {/* GPS Error Alert */}
          {gpsError && (
            <div className="mt-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>{gpsError}</span>
            </div>
          )}
        </div>

        {/* Search Bar */}
        <form onSubmit={handleCustomSearch} className="relative mb-3">
          <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search city, town, area or pincode..."
            className="w-full pl-9 pr-4 py-2.5 bg-[#F7FAF8] rounded-xl border border-[#E1EAE5] text-xs font-semibold text-[#17231D] focus:outline-none focus:border-[#008C52]"
          />
        </form>

        {/* Presets List */}
        <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#718078] py-1">
            Tamil Nadu Cities & Towns
          </div>

          {filteredPresets.map((preset) => {
            const isSelected = currentLocation.name.includes(preset.label);
            return (
              <button
                key={preset.name}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`w-full p-3 rounded-xl border text-xs font-semibold flex items-center justify-between text-left transition ${
                  isSelected
                    ? 'bg-[#E7F6EE] border-[#008C52] text-[#006B40]'
                    : 'bg-white border-[#E1EAE5] text-[#17231D] hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <MapPin
                    className={`w-4 h-4 ${isSelected ? 'text-[#008C52]' : 'text-[#718078]'}`}
                  />
                  <span>{preset.name}</span>
                </div>
                {isSelected && <Check className="w-4 h-4 text-[#008C52]" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
