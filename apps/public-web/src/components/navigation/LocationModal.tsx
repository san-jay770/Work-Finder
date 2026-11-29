import React from 'react';
import { MapPin, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';

const CITIES = [
  { name: 'Rasipuram, Tamil Nadu', subtitle: 'Local tea shops, retail, supermarkets' },
  { name: 'Coimbatore, Tamil Nadu', subtitle: 'IT parks, engineering, manufacturing' },
  { name: 'Salem, Tamil Nadu', subtitle: 'Textiles, transport, trade' },
  { name: 'Chennai, Tamil Nadu', subtitle: 'Corporate, startups, MNCs' },
  { name: 'Bengaluru, Karnataka', subtitle: 'Tech, product, delivery hubs' },
  { name: 'Tirupur, Tamil Nadu', subtitle: 'Garment factories, logistics' },
];

export const LocationModal: React.FC = () => {
  const { isLocationModalOpen, setIsLocationModalOpen, selectedLocation, setSelectedLocation, showToast } =
    useApp();

  return (
    <Modal
      isOpen={isLocationModalOpen}
      onClose={() => setIsLocationModalOpen(false)}
      title="Select Your Location"
    >
      <div className="space-y-2 mt-2">
        <p className="text-xs text-[#718078] mb-3">
          Choose your city to explore hyperlocal jobs within your daily travel distance.
        </p>

        {CITIES.map((c) => {
          const isSelected = selectedLocation.includes(c.name.split(',')[0]);
          return (
            <button
              key={c.name}
              onClick={() => {
                setSelectedLocation(c.name);
                setIsLocationModalOpen(false);
                showToast(`Location switched to ${c.name}`);
              }}
              className={`w-full p-3 rounded-xl border flex items-center justify-between text-left transition ${
                isSelected
                  ? 'border-[#008C52] bg-[#E7F6EE]/40 text-[#006B40]'
                  : 'border-[#E1EAE5] hover:border-[#13A66A]/50 bg-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    isSelected ? 'bg-[#008C52] text-white' : 'bg-[#F1FAF5] text-[#008C52]'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#17231D]">{c.name}</h4>
                  <p className="text-[11px] text-[#718078]">{c.subtitle}</p>
                </div>
              </div>
              {isSelected && <Check className="w-4 h-4 text-[#008C52]" />}
            </button>
          );
        })}
      </div>
    </Modal>
  );
};
