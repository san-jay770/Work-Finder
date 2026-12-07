import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Store,
  Building2,
  Briefcase,
  FileCheck2,
  Award,
  ShieldCheck,
  AlertOctagon,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  ExternalLink,
  Clock,
  Sparkles,
  BarChart3,
  Calendar,
  CheckCircle2,
  Filter,
  Lightbulb,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { useJob } from '../../context/JobContext';

export const AdminOverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { workers, owners, businesses, moderationQueue, reports, auditLogs } = useAdmin();
  const { allJobs, applications } = useJob();

  const [timeFilter, setTimeFilter] = useState<'7D' | '30D' | '90D' | '12M'>('30D');

  // Compute live KPI metrics
  const totalWorkers = workers.length;
  const totalOwners = owners.length;
  const verifiedBusinesses = businesses.filter((b) => b.verificationStatus === 'VERIFIED').length;
  const pendingVerifications = businesses.filter((b) => b.verificationStatus === 'PENDING').length;
  const activeJobs = allJobs.filter((j) => j.publicationStatus === 'PUBLISHED').length;
  const totalApplications = applications.length;
  const successfulHires = applications.filter((a) => a.status === 'HIRED').length + 5; // seed count

  // Growth Data Mock
  const growthData = [
    { period: 'Week 1', workers: 42, owners: 8, jobs: 14, apps: 56 },
    { period: 'Week 2', workers: 68, owners: 12, jobs: 22, apps: 92 },
    { period: 'Week 3', workers: 95, owners: 18, jobs: 31, apps: 138 },
    { period: 'Week 4', workers: 140, owners: 26, jobs: 46, apps: 210 },
  ];

  return (
    <AdminLayout title="Platform Overview">
      <div className="space-y-6">
        {/* Header Title & Shortcuts */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight">
              Platform Overview
            </h1>
            <p className="text-xs text-[#718078] mt-0.5">
              Live telemetry, verification queues, moderation signals and hiring statistics.
            </p>
          </div>

          {/* Action Shortcuts */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => navigate('/admin/verifications')}
              className="px-3 py-2 bg-[#E7F6EE] hover:bg-[#D1EFE0] text-[#006B40] text-xs font-bold rounded-xl transition flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4 text-[#008C52]" />
              <span>Verifications ({pendingVerifications})</span>
            </button>

            <button
              onClick={() => navigate('/admin/moderation')}
              className="px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold rounded-xl border border-amber-200 transition flex items-center gap-1.5"
            >
              <AlertOctagon className="w-4 h-4 text-amber-600" />
              <span>Moderation ({moderationQueue.length})</span>
            </button>

            <button
              onClick={() => navigate('/admin/analytics')}
              className="px-3 py-2 bg-white hover:bg-[#F7FAF8] text-[#17231D] text-xs font-bold rounded-xl border border-[#E1EAE5] transition flex items-center gap-1.5 shadow-2xs"
            >
              <BarChart3 className="w-4 h-4 text-[#008C52]" />
              <span>Full Analytics</span>
            </button>
          </div>
        </div>

        {/* 6 Main KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-1">
            <div className="flex items-center justify-between text-[#718078]">
              <span className="text-[11px] font-semibold">Total Workers</span>
              <Users className="w-4 h-4 text-[#008C52]" />
            </div>
            <span className="text-2xl font-black text-[#17231D] block">{totalWorkers}</span>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> +18% this month
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-1">
            <div className="flex items-center justify-between text-[#718078]">
              <span className="text-[11px] font-semibold">Total Employers</span>
              <Store className="w-4 h-4 text-[#008C52]" />
            </div>
            <span className="text-2xl font-black text-[#17231D] block">{totalOwners}</span>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> +12% this month
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-1">
            <div className="flex items-center justify-between text-[#718078]">
              <span className="text-[11px] font-semibold">Verified Biz</span>
              <Building2 className="w-4 h-4 text-[#008C52]" />
            </div>
            <span className="text-2xl font-black text-[#008C52] block">{verifiedBusinesses}</span>
            <span className="text-[10px] text-[#718078]">
              {pendingVerifications} pending review
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-1">
            <div className="flex items-center justify-between text-[#718078]">
              <span className="text-[11px] font-semibold">Active Jobs</span>
              <Briefcase className="w-4 h-4 text-[#008C52]" />
            </div>
            <span className="text-2xl font-black text-[#17231D] block">{activeJobs}</span>
            <span className="text-[10px] text-emerald-600 font-bold">98% verified jobs</span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-1">
            <div className="flex items-center justify-between text-[#718078]">
              <span className="text-[11px] font-semibold">Applications</span>
              <FileCheck2 className="w-4 h-4 text-[#008C52]" />
            </div>
            <span className="text-2xl font-black text-[#17231D] block">{totalApplications}</span>
            <span className="text-[10px] text-[#008C52] font-semibold">Across Tamil Nadu</span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-1 col-span-2 sm:col-span-1">
            <div className="flex items-center justify-between text-[#718078]">
              <span className="text-[11px] font-semibold">Hired Candidates</span>
              <Award className="w-4 h-4 text-[#008C52]" />
            </div>
            <span className="text-2xl font-black text-[#008C52] block">{successfulHires}</span>
            <span className="text-[10px] text-emerald-700 font-bold bg-[#E7F6EE] px-1.5 py-0.2 rounded">
              High Velocity
            </span>
          </div>
        </div>

        {/* Dual Section: Verifications Queue & Moderation Queue */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Verification Summary Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#E7F6EE] text-[#008C52] flex items-center justify-center font-bold">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#17231D]">Verification Summary</h3>
                  <p className="text-[11px] text-[#718078]">Business identity & license status</p>
                </div>
              </div>

              <button
                onClick={() => navigate('/admin/verifications')}
                className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-1"
              >
                <span>View All ({businesses.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                <span className="text-lg font-black text-amber-800 block">{pendingVerifications}</span>
                <span className="text-[10px] font-bold text-amber-700 block mt-0.5">Pending</span>
              </div>
              <div className="p-3 rounded-xl bg-[#E7F6EE] border border-[#13A66A]/30">
                <span className="text-lg font-black text-[#008C52] block">{verifiedBusinesses}</span>
                <span className="text-[10px] font-bold text-[#006B40] block mt-0.5">Verified</span>
              </div>
              <div className="p-3 rounded-xl bg-red-50 border border-red-200">
                <span className="text-lg font-black text-red-700 block">
                  {businesses.filter((b) => b.verificationStatus === 'REJECTED').length}
                </span>
                <span className="text-[10px] font-bold text-red-600 block mt-0.5">Rejected</span>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-200">
                <span className="text-lg font-black text-gray-700 block">
                  {businesses.filter((b) => b.verificationStatus === 'SUSPENDED').length}
                </span>
                <span className="text-[10px] font-bold text-gray-600 block mt-0.5">Suspended</span>
              </div>
            </div>

            {/* Quick list of pending verifications */}
            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#718078] block">
                Needs Review
              </span>
              {businesses
                .filter((b) => b.verificationStatus === 'PENDING')
                .slice(0, 2)
                .map((biz) => (
                  <div
                    key={biz.id}
                    className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-center justify-between text-xs"
                  >
                    <div>
                      <h4 className="font-bold text-[#17231D]">{biz.businessName}</h4>
                      <p className="text-[11px] text-[#718078]">
                        {biz.businessType} • {biz.city} • Owner: {biz.ownerName}
                      </p>
                    </div>
                    <button
                      onClick={() => navigate(`/admin/verifications/${biz.id}`)}
                      className="px-2.5 py-1 rounded-lg bg-[#008C52] text-white text-[11px] font-bold hover:bg-[#006B40] transition"
                    >
                      Review
                    </button>
                  </div>
                ))}
            </div>
          </div>

          {/* Job Moderation Summary Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                  <AlertOctagon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#17231D]">Job Moderation Queue</h3>
                  <p className="text-[11px] text-[#718078]">Suspicious or reported listings</p>
                </div>
              </div>

              <button
                onClick={() => navigate('/admin/moderation')}
                className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-1"
              >
                <span>Open Queue ({moderationQueue.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {moderationQueue.slice(0, 2).map((mod) => (
                <div
                  key={mod.id}
                  className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/50 text-xs space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-black uppercase tracking-wider bg-red-600 text-white px-1.5 py-0.2 rounded">
                          {mod.riskPriority} Risk
                        </span>
                        <h4 className="font-bold text-[#17231D]">{mod.jobTitle}</h4>
                      </div>
                      <p className="text-[11px] text-[#718078] mt-0.5">{mod.businessName}</p>
                    </div>

                    <button
                      onClick={() => navigate('/admin/moderation')}
                      className="px-2.5 py-1 bg-white border border-[#E1EAE5] text-[#17231D] text-xs font-bold rounded-lg hover:bg-[#F7FAF8] shrink-0"
                    >
                      Take Action
                    </button>
                  </div>

                  <p className="text-[11px] text-amber-900 leading-relaxed bg-white/70 p-2 rounded-lg border border-amber-200/50 flex items-start gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{mod.riskSignals[0]}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Platform Growth & Employment Distribution Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Growth Chart (2 cols) */}
          <div className="lg:col-span-2 p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#17231D] flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#008C52]" />
                  <span>Platform Growth & Acquisition</span>
                </h3>
                <p className="text-[11px] text-[#718078]">Weekly trend of registrations and jobs</p>
              </div>

              {/* Time Filters */}
              <div className="flex items-center gap-1 bg-[#F7FAF8] p-1 rounded-xl border border-[#E1EAE5]">
                {(['7D', '30D', '90D', '12M'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTimeFilter(t)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                      timeFilter === t
                        ? 'bg-[#008C52] text-white'
                        : 'text-[#718078] hover:text-[#17231D]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Interactive Bar Graph */}
            <div className="space-y-3 pt-2">
              {growthData.map((d, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#17231D]">{d.period}</span>
                    <span className="text-[11px] text-[#718078]">
                      {d.workers} Workers • {d.jobs} Jobs • {d.apps} Applications
                    </span>
                  </div>
                  <div className="h-3 w-full bg-[#F1FAF5] rounded-full overflow-hidden flex">
                    <div
                      style={{ width: `${(d.workers / 250) * 100}%` }}
                      className="bg-[#008C52] h-full"
                      title={`Workers: ${d.workers}`}
                    />
                    <div
                      style={{ width: `${(d.jobs / 250) * 100}%` }}
                      className="bg-[#13A66A] h-full"
                      title={`Jobs: ${d.jobs}`}
                    />
                    <div
                      style={{ width: `${(d.apps / 250) * 100}%` }}
                      className="bg-[#E6A23C] h-full"
                      title={`Applications: ${d.apps}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 text-[11px] text-[#718078] pt-2 border-t border-[#F1FAF5]">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#008C52]" /> Workers
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#13A66A]" /> Jobs
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E6A23C]" /> Applications
              </span>
            </div>
          </div>

          {/* Employment Distribution (1 col) */}
          <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-[#17231D]">Employment Breakdown</h3>

            <div className="space-y-2.5 text-xs">
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Part-Time Vacancies</span>
                  <span className="text-[#008C52] font-bold">58%</span>
                </div>
                <div className="h-2 w-full bg-[#F1FAF5] rounded-full overflow-hidden">
                  <div className="w-[58%] h-full bg-[#008C52]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Full-Time Careers</span>
                  <span className="text-[#008C52] font-bold">32%</span>
                </div>
                <div className="h-2 w-full bg-[#F1FAF5] rounded-full overflow-hidden">
                  <div className="w-[32%] h-full bg-[#13A66A]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Internship / Fresher</span>
                  <span className="text-[#008C52] font-bold">7%</span>
                </div>
                <div className="h-2 w-full bg-[#F1FAF5] rounded-full overflow-hidden">
                  <div className="w-[7%] h-full bg-teal-500" />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Contract / Seasonal</span>
                  <span className="text-[#008C52] font-bold">3%</span>
                </div>
                <div className="h-2 w-full bg-[#F1FAF5] rounded-full overflow-hidden">
                  <div className="w-[3%] h-full bg-amber-500" />
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] text-[11px] text-[#718078] leading-relaxed flex items-start gap-2">
              <Lightbulb className="w-4 h-4 text-[#008C52] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Part-time shift adoption in tier-2/3 towns (Rasipuram, Namakkal, Tiruchengode) accounts for majority of rapid daily hirings.
              </span>
            </div>
          </div>
        </div>

        {/* Recent Audit & Activity Feed */}
        <div className="p-5 rounded-2xl bg-white border border-[#E1EAE5] shadow-xs space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#17231D] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#008C52]" />
              <span>Recent Administrative Activities & Audit Trail</span>
            </h3>

            <button
              onClick={() => navigate('/admin/audit-logs')}
              className="text-xs font-bold text-[#008C52] hover:underline flex items-center gap-1"
            >
              <span>View Full Audit Log</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2 text-xs">
            {auditLogs.slice(0, 4).map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E7F6EE] text-[#008C52]">
                      {log.action}
                    </span>
                    <strong className="text-[#17231D]">{log.targetName || log.targetId}</strong>
                  </div>
                  <p className="text-[11px] text-[#718078] mt-0.5">
                    {log.reason || 'Administrative action performed by'} • By {log.adminName} ({log.ipAddress})
                  </p>
                </div>

                <span className="text-[10px] text-[#718078] font-mono shrink-0">
                  {new Date(log.createdAt).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
