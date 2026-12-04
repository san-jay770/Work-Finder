import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Store,
  Building,
  Utensils,
  Coffee,
  ShoppingCart,
  ShoppingBag,
  Truck,
  Warehouse,
  Rocket,
  Building2,
  Users,
  Briefcase,
  Check,
} from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../../components/common/DevicePreviewToggle';
import { OwnerStepHeader } from '../../components/registration/OwnerStepHeader';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { StickyBottomBar } from '../../components/common/StickyBottomBar';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';
import { useApp } from '../../context/AppContext';
import { BusinessType } from '../../types';

interface BusinessTypeCardItem {
  type: BusinessType;
  title: string;
  description: string;
  icon: any;
}

const BUSINESS_TYPES: BusinessTypeCardItem[] = [
  {
    type: 'Tea Shop / Cafe',
    title: 'Tea Shop / Cafe',
    description: 'Tea stalls, bakery cafes, and evening snack counters',
    icon: Coffee,
  },
  {
    type: 'Restaurant / Hotel',
    title: 'Restaurant / Hotel',
    description: 'Dine-in restaurants, messes, food courts, and catering',
    icon: Utensils,
  },
  {
    type: 'Supermarket',
    title: 'Supermarket / Grocery',
    description: 'Departmental stores, provision stores, and supermarkets',
    icon: ShoppingCart,
  },
  {
    type: 'Retail Store',
    title: 'Retail Store',
    description: 'Clothing, electronics, hardware, and footwear shops',
    icon: ShoppingBag,
  },
  {
    type: 'Individual Shop',
    title: 'Individual Shop',
    description: 'Independent local shops, kiosks, and counter stores',
    icon: Store,
  },
  {
    type: 'Small Business',
    title: 'Small Business',
    description: 'Local workshops, printing presses, and service centers',
    icon: Building,
  },
  {
    type: 'Delivery Business',
    title: 'Delivery Business',
    description: 'Courier hubs, food delivery fleets, and parcel logistics',
    icon: Truck,
  },
  {
    type: 'Warehouse',
    title: 'Warehouse / Godown',
    description: 'Logistics hubs, inventory stockrooms, and distribution',
    icon: Warehouse,
  },
  {
    type: 'Startup',
    title: 'Startup',
    description: 'Fast-growing technology, product, and digital startups',
    icon: Rocket,
  },
  {
    type: 'Registered Company',
    title: 'Registered Company',
    description: 'Private limited companies, enterprises, and corporate offices',
    icon: Building2,
  },
  {
    type: 'Recruitment Agency',
    title: 'Recruitment Agency',
    description: 'Staffing firms, HR consultants, and hiring agencies',
    icon: Users,
  },
  {
    type: 'Other',
    title: 'Other Business Type',
    description: 'Educational institutes, clinics, salons, and others',
    icon: Briefcase,
  },
];

export const BusinessTypeStep: React.FC = () => {
  const navigate = useNavigate();
  const { businessType, setBusinessType } = useOwnerRegistration();
  const { showToast } = useApp();

  const [selected, setSelected] = useState<BusinessType>(businessType || 'Restaurant / Hotel');

  const handleContinue = () => {
    setBusinessType(selected);
    showToast(`Business type selected: ${selected}`);
    navigate('/owner/register/business-details');
  };

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        <div className="w-full max-w-full min-w-0 flex-1 flex flex-col justify-between p-5 sm:p-6 bg-white overflow-x-hidden">
          <div>
            {/* Step 2 Header */}
            <OwnerStepHeader
              step={2}
              title="What Type of Business Do You Own?"
              description="Choose your business category to customize your hiring experience."
              backFallbackUrl="/owner/register/personal"
            />

            {/* 12 Selectable Business Cards */}
            <div className="grid grid-cols-2 gap-2.5 mb-6">
              {BUSINESS_TYPES.map((item) => {
                const isSelected = selected === item.type;
                const Icon = item.icon;

                return (
                  <button
                    type="button"
                    key={item.type}
                    onClick={() => setSelected(item.type)}
                    className={`p-3.5 rounded-xl border-2 text-left transition flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#008C52] bg-[#E7F6EE]/40 shadow-xs ring-1 ring-[#008C52]'
                        : 'border-[#E1EAE5] bg-white hover:border-[#13A66A]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-2">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                          isSelected ? 'bg-[#008C52] text-white' : 'bg-[#F1FAF5] text-[#008C52]'
                        }`}
                      >
                        <Icon className="w-4 h-4 stroke-[2.2px]" />
                      </div>

                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          isSelected ? 'border-[#008C52] bg-[#008C52] text-white' : 'border-[#E1EAE5]'
                        }`}
                      >
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-[#17231D] leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-[10px] text-[#718078] line-clamp-2 mt-0.5 leading-tight">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <StickyBottomBar>
            <PrimaryButton fullWidth withArrow onClick={handleContinue}>
              Continue to Business Information
            </PrimaryButton>
          </StickyBottomBar>
        </div>
      </ResponsiveContainer>
    </>
  );
};
