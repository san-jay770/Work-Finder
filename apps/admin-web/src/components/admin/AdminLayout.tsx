import React, { useState } from 'react';
import { useNavigate, useLocation, Link, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Store,
  Building2,
  ShieldCheck,
  Briefcase,
  AlertOctagon,
  FileCheck2,
  AlertTriangle,
  FolderTree,
  Sparkles,
  MapPin,
  Bell,
  BarChart3,
  ScrollText,
  ShieldAlert,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
  ChevronDown,
  ExternalLink,
  ChevronRight,
  Shield,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { AppLogo } from '../common/AppLogo';

interface AdminLayoutProps {
  children: React.ReactNode;
  activePath?: string;
  title?: string;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children, title }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { adminUser, isAuthenticated, logout } = useAdmin();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  // Protect Admin Portal
  if (!isAuthenticated && location.pathname !== '/admin/login') {
    return <Navigate to="/admin/login" replace />;
  }

  const currentPath = location.pathname;

  const navItems = [
    { label: 'Overview', path: '/admin/overview', icon: LayoutDashboard },
    { label: 'Workers', path: '/admin/workers', icon: Users },
    { label: 'Owners', path: '/admin/owners', icon: Store },
    { label: 'Businesses', path: '/admin/businesses', icon: Building2 },
    { label: 'Verifications', path: '/admin/verifications', icon: ShieldCheck },
    { label: 'Jobs', path: '/admin/jobs', icon: Briefcase },
    { label: 'Moderation', path: '/admin/moderation', icon: AlertOctagon },
    { label: 'Applications', path: '/admin/applications', icon: FileCheck2 },
    { label: 'Reports', path: '/admin/reports', icon: AlertTriangle },
    { label: 'Categories', path: '/admin/categories', icon: FolderTree },
    { label: 'Skills', path: '/admin/skills', icon: Sparkles },
    { label: 'Locations', path: '/admin/locations', icon: MapPin },
    { label: 'Notifications', path: '/admin/notifications', icon: Bell },
    { label: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
    { label: 'AI Insights', path: '/admin/ai-insights', icon: Sparkles },
    { label: 'Audit Logs', path: '/admin/audit-logs', icon: ScrollText },
    { label: 'Roles & Perms', path: '/admin/roles', icon: ShieldAlert },
    { label: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!globalSearch.trim()) return;
    const q = globalSearch.toLowerCase();
    if (q.includes('worker') || q.includes('sanjay')) navigate('/admin/workers');
    else if (q.includes('owner') || q.includes('arunachalam')) navigate('/admin/owners');
    else if (q.includes('job') || q.includes('tea')) navigate('/admin/jobs');
    else if (q.includes('verify') || q.includes('doc')) navigate('/admin/verifications');
    else if (q.includes('report') || q.includes('fake')) navigate('/admin/reports');
    else navigate('/admin/overview');
  };

  return (
    <div className="min-h-screen bg-[#F7FAF8] flex text-[#17231D] font-sans antialiased">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden backdrop-blur-2xs"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-white border-r border-[#E1EAE5] flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-5 border-b border-[#E1EAE5] flex items-center justify-between shrink-0 bg-white">
          <div className="flex items-center gap-2.5">
            <AppLogo size="sm" showTagline={false} />
            <span className="text-[10px] font-black tracking-wider uppercase bg-[#17231D] text-white px-2 py-0.5 rounded-md">
              Admin
            </span>
          </div>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="w-8 h-8 rounded-lg border border-[#E1EAE5] flex items-center justify-center text-[#718078] hover:text-[#17231D] lg:hidden"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5 scrollbar-thin">
          <div className="px-3 pb-1.5 pt-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#718078]">
              Platform Modules
            </span>
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isSelected =
              currentPath === item.path ||
              (item.path !== '/admin/overview' && currentPath.startsWith(item.path));

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition group ${
                  isSelected
                    ? 'bg-[#E7F6EE] text-[#006B40] font-bold shadow-2xs border-l-4 border-l-[#008C52]'
                    : 'text-[#718078] hover:bg-[#F7FAF8] hover:text-[#17231D]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 transition ${
                    isSelected ? 'text-[#008C52]' : 'text-[#718078] group-hover:text-[#17231D]'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Sidebar Footer with Admin Profile summary */}
        <div className="p-3 border-t border-[#E1EAE5] bg-[#F7FAF8] shrink-0">
          <div className="flex items-center justify-between p-2 rounded-xl bg-white border border-[#E1EAE5]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#008C52] text-white flex items-center justify-center font-bold text-xs shrink-0">
                {adminUser?.avatar || 'AD'}
              </div>
              <div className="truncate">
                <span className="text-xs font-bold text-[#17231D] block truncate">
                  {adminUser?.name || 'Administrator'}
                </span>
                <span className="text-[10px] text-[#008C52] font-semibold block uppercase">
                  {adminUser?.adminRole.replace('_', ' ')}
                </span>
              </div>
            </div>
            <button
              onClick={logout}
              title="Sign Out"
              className="w-7 h-7 rounded-lg hover:bg-red-50 text-[#718078] hover:text-red-600 flex items-center justify-center transition"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* Top Desktop & Mobile Header */}
        <header className="h-16 px-4 sm:px-6 bg-white border-b border-[#E1EAE5] flex items-center justify-between sticky top-0 z-30 shadow-2xs">
          <div className="flex items-center gap-3 min-w-0">
            {/* Mobile Sidebar Toggle */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="w-9 h-9 rounded-xl border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] lg:hidden"
            >
              <Menu className="w-4 h-4" />
            </button>

            {/* Breadcrumb / Title */}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs text-[#718078]">
                <span>Admin</span>
                <ChevronRight className="w-3 h-3 text-[#718078]" />
                <span className="font-bold text-[#17231D] truncate">
                  {title || 'Dashboard'}
                </span>
              </div>
            </div>
          </div>

          {/* Center Search Bar */}
          <form
            onSubmit={handleGlobalSearch}
            className="hidden md:flex items-center relative w-72 lg:w-96 mx-4"
          >
            <Search className="w-4 h-4 text-[#718078] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Search users, jobs, verifications, reports..."
              className="w-full h-10 pl-9 pr-4 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] text-[#17231D] focus:bg-white focus:border-[#008C52] outline-none transition"
            />
          </form>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2.5">
            {/* View Public App */}
            <a
              href="http://localhost:3000/"
              target="_blank"
              rel="noreferrer"
              title="Open Public Work Finder App in new tab"
              className="hidden sm:flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#008C52] bg-[#F1FAF5] hover:bg-[#E7F6EE] rounded-xl border border-[#13A66A]/20 transition"
            >
              <span>Public App</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            {/* Notifications Shortcut */}
            <button
              onClick={() => navigate('/admin/notifications')}
              className="w-9 h-9 rounded-xl border border-[#E1EAE5] flex items-center justify-center text-[#718078] hover:text-[#17231D] hover:bg-[#F7FAF8] relative transition"
              title="Broadcast Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#008C52]" />
            </button>

            {/* Admin Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-2 p-1.5 pl-2 rounded-xl border border-[#E1EAE5] hover:bg-[#F7FAF8] transition"
              >
                <div className="w-7 h-7 rounded-lg bg-[#008C52] text-white flex items-center justify-center font-bold text-xs">
                  {adminUser?.avatar || 'VR'}
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#718078]" />
              </button>

              {isProfileMenuOpen && (
                <div className="absolute right-0 top-12 w-56 bg-white rounded-2xl shadow-xl border border-[#E1EAE5] py-2 z-50 text-xs animate-fade-in">
                  <div className="px-4 py-2 border-b border-[#E1EAE5] mb-1">
                    <p className="font-bold text-[#17231D]">{adminUser?.name}</p>
                    <p className="text-[11px] text-[#718078] truncate">{adminUser?.email}</p>
                    <span className="inline-block mt-1 text-[10px] font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-full">
                      {adminUser?.adminRole}
                    </span>
                  </div>

                  <Link
                    to="/admin/settings"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-[#F7FAF8] text-[#17231D]"
                  >
                    <Settings className="w-4 h-4 text-[#718078]" />
                    <span>System Settings</span>
                  </Link>

                  <Link
                    to="/admin/audit-logs"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-[#F7FAF8] text-[#17231D]"
                  >
                    <ScrollText className="w-4 h-4 text-[#718078]" />
                    <span>Audit Logs</span>
                  </Link>

                  <div className="border-t border-[#E1EAE5] my-1" />

                  <button
                    onClick={() => {
                      setIsProfileMenuOpen(false);
                      logout();
                    }}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
