import React, { useState } from 'react';
import {
  LayoutDashboard,
  ShieldCheck,
  Briefcase,
  Users,
  AlertTriangle,
  FileText,
  CheckCircle,
  XCircle,
  Building2,
  Lock,
  Search,
  Filter,
  LogOut,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';

interface VerificationRequest {
  id: string;
  businessName: string;
  category: string;
  city: string;
  docType: string;
  submittedAt: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

interface ModerationJob {
  id: string;
  title: string;
  business: string;
  pay: string;
  city: string;
  status: 'ACTIVE' | 'FLAGGED' | 'PAUSED';
  riskScore: 'LOW' | 'MEDIUM' | 'HIGH';
}

export default function AdminApp() {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'verifications' | 'moderation' | 'workers' | 'reports' | 'audit'
  >('overview');

  const [verifications, setVerifications] = useState<VerificationRequest[]>([
    {
      id: 'v-01',
      businessName: 'Murugan Tea Stall & Evening Snacks',
      category: 'Tea Shop',
      city: 'Rasipuram, Namakkal',
      docType: 'FSSAI License #22421000192',
      submittedAt: 'Today, 10:15 AM',
      status: 'PENDING',
    },
    {
      id: 'v-02',
      businessName: 'Sri Venkateswara Supermarket',
      category: 'Supermarket',
      city: 'Rasipuram, Namakkal',
      docType: 'GSTIN 33AAACR1234F1Z8',
      submittedAt: 'Yesterday',
      status: 'APPROVED',
    },
    {
      id: 'v-03',
      businessName: 'Salem Express Logistics Hub',
      category: 'Delivery Logistics',
      city: 'Salem, Tamil Nadu',
      docType: 'Udyam MSME Registration UDYAM-TN-24-001928',
      submittedAt: '2 days ago',
      status: 'APPROVED',
    },
  ]);

  const [jobs, setJobs] = useState<ModerationJob[]>([
    {
      id: 'j-01',
      title: 'Tea Shop Assistant & Evening Service',
      business: 'Murugan Tea Stall',
      pay: '₹350 / day',
      city: 'Rasipuram',
      status: 'ACTIVE',
      riskScore: 'LOW',
    },
    {
      id: 'j-02',
      title: 'Senior React Native / Mobile Architect',
      business: 'Nexus Digital Cloud Solutions',
      pay: '₹7.5 - ₹12 LPA',
      city: 'Chennai',
      status: 'ACTIVE',
      riskScore: 'LOW',
    },
    {
      id: 'j-03',
      title: 'Part-Time Typing / Processing (Deposit Required)',
      business: 'Suspicious Agency',
      pay: '₹2,000 / day',
      city: 'Remote',
      status: 'FLAGGED',
      riskScore: 'HIGH',
    },
  ]);

  const handleVerify = (id: string, newStatus: 'APPROVED' | 'REJECTED') => {
    setVerifications((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: newStatus } : v))
    );
  };

  const handleModerateJob = (id: string, newStatus: 'ACTIVE' | 'FLAGGED' | 'PAUSED') => {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, status: newStatus } : j))
    );
  };

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between">
        <div>
          {/* Logo */}
          <div className="h-16 flex items-center px-6 border-b border-gray-200 gap-3">
            <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center text-white font-extrabold text-lg">
              W
            </div>
            <div>
              <span className="font-bold text-gray-900 text-lg tracking-tight">WorkApp</span>
              <span className="ml-1 text-xs px-2 py-0.5 bg-gray-100 text-gray-600 font-semibold rounded">
                Admin
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {[
              { id: 'overview', label: 'Overview & Metrics', icon: LayoutDashboard },
              { id: 'verifications', label: 'Business Verification', icon: ShieldCheck, badge: '1' },
              { id: 'moderation', label: 'Job Moderation', icon: Briefcase, badge: '1 Flag' },
              { id: 'workers', label: 'Worker Directory', icon: Users },
              { id: 'reports', label: 'Fraud & Safety', icon: AlertTriangle },
              { id: 'audit', label: 'Audit Logs & RBAC', icon: FileText },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-green-50 text-green-800 font-semibold'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-green-600' : 'text-gray-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                        item.badge.includes('Flag')
                          ? 'bg-red-100 text-red-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Current Operator Profile */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm">
              SA
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-gray-900 truncate">Super Administrator</p>
              <p className="text-xs text-gray-500 truncate">MFA Session: Secure</p>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold text-gray-900 capitalize">
              {activeTab === 'overview'
                ? 'Operations & Trust Dashboard'
                : activeTab.replace('-', ' ')}
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Production Cluster
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-xs text-gray-500">
              Zero Application Fee Charter: <span className="font-semibold text-green-700">Enforced</span>
            </div>
          </div>
        </header>

        {/* Tab Content */}
        <div className="p-8 max-w-7xl w-full mx-auto space-y-6">
          {activeTab === 'overview' && (
            <>
              {/* Stat Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Registered Workers</p>
                  <p className="text-3xl font-extrabold text-gray-900 mt-2">4,892</p>
                  <p className="text-xs text-green-600 font-semibold mt-1">↑ +184 this week</p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Verified Shops & Firms</p>
                  <p className="text-3xl font-extrabold text-gray-900 mt-2">312</p>
                  <p className="text-xs text-gray-500 mt-1">Rasipuram, Salem, Chennai</p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Active Openings</p>
                  <p className="text-3xl font-extrabold text-green-600 mt-2">1,148</p>
                  <p className="text-xs text-gray-500 mt-1">Daily shifts + full-time</p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Pending Verification</p>
                  <p className="text-3xl font-extrabold text-amber-600 mt-2">1</p>
                  <p className="text-xs text-amber-700 font-semibold mt-1">Requires review</p>
                </div>
              </div>

              {/* Verification Queue Preview */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold text-gray-900">Recent Verification Requests</h2>
                  <button
                    onClick={() => setActiveTab('verifications')}
                    className="text-sm font-semibold text-green-600 hover:text-green-700"
                  >
                    View All Queue →
                  </button>
                </div>

                <div className="divide-y divide-gray-100">
                  {verifications.map((v) => (
                    <div key={v.id} className="py-3.5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Building2 className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-bold text-gray-900">{v.businessName}</p>
                          <p className="text-xs text-gray-500">
                            {v.category} • {v.city} • <span className="font-mono">{v.docType}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {v.status === 'PENDING' ? (
                          <>
                            <button
                              onClick={() => handleVerify(v.id, 'APPROVED')}
                              className="px-3 py-1 bg-green-600 text-white rounded-md text-xs font-semibold hover:bg-green-700"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleVerify(v.id, 'REJECTED')}
                              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-semibold hover:bg-gray-200"
                            >
                              Reject
                            </button>
                          </>
                        ) : (
                          <span
                            className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                              v.status === 'APPROVED'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {v.status}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'verifications' && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4">
              <h2 className="text-base font-bold text-gray-900">Employer & Business Verification Queue</h2>
              <p className="text-sm text-gray-500">
                Small shops (tea stalls, bakeries) are verified via FSSAI or Trade bills. Corporate firms provide GSTIN and corporate incorporation.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-600">
                  <thead className="bg-gray-50 text-xs uppercase font-bold text-gray-500">
                    <tr>
                      <th className="py-3 px-4">Business Name</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4">Document Type</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {verifications.map((v) => (
                      <tr key={v.id} className="hover:bg-gray-50">
                        <td className="py-3 px-4 font-semibold text-gray-900">{v.businessName}</td>
                        <td className="py-3 px-4">{v.category}</td>
                        <td className="py-3 px-4">{v.city}</td>
                        <td className="py-3 px-4 font-mono text-xs text-gray-700">{v.docType}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-bold ${
                              v.status === 'APPROVED'
                                ? 'bg-green-100 text-green-800'
                                : v.status === 'PENDING'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {v.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            onClick={() => handleVerify(v.id, 'APPROVED')}
                            className="text-xs text-green-700 hover:underline font-bold"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleVerify(v.id, 'REJECTED')}
                            className="text-xs text-red-600 hover:underline font-bold"
                          >
                            Reject
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'moderation' && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4">
              <h2 className="text-base font-bold text-gray-900">Job Moderation & Anti-Fraud Scanner</h2>
              <p className="text-sm text-gray-500">
                Detects suspicious postings asking for registration fees, unverified remote typing jobs, or illegal minor hours.
              </p>

              <div className="space-y-3">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className={`p-4 rounded-lg border flex items-center justify-between ${
                      job.riskScore === 'HIGH'
                        ? 'border-red-200 bg-red-50'
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900">{job.title}</span>
                        {job.riskScore === 'HIGH' && (
                          <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-red-600 text-white">
                            High Risk: Deposit Mentioned
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {job.business} • {job.city} • Pay: {job.pay} • Status: {job.status}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {job.status === 'FLAGGED' ? (
                        <button
                          onClick={() => handleModerateJob(job.id, 'PAUSED')}
                          className="px-3 py-1.5 bg-red-600 text-white rounded-md text-xs font-bold hover:bg-red-700"
                        >
                          Suspend Job & Ban Poster
                        </button>
                      ) : (
                        <button
                          onClick={() => handleModerateJob(job.id, 'FLAGGED')}
                          className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-md text-xs font-semibold hover:bg-gray-200"
                        >
                          Flag for Review
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4">
              <h2 className="text-base font-bold text-gray-900">Trust & Worker Protection</h2>
              <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                <p className="text-sm font-semibold text-emerald-900">Platform Security Policy</p>
                <p className="text-xs text-emerald-700 mt-1">
                  100% Free Applications for Workers. Automated keyword scanner prevents posting jobs that demand fees, deposits, or training charges.
                </p>
              </div>
              <p className="text-xs text-gray-500">No unresolved user safety reports at this time.</p>
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4">
              <h2 className="text-base font-bold text-gray-900">Immutable Audit Trail (PostgreSQL audit_logs)</h2>
              <div className="font-mono text-xs bg-gray-900 text-emerald-400 p-4 rounded-lg space-y-2 overflow-x-auto">
                <p>[2026-11-14T09:30:12Z] AUTH_MFA_SUCCESS: user=admin@workapp.io ip=127.0.0.1 action=ADMIN_LOGIN</p>
                <p>[2026-11-14T09:35:45Z] BIZ_VERIFY_APPROVE: business=biz-rasipuram-supermarket doc=GSTIN</p>
                <p>[2026-11-14T09:42:19Z] FRAUD_SCANNER_TRIGGER: flagged_keyword="Deposit Required" job_id=j-03</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
