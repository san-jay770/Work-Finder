import React from 'react';
import { MapPin, User as UserIcon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { AppLogo } from '../common/AppLogo';
import { useNavigate } from 'react-router-dom';

interface TopHeaderProps {
  title?: string;
  showLocation?: boolean;
  showSearchShortcut?: boolean;
  onSearchClick?: () => void;
  showRoleBadge?: boolean;
  subtitle?: string;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  showLocation = true,
  showRoleBadge = false,
}) => {
  const { user } = useAuth();
  const { selectedLocation, setIsLocationModalOpen } = useApp();
  const navigate = useNavigate();

  return (
    <header className="px-5 pt-3.5 pb-3 bg-white border-b-2 border-[#008C52] sticky top-0 z-20">
      <div className="flex items-center justify-between gap-3">
        {/* Left: Brand + Centered Role Text + Centered Location */}
        <div className="inline-flex flex-col items-center min-w-0">
          <div
            onClick={() =>
              navigate(
                user?.role === 'owner'
                  ? '/home/owner'
                  : user?.jobTypePreference === 'FULL_TIME'
                  ? '/home/worker/full-time'
                  : '/home/worker/part-time'
              )
            }
            className="cursor-pointer"
          >
            <AppLogo
              size="md"
              showTagline={false}
              showIcon={false}
              textClassName="!text-[26px] sm:!text-[30px] !font-black !leading-none !tracking-wide"
            />
          </div>

          {showRoleBadge && (
            <span className="text-xs font-bold text-[#008C52] mt-1 leading-tight text-center">
              {user?.role === 'owner'
                ? 'Employer'
                : user?.jobTypePreference === 'FULL_TIME'
                ? 'Full-Time'
                : 'Part-Time'}
            </span>
          )}

          {showLocation && (
            <button
              type="button"
              onClick={() => setIsLocationModalOpen(true)}
              className="mt-1 inline-flex items-center justify-center gap-1 text-[11px] font-medium text-[#718078] hover:text-[#008C52] transition max-w-full"
            >
              <MapPin className="w-3 h-3 text-[#008C52] shrink-0" />
              <span className="truncate">{selectedLocation}</span>
            </button>
          )}
        </div>

        {/* Right: Enlarged User Avatar matching header height */}
        <button
          onClick={() => navigate('/select-role')}
          className="w-14 h-14 rounded-full bg-[#008C52] text-white flex items-center justify-center text-base font-extrabold ring-2 ring-[#E7F6EE] shadow-xs hover:opacity-90 transition shrink-0"
          title="Change Role or Profile"
        >
          {user?.avatar || <UserIcon className="w-6 h-6" />}
        </button>
      </div>
    </header>
  );
};
