import React, { useState } from 'react';
import {
  FileCheck2,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  Calendar,
  User,
  Building2,
  Briefcase,
  Eye,
  X,
  Phone,
  Mail,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useJobs } from '../../context/JobContext';
import { JobApplication, ApplicationStatus } from '../../types';

export const AdminApplicationsPage: React.FC = () => {
  const { applications, allJobs } = useJobs();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedApp, setSelectedApp] = useState<JobApplication | null>(null);

  // Filter applications
  const filteredApps = applications.filter((app) => {
    const job = allJobs.find((j) => j.id === app.jobId);
    const jobTitle = job?.title || '';
    const businessName = job?.businessName || '';

    const matchesSearch =
      app.workerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalApplications = applications.length;
  const appliedCount = applications.filter((a) => a.status === 'APPLIED').length;
  const shortlistedCount = applications.filter((a) => a.status === 'SHORTLISTED').length;
  const interviewCount = applications.filter((a) => a.status === 'INTERVIEW').length;
  const selectedCount = applications.filter((a) => a.status === 'SELECTED').length;

  return (
    <AdminLayout title="Application Tracking">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">Platform Applications Audit</h1>
            <p className="text-sm text-[#718078] mt-1">
              Cross-platform audit of job applications, interviews, and worker hiring progressions
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Total Applied</span>
            <div className="text-2xl font-bold text-[#17231D] mt-2">{totalApplications}</div>
            <div className="text-xs text-[#718078] mt-1">Across all active jobs</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Shortlisted</span>
            <div className="text-2xl font-bold text-blue-600 mt-2">{shortlistedCount}</div>
            <div className="text-xs text-[#718078] mt-1">Under employer review</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Interviews Set</span>
            <div className="text-2xl font-bold text-amber-600 mt-2">{interviewCount}</div>
            <div className="text-xs text-[#718078] mt-1">Active interview stages</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Hired / Selected</span>
            <div className="text-2xl font-bold text-[#008C52] mt-2">{selectedCount}</div>
            <div className="text-xs text-[#718078] mt-1">Successful placements</div>
          </div>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-2xl p-4 border border-[#E1EAE5] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by worker name, application ID, or job title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-sm text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {['ALL', 'APPLIED', 'SHORTLISTED', 'INTERVIEW', 'SELECTED', 'REJECTED'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  statusFilter === st
                    ? 'bg-[#17231D] text-white shadow-xs'
                    : 'bg-[#F7FAF8] text-[#718078] hover:bg-[#E1EAE5]'
                }`}
              >
                {st.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Applications Table */}
        <div className="bg-white rounded-2xl border border-[#E1EAE5] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-[#17231D]">
              <thead className="bg-[#F7FAF8] text-xs font-semibold text-[#718078] uppercase tracking-wider border-b border-[#E1EAE5]">
                <tr>
                  <th className="px-6 py-4">App ID & Worker</th>
                  <th className="px-6 py-4">Target Job</th>
                  <th className="px-6 py-4">Employer</th>
                  <th className="px-6 py-4">Applied Date</th>
                  <th className="px-6 py-4">Hiring Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1EAE5]">
                {filteredApps.map((app) => {
                  const job = allJobs.find((j) => j.id === app.jobId);
                  return (
                    <tr key={app.id} className="hover:bg-[#F7FAF8]/80 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#E7F6EE] text-[#008C52] font-bold text-xs flex items-center justify-center">
                            {app.workerName.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold text-xs text-[#17231D]">{app.workerName}</div>
                            <div className="text-[11px] text-[#718078]">ID: {app.id}</div>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="font-medium text-xs text-[#17231D]">{job?.title || 'Job Listing'}</div>
                        <div className="text-[11px] text-[#718078]">{job?.employmentType || 'Part-Time'}</div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="text-xs font-medium text-[#17231D]">{job?.businessName || 'Business'}</div>
                        <div className="text-[11px] text-[#718078]">{job?.city || 'Tamil Nadu'}</div>
                      </td>

                      <td className="px-6 py-4 text-xs text-[#718078]">{app.appliedAt}</td>

                      <td className="px-6 py-4">
                        {app.status === 'APPLIED' && (
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">
                            Applied
                          </span>
                        )}
                        {app.status === 'SHORTLISTED' && (
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">
                            Shortlisted
                          </span>
                        )}
                        {app.status === 'INTERVIEW' && (
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">
                            Interview Scheduled
                          </span>
                        )}
                        {app.status === 'SELECTED' && (
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E7F6EE] text-[#008C52]">
                            Selected / Hired
                          </span>
                        )}
                        {app.status === 'REJECTED' && (
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700">
                            Rejected
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => setSelectedApp(app)}
                          className="px-3 py-1.5 bg-[#F1FAF5] hover:bg-[#E7F6EE] text-[#008C52] text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 inline-flex"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Audit
                        </button>
                      </td>
                    </tr>
                  );
                })}

                {filteredApps.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-[#718078] text-xs">
                      No applications match the search criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Application Audit Drawer */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-2xs flex justify-end">
          <div className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
            <div className="px-6 py-5 border-b border-[#E1EAE5] flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#008C52] uppercase tracking-wider">Application Dossier</span>
                <h2 className="text-xl font-bold text-[#17231D] mt-0.5">App #{selectedApp.id}</h2>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="w-8 h-8 rounded-lg hover:bg-[#F7FAF8] flex items-center justify-center text-[#718078]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Worker Profile */}
              <div className="p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#008C52] text-white font-bold flex items-center justify-center text-lg">
                    {selectedApp.workerName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-[#17231D]">{selectedApp.workerName}</h3>
                    <div className="text-xs text-[#718078] flex items-center gap-2 mt-0.5">
                      <Phone className="w-3.5 h-3.5" />
                      <span>{selectedApp.workerPhone || '+91 98401 *****'}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E1EAE5] text-xs space-y-1 text-[#718078]">
                  <div>
                    Worker ID: <span className="font-mono text-[#17231D]">{selectedApp.workerId}</span>
                  </div>
                  <div>
                    Submitted Date: <span className="text-[#17231D] font-medium">{selectedApp.appliedAt}</span>
                  </div>
                </div>
              </div>

              {/* Status Progression */}
              <div>
                <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider mb-3">Hiring Progression</h3>
                <div className="p-4 rounded-xl bg-white border border-[#E1EAE5] flex items-center justify-between">
                  <div>
                    <span className="text-xs text-[#718078]">Current Platform Status</span>
                    <div className="text-sm font-bold text-[#008C52] mt-0.5">{selectedApp.status}</div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#E7F6EE] text-[#008C52]">
                    Integrity: Verified
                  </span>
                </div>
              </div>

              {/* Worker Location & Notes */}
              {selectedApp.workerLocation && (
                <div>
                  <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider mb-2">Worker Location</h3>
                  <p className="text-xs text-[#17231D] p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] leading-relaxed">
                    {selectedApp.workerLocation}
                  </p>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-[#E1EAE5] bg-[#F7FAF8]">
              <button
                onClick={() => setSelectedApp(null)}
                className="w-full py-2.5 bg-white border border-[#E1EAE5] text-xs font-semibold text-[#17231D] rounded-xl hover:bg-[#F7FAF8]"
              >
                Close Audit View
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
