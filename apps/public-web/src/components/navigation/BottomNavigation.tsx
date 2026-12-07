import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  Navigation,
  FileCheck,
  Bookmark,
  User,
  Briefcase,
  PlusCircle,
  Users,
  ShieldCheck,
  BarChart3,
  FileText,
  Settings,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { useJob } from '../../context/JobContext';

interface BottomNavigationProps {
  role?: 'worker' | 'owner' | 'admin';
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ role }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { setIsPostJobModalOpen, showToast } = useApp();
  const { savedJobIds, getWorkerApplications, getOwnerApplications } = useJob();

  const activeRole = role || (location.pathname.startsWith('/admin') ? 'admin' : user?.role || 'worker');

  // Worker tabs
  if (activeRole === 'worker') {
    const isPartTimeMode =
      location.pathname.includes('part-time') ||
      (!location.pathname.includes('full-time') && user?.jobTypePreference !== 'FULL_TIME');
    const homePath = isPartTimeMode ? '/home/worker/part-time' : '/home/worker/full-time';
    const myApplications = getWorkerApplications(user?.phone || '');

    const tabs = [
      {
        id: 'home',
        label: 'Home',
        icon: Home,
        active: location.pathname.startsWith('/home/worker'),
        action: () => navigate(homePath),
      },
      {
        id: 'nearby',
        label: 'Nearby',
        icon: Navigation,
        active: location.pathname === '/worker/nearby',
        action: () => navigate('/worker/nearby'),
      },
      ...(!isPartTimeMode
        ? [
            {
              id: 'applied',
              label: 'Applied',
              icon: FileCheck,
              badge: myApplications.length > 0 ? myApplications.length : undefined,
              active: location.pathname === '/worker/applied',
              action: () => navigate('/worker/applied'),
            },
          ]
        : []),
      {
        id: 'saved',
        label: 'Saved',
        icon: Bookmark,
        badge: savedJobIds.length > 0 ? savedJobIds.length : undefined,
        active: location.pathname === '/worker/saved',
        action: () => navigate('/worker/saved'),
      },
      {
        id: 'profile',
        label: 'Profile',
        icon: User,
        active: location.pathname === '/worker/settings',
        action: () => navigate('/worker/settings'),
      },
    ];

    return (
      <>
        <div className="h-20 shrink-0" aria-hidden="true" />
        <nav
          data-no-swipe="true"
          className="fixed bottom-0 left-0 right-0 z-40 w-full bg-white/95 backdrop-blur-md border-t border-[#E1EAE5] pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_12px_rgba(0,0,0,0.05)]"
        >
          <div className="max-w-5xl mx-auto w-full min-h-[4rem] px-2 sm:px-4 flex items-center justify-around">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={tab.action}
                  className={`flex flex-col items-center justify-center flex-1 py-1.5 min-w-0 transition relative group ${
                    tab.active ? 'text-[#008C52]' : 'text-[#718078] hover:text-[#17231D]'
                  }`}
                >
                  <div className="relative">
                    <Icon className={`w-5 h-5 ${tab.active ? 'stroke-[2.5px]' : 'stroke-[1.75px]'}`} />
                    {tab.badge !== undefined && (
                      <span className="absolute -top-1 -right-2 bg-[#008C52] text-white text-[10px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <span className={`text-[11px] mt-1 font-medium truncate max-w-full ${tab.active ? 'font-bold' : ''}`}>
                    {tab.label}
                  </span>
                  {tab.active && (
                    <span className="absolute top-0 w-8 h-0.5 rounded-full bg-[#008C52]" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </>
    );
  }

  // Owner tabs
  if (activeRole === 'owner') {
    const ownerApps = getOwnerApplications(user?.phone || '');
    const tabs = [
      {
        id: 'home',
        label: 'Home',
        icon: Home,
        active: location.pathname === '/home/owner',
        action: () => navigate('/home/owner'),
      },
      {
        id: 'my-jobs',
        label: 'My Jobs',
        icon: Briefcase,
        active: location.pathname.startsWith('/owner/jobs') && location.pathname !== '/owner/jobs/create',
        action: () => navigate('/owner/jobs'),
      },
      {
        id: 'post',
        label: 'Post Job',
        icon: PlusCircle,
        highlight: true,
        active: location.pathname === '/owner/jobs/create',
        action: () => navigate('/owner/jobs/create'),
      },
      {
        id: 'candidates',
        label: 'Candidates',
        icon: Users,
        badge: ownerApps.length > 0 ? ownerApps.length : 3,
        active: location.pathname.startsWith('/owner/applicants') || location.pathname.startsWith('/owner/candidates'),
        action: () => navigate('/owner/applicants'),
      },
      {
        id: 'profile',
        label: 'Profile',
        icon: User,
        active: location.pathname === '/owner/settings',
        action: () => navigate('/owner/settings'),
      },
    ];

    return (
      <>
        <div className="h-20 shrink-0" aria-hidden="true" />
        <nav
          data-no-swipe="true"
          className="fixed bottom-0 left-0 right-0 z-40 w-full bg-white/95 backdrop-blur-md border-t border-[#E1EAE5] pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_12px_rgba(0,0,0,0.05)]"
        >
          <div className="max-w-5xl mx-auto w-full min-h-[4rem] px-2 sm:px-4 flex items-center justify-around">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              if (tab.highlight) {
                return (
                  <button
                    key={tab.id}
                    onClick={tab.action}
                    className="flex flex-col items-center justify-center flex-1 -mt-4 group min-w-0"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#008C52] text-white flex items-center justify-center shadow-md group-hover:bg-[#006B40] transition">
                      <Icon className="w-6 h-6 stroke-[2.2px]" />
                    </div>
                    <span className="text-[11px] mt-1 font-bold text-[#008C52] truncate max-w-full">
                      {tab.label}
                    </span>
                  </button>
                );
              }

              return (
                <button
                  key={tab.id}
                  onClick={tab.action}
                  className={`flex flex-col items-center justify-center flex-1 py-1.5 min-w-0 transition relative group ${
                    tab.active ? 'text-[#008C52]' : 'text-[#718078] hover:text-[#17231D]'
                  }`}
                >
                  <div className="relative">
                    <Icon className={`w-5 h-5 ${tab.active ? 'stroke-[2.5px]' : 'stroke-[1.75px]'}`} />
                    {tab.badge !== undefined && (
                      <span className="absolute -top-1 -right-2.5 bg-[#008C52] text-white text-[10px] font-bold px-1 min-w-[16px] h-4 rounded-full flex items-center justify-center">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <span className={`text-[11px] mt-1 font-medium truncate max-w-full ${tab.active ? 'font-bold' : ''}`}>
                    {tab.label}
                  </span>
                  {tab.active && (
                    <span className="absolute top-0 w-8 h-0.5 rounded-full bg-[#008C52]" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </>
    );
  }

  // Admin tabs (Screen 9)
  const adminTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3, active: true },
    { id: 'users', label: 'Users', icon: Users, active: false },
    { id: 'jobs', label: 'Jobs', icon: Briefcase, active: false },
    { id: 'reports', label: 'Reports', icon: FileText, active: false },
    { id: 'settings', label: 'Settings', icon: Settings, active: false },
  ];

  return (
    <>
      <div className="h-20 shrink-0" aria-hidden="true" />
      <nav
        data-no-swipe="true"
        className="fixed bottom-0 left-0 right-0 z-40 w-full bg-white/95 backdrop-blur-md border-t border-[#E1EAE5] pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_12px_rgba(0,0,0,0.05)]"
      >
        <div className="max-w-4xl mx-auto w-full min-h-[4rem] px-2 sm:px-4 flex items-center justify-around">
          {adminTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => showToast(`Navigating to Admin ${tab.label}`)}
                className={`flex flex-col items-center justify-center flex-1 py-1.5 min-w-0 transition relative ${
                  tab.active ? 'text-[#008C52]' : 'text-[#718078] hover:text-[#17231D]'
                }`}
              >
                <Icon className={`w-5 h-5 ${tab.active ? 'stroke-[2.5px]' : 'stroke-[1.75px]'}`} />
                <span className={`text-[11px] mt-1 font-medium truncate max-w-full ${tab.active ? 'font-bold' : ''}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
