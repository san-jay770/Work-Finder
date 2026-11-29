import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Users,
  Store,
  Briefcase,
  FileCheck2,
  Calendar,
  Download,
  Filter,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';

export const AdminAnalyticsPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'7D' | '30D' | '90D' | '1Y'>('30D');

  return (
    <AdminLayout title="Analytics & Reports">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">Platform Analytics & Intelligence</h1>
            <p className="text-sm text-[#718078] mt-1">
              Real-time telemetry on worker adoption, employer job velocity, and hiring conversion
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Time range selector */}
            <div className="flex items-center bg-white p-1 rounded-xl border border-[#E1EAE5] shadow-2xs">
              {(['7D', '30D', '90D', '1Y'] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setTimeRange(r)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    timeRange === r
                      ? 'bg-[#17231D] text-white shadow-xs'
                      : 'text-[#718078] hover:text-[#17231D]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <button
              onClick={() => alert('Simulating export of analytics CSV data package...')}
              className="px-3.5 py-2 bg-white border border-[#E1EAE5] hover:bg-[#F7FAF8] text-[#17231D] text-xs font-semibold rounded-xl flex items-center gap-2 shadow-2xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Top 4 KPI Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Worker Registrations</span>
              <span className="text-xs font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-md flex items-center gap-0.5">
                <TrendingUp className="w-3 h-3" /> +18.4%
              </span>
            </div>
            <div className="text-2xl font-bold text-[#17231D] mt-2">1,248</div>
            <div className="text-xs text-[#718078] mt-1">62% Part-Time • 38% Full-Time</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Active Employers</span>
              <span className="text-xs font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-md flex items-center gap-0.5">
                <TrendingUp className="w-3 h-3" /> +12.1%
              </span>
            </div>
            <div className="text-2xl font-bold text-[#17231D] mt-2">342</div>
            <div className="text-xs text-[#718078] mt-1">84% Verification Rate</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Jobs Published</span>
              <span className="text-xs font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-md flex items-center gap-0.5">
                <TrendingUp className="w-3 h-3" /> +24.5%
              </span>
            </div>
            <div className="text-2xl font-bold text-[#17231D] mt-2">512</div>
            <div className="text-xs text-[#718078] mt-1">Quick Hire avg time: 14 mins</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Placements Made</span>
              <span className="text-xs font-bold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-md flex items-center gap-0.5">
                <TrendingUp className="w-3 h-3" /> +31.0%
              </span>
            </div>
            <div className="text-2xl font-bold text-[#008C52] mt-2">296</div>
            <div className="text-xs text-[#718078] mt-1">57.8% Applicant Conversion</div>
          </div>
        </div>

        {/* Charts & Distributions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Regional Adoption in Tamil Nadu */}
          <div className="bg-white rounded-2xl p-6 border border-[#E1EAE5] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#17231D]">Regional Distribution (Tamil Nadu)</h3>
                <p className="text-xs text-[#718078] mt-0.5">District cluster marketplace activity</p>
              </div>
              <MapPin className="w-4 h-4 text-[#008C52]" />
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-[#17231D]">Chennai Metropolitan Area</span>
                  <span className="text-[#008C52]">42% (524 jobs)</span>
                </div>
                <div className="w-full bg-[#F7FAF8] rounded-full h-2.5 overflow-hidden">
                  <div className="bg-[#008C52] h-full rounded-full" style={{ width: '42%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-[#17231D]">Coimbatore & Tiruppur</span>
                  <span className="text-[#008C52]">28% (349 jobs)</span>
                </div>
                <div className="w-full bg-[#F7FAF8] rounded-full h-2.5 overflow-hidden">
                  <div className="bg-[#13A66A] h-full rounded-full" style={{ width: '28%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-[#17231D]">Madurai District</span>
                  <span className="text-[#008C52]">18% (224 jobs)</span>
                </div>
                <div className="w-full bg-[#F7FAF8] rounded-full h-2.5 overflow-hidden">
                  <div className="bg-[#52c993] h-full rounded-full" style={{ width: '18%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-[#17231D]">Salem & Erode</span>
                  <span className="text-[#008C52]">12% (151 jobs)</span>
                </div>
                <div className="w-full bg-[#F7FAF8] rounded-full h-2.5 overflow-hidden">
                  <div className="bg-[#8ee0ba] h-full rounded-full" style={{ width: '12%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Hiring Speed & Velocity Metrics */}
          <div className="bg-white rounded-2xl p-6 border border-[#E1EAE5] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#17231D]">Platform Velocity & SLA Performance</h3>
                <p className="text-xs text-[#718078] mt-0.5">Average turn-around times across workflows</p>
              </div>
              <Clock className="w-4 h-4 text-[#008C52]" />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[11px] font-bold text-[#718078] uppercase">Quick Hire Response</span>
                <div className="text-2xl font-bold text-[#17231D] mt-1">14.2 min</div>
                <p className="text-[11px] text-[#008C52] mt-1 font-semibold">Fastest local shop match</p>
              </div>

              <div className="p-4 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[11px] font-bold text-[#718078] uppercase">Business Verification</span>
                <div className="text-2xl font-bold text-[#17231D] mt-1">3.4 hrs</div>
                <p className="text-[11px] text-[#008C52] mt-1 font-semibold">Well within 24hr SLA</p>
              </div>

              <div className="p-4 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[11px] font-bold text-[#718078] uppercase">Moderation Flag Rate</span>
                <div className="text-2xl font-bold text-amber-600 mt-1">0.8%</div>
                <p className="text-[11px] text-[#718078] mt-1">Low scam exposure</p>
              </div>

              <div className="p-4 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[11px] font-bold text-[#718078] uppercase">Worker Retention</span>
                <div className="text-2xl font-bold text-[#008C52] mt-1">82.4%</div>
                <p className="text-[11px] text-[#008C52] mt-1 font-semibold">30-day active workers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
