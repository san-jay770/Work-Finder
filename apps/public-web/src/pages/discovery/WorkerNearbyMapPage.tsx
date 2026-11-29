import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Navigation,
  MapPin,
  List,
  Map,
  X,
  ChevronRight,
  Briefcase,
  ShieldCheck,
  Clock,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { BottomNavigation } from '../../components/navigation/BottomNavigation';
import { LocationPickerModal } from '../../components/discovery/LocationPickerModal';
import { JobDiscoveryCard } from '../../components/discovery/JobDiscoveryCard';
import { useDiscovery } from '../../context/DiscoveryContext';
import { useJob } from '../../context/JobContext';
import { filterAndRankJobs } from '../../services/jobDiscoveryService';
import { JobPost } from '../../types';

const RADIUS_OPTIONS = [2, 5, 10, 15, 25];

export const WorkerNearbyMapPage: React.FC = () => {
  const navigate = useNavigate();
  const { allJobs } = useJob();
  const {
    currentLocation,
    radiusKm,
    setRadiusKm,
    requestGpsLocation,
  } = useDiscovery();

  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [selectedJob, setSelectedJob] = useState<{ job: JobPost; distanceKm: number | null } | null>(null);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [gpsDetecting, setGpsDetecting] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const circleLayerRef = useRef<L.Circle | null>(null);

  // Compute nearby jobs
  const nearbyResults = useMemo(() => {
    return filterAndRankJobs(allJobs, {
      latitude: currentLocation.latitude,
      longitude: currentLocation.longitude,
      radiusKm: radiusKm,
      sortBy: 'nearest',
    });
  }, [allJobs, currentLocation, radiusKm]);

  // Handle GPS auto-detect click
  const handleQuickGps = async () => {
    setGpsDetecting(true);
    await requestGpsLocation();
    setGpsDetecting(false);
  };

  // Initialize and update Leaflet Map
  useEffect(() => {
    if (viewMode !== 'map' || !mapContainerRef.current) return;

    const centerLat = currentLocation.latitude || 11.4588;
    const centerLng = currentLocation.longitude || 78.1751;

    // Create map instance if not already created
    if (!leafletMapRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [centerLat, centerLng],
        zoom: radiusKm <= 5 ? 13 : radiusKm <= 10 ? 12 : 11,
        zoomControl: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);

      // Add zoom control at top-right
      L.control.zoom({ position: 'topright' }).addTo(map);

      const markersGroup = L.layerGroup().addTo(map);
      markersLayerRef.current = markersGroup;
      leafletMapRef.current = map;
    } else {
      leafletMapRef.current.setView([centerLat, centerLng], radiusKm <= 5 ? 13 : radiusKm <= 10 ? 12 : 11);
    }

    const map = leafletMapRef.current;
    const markersGroup = markersLayerRef.current;
    if (!map || !markersGroup) return;

    markersGroup.clearLayers();

    // User location marker
    const userIcon = L.divIcon({
      className: 'user-marker',
      html: `
        <div style="background-color: #008C52; width: 22px; height: 22px; border-radius: 50%; border: 3px solid #FFFFFF; box-shadow: 0 0 10px rgba(0,140,82,0.8); display: flex; items-center; justify-content: center;">
          <div style="background-color: white; width: 6px; height: 6px; border-radius: 50%;"></div>
        </div>
      `,
      iconSize: [22, 22],
      iconAnchor: [11, 11],
    });

    L.marker([centerLat, centerLng], { icon: userIcon })
      .bindPopup(`<b>Your Search Point</b><br/>${currentLocation.name}`)
      .addTo(markersGroup);

    // Draw search radius circle
    if (circleLayerRef.current) {
      circleLayerRef.current.remove();
    }
    const circle = L.circle([centerLat, centerLng], {
      color: '#008C52',
      fillColor: '#E7F6EE',
      fillOpacity: 0.25,
      radius: radiusKm * 1000,
      weight: 1.5,
    }).addTo(map);
    circleLayerRef.current = circle;

    // Add Job Markers
    nearbyResults.forEach((item) => {
      if (item.job.latitude !== undefined && item.job.longitude !== undefined) {
        const isSelected = selectedJob?.job.id === item.job.id;
        const isPartTime = item.job.employmentType === 'Part-Time';

        const markerHtml = `
          <div style="
            background-color: ${isSelected ? '#006B40' : '#008C52'};
            color: #FFFFFF;
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 11px;
            font-weight: 800;
            display: flex;
            align-items: center;
            gap: 4px;
            box-shadow: 0 3px 8px rgba(0,0,0,0.25);
            border: 2px solid #FFFFFF;
            white-space: nowrap;
            cursor: pointer;
            transform: ${isSelected ? 'scale(1.1)' : 'scale(1)'};
            transition: transform 0.2s;
          ">
            <span>${isPartTime ? '⚡' : '🏢'}</span>
            <span>₹${item.job.salaryAmount || item.job.salaryMin || ''}</span>
          </div>
        `;

        const jobIcon = L.divIcon({
          className: 'job-map-marker',
          html: markerHtml,
          iconSize: [60, 24],
          iconAnchor: [30, 24],
        });

        const marker = L.marker([item.job.latitude, item.job.longitude], {
          icon: jobIcon,
        });

        marker.on('click', () => {
          setSelectedJob(item);
        });

        marker.addTo(markersGroup);
      }
    });

    // Cleanup on unmount
    return () => {
      // Keep map cached between re-renders for smooth tabs
    };
  }, [viewMode, currentLocation, radiusKm, nearbyResults, selectedJob]);

  return (
    <ResponsiveContainer>
      <div className="flex-1 flex flex-col bg-white relative">
        {/* Top Header */}
        <div className="z-30 bg-white border-b border-[#E1EAE5] px-4 py-2.5 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-base font-black text-[#17231D] tracking-tight">
                Jobs Near You
              </h1>
              <p className="text-[11px] text-[#718078]">
                {nearbyResults.length} open position{nearbyResults.length === 1 ? '' : 's'} within {radiusKm} km
              </p>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-[#F0F4F2] rounded-xl p-0.5 border border-[#E1EAE5]">
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  viewMode === 'map'
                    ? 'bg-white text-[#008C52] shadow-xs'
                    : 'text-[#718078] hover:text-[#17231D]'
                }`}
              >
                <Map className="w-3.5 h-3.5" />
                <span>Map</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  viewMode === 'list'
                    ? 'bg-white text-[#008C52] shadow-xs'
                    : 'text-[#718078] hover:text-[#17231D]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>List ({nearbyResults.length})</span>
              </button>
            </div>
          </div>

          {/* Location & Radius selector bar */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => setIsLocationModalOpen(true)}
              className="flex-1 flex items-center justify-between px-3 py-1.5 bg-[#F7FAF8] hover:bg-[#E7F6EE] border border-[#E1EAE5] rounded-xl text-xs font-semibold text-[#17231D] transition"
            >
              <div className="flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-[#008C52] shrink-0" />
                <span className="truncate">{currentLocation.name.split(',')[0]}</span>
              </div>
              <span className="text-[10px] text-[#008C52] font-bold">Change</span>
            </button>

            {/* Quick GPS auto-detect button */}
            <button
              type="button"
              onClick={handleQuickGps}
              title="Use exact GPS Location"
              disabled={gpsDetecting}
              className={`p-2 rounded-xl border flex items-center justify-center transition shrink-0 ${
                currentLocation.isGps
                  ? 'bg-[#008C52] border-[#008C52] text-white'
                  : 'bg-white border-[#E1EAE5] text-[#718078] hover:text-[#008C52]'
              }`}
            >
              <Navigation className={`w-4 h-4 ${gpsDetecting ? 'animate-spin' : ''}`} />
            </button>
          </div>

          {/* Radius Selector Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
            <span className="text-[11px] font-bold text-[#718078] shrink-0 pr-1">
              Radius:
            </span>
            {RADIUS_OPTIONS.map((r) => {
              const isSelected = radiusKm === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRadiusKm(r)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold transition shrink-0 ${
                    isSelected
                      ? 'bg-[#008C52] text-white shadow-xs'
                      : 'bg-[#F7FAF8] border border-[#E1EAE5] text-[#17231D] hover:bg-[#E7F6EE]'
                  }`}
                >
                  {r} KM
                </button>
              );
            })}
          </div>
        </div>

        {/* MAP VIEW */}
        {viewMode === 'map' && (
          <div className="flex-1 relative flex flex-col min-h-[480px]">
            {/* Map container */}
            <div
              ref={mapContainerRef}
              className="w-full flex-1 z-10"
              style={{ minHeight: 'calc(100vh - 240px)' }}
            />

            {/* Floating marker click Bottom Sheet Preview */}
            {selectedJob && (
              <div className="absolute bottom-16 left-4 right-4 z-20 animate-slideUp">
                <div className="bg-white rounded-2xl p-4 border border-[#E1EAE5] shadow-2xl relative">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="absolute right-3 top-3 w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-[#718078] hover:bg-gray-200"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="pr-8">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-[11px] font-bold text-[#006B40] bg-[#E7F6EE] px-2 py-0.5 rounded-md">
                        {selectedJob.job.employmentType}
                      </span>
                      {selectedJob.distanceKm !== null && (
                        <span className="text-[11px] font-extrabold text-[#008C52]">
                          📍 {selectedJob.distanceKm} km away
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-black text-[#17231D] leading-snug">
                      {selectedJob.job.title}
                    </h3>
                    <p className="text-xs text-[#718078] flex items-center gap-1 mt-0.5">
                      <span>{selectedJob.job.businessName}</span>
                      {selectedJob.job.businessVerified && (
                        <ShieldCheck className="w-3.5 h-3.5 text-[#008C52]" />
                      )}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#E1EAE5]">
                    <div>
                      <span className="text-[10px] text-[#718078] uppercase font-bold block">
                        Pay
                      </span>
                      <span className="text-sm font-black text-[#008C52]">
                        {selectedJob.job.salaryType === 'FIXED'
                          ? `₹${selectedJob.job.salaryAmount} / ${selectedJob.job.paymentFrequency}`
                          : `₹${selectedJob.job.salaryMin} - ₹${selectedJob.job.salaryMax}`}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate(`/worker/jobs/${selectedJob.job.id}`)}
                      className="px-4 py-2 bg-[#008C52] text-white rounded-xl text-xs font-bold hover:bg-[#006B40] transition flex items-center gap-1 shadow-xs"
                    >
                      <span>View Details</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* LIST VIEW */}
        {viewMode === 'list' && (
          <div className="flex-1 p-4 pb-24 space-y-3 overflow-y-auto bg-[#F7FAF8]">
            {nearbyResults.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-3xl border border-[#E1EAE5] space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#F1FAF5] text-[#008C52] flex items-center justify-center mx-auto">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-[#17231D]">No Nearby Jobs Within {radiusKm} KM</h3>
                <p className="text-xs text-[#718078] max-w-xs mx-auto">
                  Expand your radius to 15 KM or 25 KM to discover open positions in neighboring towns.
                </p>
                <button
                  type="button"
                  onClick={() => setRadiusKm(25)}
                  className="mt-2 px-4 py-2 bg-[#008C52] text-white rounded-xl text-xs font-bold"
                >
                  Expand Radius to 25 KM
                </button>
              </div>
            ) : (
              nearbyResults.map(({ job, distanceKm }) => (
                <JobDiscoveryCard
                  key={job.id}
                  job={job}
                  distanceKm={distanceKm}
                />
              ))
            )}
          </div>
        )}

        {/* Bottom Navigation */}
        <BottomNavigation role="worker" />

        {/* Location Selector Modal */}
        <LocationPickerModal
          isOpen={isLocationModalOpen}
          onClose={() => setIsLocationModalOpen(false)}
        />
      </div>
    </ResponsiveContainer>
  );
};
