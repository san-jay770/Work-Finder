import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Briefcase,
  Store,
  GraduationCap,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Plus,
  ShieldCheck,
  ChevronLeft,
} from 'lucide-react';
import { ResponsiveContainer } from '../components/common/ResponsiveContainer';
import { DevicePreviewToggle } from '../components/common/DevicePreviewToggle';
import { BottomNavigation } from '../components/navigation/BottomNavigation';
import { AppLogo } from '../components/common/AppLogo';
import { useApp } from '../context/AppContext';

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useApp();

  return (
    <>
      <DevicePreviewToggle />
      <ResponsiveContainer>
        {/* Header matching Reference Screen 9 */}
        <header className="px-5 pt-4 pb-3 bg-white border-b border-[#E1EAE5] flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/select-role')}
              className="p-1.5 rounded-lg border border-[#E1EAE5] text-[#718078] hover:bg-[#F7FAF8]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <AppLogo size="sm" showTagline={false} />
          </div>

          <button
            onClick={() => showToast('Opening administrative settings')}
            className="w-9 h-9 rounded-full bg-[#F7FAF8] border border-[#E1EAE5] flex items-center justify-center text-[#17231D]"
          >
            <Plus className="w-4 h-4" />
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-6">
          <div className="p-4 sm:p-5 space-y-5">
            {/* Title Section matching Screen 9 */}
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded">
                  Admin Portal
                </span>
              </div>
              <h1 className="text-lg sm:text-xl font-black text-[#17231D] tracking-tight mt-1">
                Admin Dashboard
              </h1>
              <p className="text-xs text-[#718078]">
                Manage platform, users and content
              </p>
            </div>

            {/* 4 Stat Cards Grid matching Screen 9 */}
            <div className="grid grid-cols-2 gap-3">
              {/* Card 1: Total Users */}
              <div className="p-4 rounded-2xl bg-[#F7FAFD] border border-[#E1EAE5] shadow-xs">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-xs">
                    <Users className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-[#718078]">Total Users</span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-xl font-black text-[#17231D]">1,248</span>
                  <span className="text-[11px] font-bold text-[#008C52] flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> +12%
                  </span>
                </div>
              </div>

              {/* Card 2: Job Posts */}
              <div className="p-4 rounded-2xl bg-[#FDFBF7] border border-[#E1EAE5] shadow-xs">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center text-xs">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-[#718078]">Job Posts</span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-xl font-black text-[#17231D]">342</span>
                  <span className="text-[11px] font-bold text-[#008C52] flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> +8%
                  </span>
                </div>
              </div>

              {/* Card 3: Employers */}
              <div className="p-4 rounded-2xl bg-[#F7FBF9] border border-[#E1EAE5] shadow-xs">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#E7F6EE] text-[#008C52] flex items-center justify-center text-xs">
                    <Store className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-[#718078]">Employers</span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-xl font-black text-[#17231D]">186</span>
                  <span className="text-[11px] font-bold text-[#008C52] flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> +15%
                  </span>
                </div>
              </div>

              {/* Card 4: Candidates */}
              <div className="p-4 rounded-2xl bg-[#F9F7FB] border border-[#E1EAE5] shadow-xs">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center text-xs">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-[#718078]">Candidates</span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-xl font-black text-[#17231D]">1,062</span>
                  <span className="text-[11px] font-bold text-[#008C52] flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> +10%
                  </span>
                </div>
              </div>
            </div>

            {/* Recent Activity List matching Screen 9 */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-black text-[#17231D] tracking-tight">
                  Recent Activity
                </h3>
                <button
                  onClick={() => showToast('Showing all system audit logs')}
                  className="text-xs font-bold text-[#008C52] hover:text-[#006B40] flex items-center gap-0.5"
                >
                  View All <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2.5">
                {/* Activity 1 */}
                <div
                  onClick={() => showToast('Verified ABC Retail Store')}
                  className="p-3.5 rounded-xl border border-[#E1EAE5] bg-white flex items-center justify-between hover:border-[#008C52] transition cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#E7F6EE] text-[#008C52] flex items-center justify-center">
                      <Store className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#17231D]">New Employer Registration</h4>
                      <p className="text-[11px] text-[#718078]">ABC Retail Store • 2h ago</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#718078]" />
                </div>

                {/* Activity 2 */}
                <div
                  onClick={() => showToast('Investigating reported listing')}
                  className="p-3.5 rounded-xl border border-[#E1EAE5] bg-white flex items-center justify-between hover:border-[#DC4C4C] transition cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-red-50 text-[#DC4C4C] flex items-center justify-center">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#17231D]">Job Post Reported</h4>
                      <p className="text-[11px] text-[#718078]">Fake job listing • 3h ago</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#718078]" />
                </div>

                {/* Activity 3 */}
                <div
                  onClick={() => showToast('Ticket #849 marked as resolved')}
                  className="p-3.5 rounded-xl border border-[#E1EAE5] bg-white flex items-center justify-between hover:border-[#008C52] transition cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#17231D]">User Complaint</h4>
                      <p className="text-[11px] text-[#718078]">Resolved • 5h ago</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#718078]" />
                </div>

                {/* Activity 4 */}
                <div
                  onClick={() => showToast('TechNova Solutions license approved')}
                  className="p-3.5 rounded-xl border border-[#E1EAE5] bg-white flex items-center justify-between hover:border-[#008C52] transition cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#E7F6EE] text-[#008C52] flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#17231D]">Business Verification</h4>
                      <p className="text-[11px] text-[#718078]">TechNova Solutions • 6h ago</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#718078]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <BottomNavigation role="admin" />
      </ResponsiveContainer>
    </>
  );
};
