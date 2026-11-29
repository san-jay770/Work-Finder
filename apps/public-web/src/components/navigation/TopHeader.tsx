import React from 'react';
import { MapPin, Bell, User as UserIcon, RefreshCw } from 'lucide-react';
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
  subtitle,
}) => {
  const { user, switchRole } = useAuth();
  const { selectedLocation, setIsLocationModalOpen, setIsNotificationPanelOpen, notifications } = useApp();
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="px-5 pt-4 pb-3 bg-white border-b border-[#E1EAE5] sticky top-0 z-20">
      <div className="flex items-center justify-between">
        {/* Left: Brand or Greeting */}
        <div className="flex items-center gap-2.5">
          <div onClick={() => navigate(user?.role === 'owner' ? '/home/owner' : user?.jobTypePreference === 'FULL_TIME' ? '/home/worker/full-time' : '/home/worker/part-time')} className="cursor-pointer">
            <AppLogo size="sm" showTagline={false} />
          </div>
          {showRoleBadge && (
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#E7F6EE] text-[#008C52] border border-[#13A66A]/20">
              {user?.role === 'owner' ? 'Employer' : user?.jobTypePreference === 'FULL_TIME' ? 'Full-Time' : 'Part-Time'}
            </span>
          )}
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-2">
          {/* Quick Demo Role Switcher */}
          <button
            onClick={() => {
              if (user?.role === 'worker') {
                switchRole('owner');
                navigate('/home/owner');
              } else {
                switchRole('worker');
                navigate('/home/worker/part-time');
              }
            }}
            title="Switch demo role between Worker & Owner"
            className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-[#008C52] bg-[#F1FAF5] border border-[#E1EAE5] rounded-full hover:bg-[#E7F6EE] transition"
          >
            <RefreshCw className="w-3 h-3" />
            <span className="hidden xs:inline">{user?.role === 'owner' ? 'Worker View' : 'Owner View'}</span>
          </button>

          {/* Notification Bell */}
          <button
            onClick={() => setIsNotificationPanelOpen(true)}
            className="w-9 h-9 rounded-full bg-[#F7FAF8] border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#E7F6EE] transition relative"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4 text-[#17231D]" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#DC4C4C] ring-2 ring-white" />
            )}
          </button>

          {/* User Avatar */}
          <button
            onClick={() => navigate('/select-role')}
            className="w-9 h-9 rounded-full bg-[#008C52] text-white flex items-center justify-center text-xs font-bold ring-2 ring-[#E7F6EE] hover:opacity-90 transition"
            title="Change Role or Profile"
          >
            {user?.avatar || <UserIcon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Sub-bar: Location selector & Greeting */}
      {showLocation && (
        <div className="mt-2.5 flex items-center justify-between text-xs">
          <button
            onClick={() => setIsLocationModalOpen(true)}
            className="flex items-center gap-1 text-[#718078] hover:text-[#008C52] transition font-medium group"
          >
            <MapPin className="w-3.5 h-3.5 text-[#008C52] group-hover:scale-110 transition-transform" />
            <span className="text-[#17231D] font-semibold underline decoration-dotted underline-offset-2">
              {selectedLocation}
            </span>
            <span className="text-[10px] text-[#008C52] font-semibold bg-[#E7F6EE] px-1.5 py-0.5 rounded ml-1">Change</span>
          </button>

          {subtitle && (
            <span className="text-[11px] text-[#718078] font-medium hidden sm:inline">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </header>
  );
};
