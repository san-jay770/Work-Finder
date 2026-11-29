import React from 'react';
import { MapPin, Navigation, Compass } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import { PART_TIME_JOBS } from '../../data/partTimeJobs';

export const NearbyMapModal: React.FC = () => {
  const { isNearbyMapModalOpen, setIsNearbyMapModalOpen, setActiveModalJob } = useApp();

  return (
    <Modal
      isOpen={isNearbyMapModalOpen}
      onClose={() => setIsNearbyMapModalOpen(false)}
      title="Hyperlocal Nearby Jobs"
    >
      <div className="space-y-4 mt-2">
        {/* Interactive Map Visual Representation */}
        <div className="h-44 w-full rounded-2xl bg-gradient-to-br from-[#E7F6EE] via-[#D1EFE0] to-[#EAF5F0] border border-[#13A66A]/30 relative overflow-hidden flex flex-col items-center justify-center p-4 text-center">
          {/* Simulated radar circles */}
          <div className="absolute w-60 h-60 rounded-full border border-[#008C52]/20 animate-ping opacity-25" />
          <div className="absolute w-40 h-40 rounded-full border border-[#008C52]/30" />
          <div className="absolute w-20 h-20 rounded-full border border-[#008C52]/40" />

          {/* User pin */}
          <div className="relative z-10 w-9 h-9 rounded-full bg-[#008C52] text-white flex items-center justify-center shadow-lg ring-4 ring-white">
            <Compass className="w-5 h-5 animate-pulse" />
          </div>
          <span className="relative z-10 mt-2 text-xs font-bold text-[#006B40] bg-white/90 px-3 py-1 rounded-full shadow-sm">
            You are here • Rasipuram Center
          </span>
          <span className="relative z-10 text-[11px] text-[#718078] mt-1">
            4 local vacancies within 2.5 km
          </span>
        </div>

        {/* Nearby list */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-[#17231D] uppercase tracking-wider">
            Closest Openings
          </h4>
          {PART_TIME_JOBS.slice(0, 3).map((job) => (
            <div
              key={job.id}
              onClick={() => {
                setIsNearbyMapModalOpen(false);
                setActiveModalJob(job);
              }}
              className="p-3 rounded-xl border border-[#E1EAE5] bg-white hover:border-[#008C52] transition cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#F1FAF5] text-[#008C52] flex items-center justify-center font-bold text-xs border border-[#E1EAE5]">
                  <Navigation className="w-4 h-4 text-[#008C52]" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-[#17231D]">{job.title}</h5>
                  <p className="text-[11px] text-[#718078] flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#008C52]" /> {job.business} •{' '}
                    <strong className="text-[#008C52]">{job.distance}</strong>
                  </p>
                </div>
              </div>
              <span className="text-xs font-extrabold text-[#008C52]">{job.salary}</span>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};
