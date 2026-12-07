import React from 'react';
import { Bell, ChevronDown, MapPin, User as UserIcon } from 'lucide-react';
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
  title,
  showLocation = true,
  showRoleBadge = false,
  subtitle,
}) => {
  const { user } = useAuth();
  const {
    selectedLocation,
    setIsLocationModalOpen,
    setIsNotificationPanelOpen,
    notifications,
  } = useApp();
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const homeRoute =
    user?.role === 'owner'
      ? '/home/owner'
      : user?.jobTypePreference === 'FULL_TIME'
      ? '/home/worker/full-time'
      : '/home/worker/part-time';

  const roleLabel =
    user?.role === 'owner'
      ? 'Employer'
      : user?.jobTypePreference === 'FULL_TIME'
      ? 'Full-Time'
      : 'Part-Time';

  const shortCity = selectedLocation.split(',')[0].trim();

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-[#E1EAE5] sticky top-0 z-30 shadow-[0_2px_10px_rgba(20,50,35,0.04)]">
      <div className="px-4 sm:px-5 py-3 flex items-center justify-between gap-2.5">
        {/* Left: Brand Logo + Role Badge / Subtitle */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => navigate(homeRoute)}
            className="text-left focus:outline-none group shrink-0"
          >
            <AppLogo
              size="sm"
              showTagline={false}
              showIcon
              textClassName="!text-lg sm:!text-xl !font-black !leading-none"
            />
          </button>

          {(showRoleBadge || title || subtitle) && (
            <div className="hidden xs:flex flex-col min-w-0 border-l border-[#E1EAE5] pl-2.5">
              {title ? (
                <span className="text-xs font-extrabold text-[#17231D] truncate">
                  {title}
                </span>
              ) : (
                showRoleBadge && (
                  <span className="inline-flex items-center self-start text-[10px] sm:text-[11px] font-extrabold text-[#006B40] bg-[#E7F6EE] px-2 py-0.5 rounded-full border border-[#13A66A]/20 leading-none">
                    {roleLabel}
                  </span>
                )
              )}
              {subtitle && (
                <span className="text-[11px] text-[#718078] font-medium truncate mt-0.5">
                  {subtitle}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Right: Location Pill + Notifications + Profile/Role Avatar */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {showLocation && (
            <button
              type="button"
              onClick={() => setIsLocationModalOpen(true)}
              title={`Location: ${selectedLocation}`}
              className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-full bg-[#F7FAF8] hover:bg-[#E7F6EE] border border-[#E1EAE5] hover:border-[#008C52]/40 text-xs font-semibold text-[#17231D] transition max-w-[130px] sm:max-w-[180px]"
            >
              <MapPin className="w-3.5 h-3.5 text-[#008C52] shrink-0" />
              <span className="truncate">{shortCity}</span>
              <ChevronDown className="w-3 h-3 text-[#718078] shrink-0 hidden sm:inline" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsNotificationPanelOpen(true)}
            aria-label="Open notifications"
            title="Notifications"
            className="relative w-9 h-9 rounded-full bg-[#F7FAF8] hover:bg-[#E7F6EE] border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:text-[#008C52] transition shrink-0"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#008C52] text-white text-[10px] font-extrabold flex items-center justify-center ring-2 ring-white">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate('/select-role')}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#008C52] text-white flex items-center justify-center text-xs sm:text-sm font-extrabold ring-2 ring-[#E7F6EE] shadow-xs hover:opacity-90 transition shrink-0"
            title="Switch Role or Account"
            aria-label="Switch Role or Account"
          >
            {user?.avatar || <UserIcon className="w-4 h-4 sm:w-5 sm:h-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Context Sub-bar when Role/Subtitle needs room on <400px screens */}
      {(showRoleBadge || subtitle) && (
        <div className="xs:hidden px-4 pb-2 flex items-center justify-between gap-2 text-[11px]">
          {showRoleBadge && (
            <span className="inline-flex items-center font-extrabold text-[#006B40] bg-[#E7F6EE] px-2 py-0.5 rounded-full border border-[#13A66A]/20">
              {roleLabel}
            </span>
          )}
          {subtitle && (
            <span className="text-[#718078] font-medium truncate">{subtitle}</span>
          )}
        </div>
      )}
    </header>
  );
};
