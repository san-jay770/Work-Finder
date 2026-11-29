import React, { useState } from 'react';
import {
  Settings,
  ShieldCheck,
  CheckCircle2,
  Lock,
  AlertTriangle,
  Save,
  Globe,
  Briefcase,
  FileText,
  Sliders,
  X,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { PlatformSettings } from '../../types/admin';

export const AdminSettingsPage: React.FC = () => {
  const { settings, updateSettings, recordAuditLog } = useAdmin();

  const [form, setForm] = useState<PlatformSettings>({ ...settings });
  const [activeTab, setActiveTab] = useState<'GENERAL' | 'JOBS' | 'VERIFICATION' | 'SECURITY'>('GENERAL');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    recordAuditLog('SETTINGS_UPDATED', 'SETTING', 'global_config', 'System Configuration', 'Updated platform policies');
    setToastMessage('Platform settings have been updated and synced successfully.');
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <AdminLayout title="Platform Configuration">
      <div className="space-y-6">
        {/* Toast */}
        {toastMessage && (
          <div className="p-4 rounded-xl bg-[#E7F6EE] border border-[#008C52] text-[#008C52] text-sm font-semibold flex items-center justify-between shadow-xs animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#008C52]" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)} className="text-[#008C52]">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">Platform Settings & Policies</h1>
            <p className="text-sm text-[#718078] mt-1">
              Configure system-wide rules, compliance requirements, security gates, and maintenance switches
            </p>
          </div>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-[#008C52] hover:bg-[#006B40] text-white text-sm font-semibold rounded-xl flex items-center gap-2 shadow-xs transition-colors self-start sm:self-auto"
          >
            <Save className="w-4 h-4" />
            <span>Save Settings</span>
          </button>
        </div>

        {/* Maintenance Mode Warning if active */}
        {form.maintenanceMode && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>
              MAINTENANCE MODE IS ENABLED. Public worker and owner portals will display maintenance notice: "
              {form.maintenanceMessage}".
            </span>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex items-center gap-3 border-b border-[#E1EAE5] pb-2">
          {(
            [
              { id: 'GENERAL', label: 'General & Support', icon: Globe },
              { id: 'JOBS', label: 'Job Rules & Expiry', icon: Briefcase },
              { id: 'VERIFICATION', label: 'Verification & Safety', icon: FileText },
              { id: 'SECURITY', label: 'Security & Maintenance', icon: Lock },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-2.5 text-xs font-bold relative transition-colors ${
                  isActive ? 'text-[#008C52]' : 'text-[#718078] hover:text-[#17231D]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {isActive && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#008C52] rounded-full" />}
              </button>
            );
          })}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="bg-white rounded-2xl border border-[#E1EAE5] shadow-xs p-6 space-y-6">
          {activeTab === 'GENERAL' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#17231D] border-b border-[#E1EAE5] pb-2">
                Brand & Public Contact Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#17231D] block mb-1">Platform Name</label>
                  <input
                    type="text"
                    value={form.platformName}
                    onChange={(e) => setForm({ ...form, platformName: e.target.value })}
                    className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#17231D] block mb-1">Default UI Language</label>
                  <select
                    value={form.defaultLanguage}
                    onChange={(e) => setForm({ ...form, defaultLanguage: e.target.value })}
                    className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                  >
                    <option value="English">English</option>
                    <option value="Tamil">Tamil (தமிழ்)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#17231D] block mb-1">Public Support Email</label>
                  <input
                    type="email"
                    value={form.supportEmail}
                    onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
                    className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#17231D] block mb-1">Toll-Free Support Line</label>
                  <input
                    type="text"
                    value={form.supportPhone}
                    onChange={(e) => setForm({ ...form, supportPhone: e.target.value })}
                    className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'JOBS' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#17231D] border-b border-[#E1EAE5] pb-2">
                Job Posting Lifecycles & Rules
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#17231D] block mb-1">
                    Default Job Post Expiry (Days)
                  </label>
                  <input
                    type="number"
                    value={form.defaultJobExpiryDays}
                    onChange={(e) => setForm({ ...form, defaultJobExpiryDays: parseInt(e.target.value) || 30 })}
                    className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                  />
                  <p className="text-[11px] text-[#718078] mt-1">
                    Unfilled job listings are automatically archived after this duration
                  </p>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#17231D] block mb-1">
                    Max Document Upload File Size (MB)
                  </label>
                  <input
                    type="number"
                    value={form.maxUploadSizeMb}
                    onChange={(e) => setForm({ ...form, maxUploadSizeMb: parseInt(e.target.value) || 10 })}
                    className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                  />
                  <p className="text-[11px] text-[#718078] mt-1">Applies to resumes, commercial licenses and photos</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'VERIFICATION' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#17231D] border-b border-[#E1EAE5] pb-2">
                Verification Requirements & Trust Policies
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  <div>
                    <h4 className="text-xs font-bold text-[#17231D]">Auto-Verify Local Tea Shops & Micro-Stores</h4>
                    <p className="text-[11px] text-[#718078] mt-0.5">
                      Grant temporary verified badge upon mobile OTP validation while awaiting documentation
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, autoVerifySmallBiz: !form.autoVerifySmallBiz })}
                  >
                    {form.autoVerifySmallBiz ? (
                      <ToggleRight className="w-8 h-8 text-[#008C52]" />
                    ) : (
                      <ToggleLeft className="w-8 h-8 text-gray-400" />
                    )}
                  </button>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#17231D] block mb-2">
                    Enforced Document Verification Checklist for Employers
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['FSSAI_LICENSE', 'GST_CERTIFICATE', 'SHOP_ESTABLISHMENT_ACT', 'COMMERCIAL_LEASE'].map(
                      (docType) => (
                        <span
                          key={docType}
                          className="px-3 py-1.5 bg-[#E7F6EE] text-[#008C52] text-xs font-bold rounded-xl border border-[#008C52]/20"
                        >
                          ✓ {docType.replace(/_/g, ' ')}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'SECURITY' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#17231D] border-b border-[#E1EAE5] pb-2">
                Security Controls & Kill-Switches
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  <div>
                    <h4 className="text-xs font-bold text-[#17231D]">Mandatory Two-Factor Authentication (MFA)</h4>
                    <p className="text-[11px] text-[#718078] mt-0.5">
                      Require all administrative staff to pass 6-digit OTP challenge upon login
                    </p>
                  </div>
                  <button type="button" onClick={() => setForm({ ...form, mfaEnforced: !form.mfaEnforced })}>
                    {form.mfaEnforced ? (
                      <ToggleRight className="w-8 h-8 text-[#008C52]" />
                    ) : (
                      <ToggleLeft className="w-8 h-8 text-gray-400" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-red-50/50 border border-red-200">
                  <div>
                    <h4 className="text-xs font-bold text-red-900">Platform Maintenance Mode</h4>
                    <p className="text-[11px] text-red-700 mt-0.5">
                      Halts public access and redirects workers and employers to the maintenance landing page
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, maintenanceMode: !form.maintenanceMode })}
                  >
                    {form.maintenanceMode ? (
                      <ToggleRight className="w-8 h-8 text-red-600" />
                    ) : (
                      <ToggleLeft className="w-8 h-8 text-gray-400" />
                    )}
                  </button>
                </div>

                {form.maintenanceMode && (
                  <div>
                    <label className="text-xs font-semibold text-[#17231D] block mb-1">
                      Maintenance Notice Message
                    </label>
                    <input
                      type="text"
                      value={form.maintenanceMessage}
                      onChange={(e) => setForm({ ...form, maintenanceMessage: e.target.value })}
                      className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                    />
                  </div>
                )}

                <div>
                  <label className="text-xs font-semibold text-[#17231D] block mb-1">
                    Admin Session Timeout (Hours)
                  </label>
                  <input
                    type="number"
                    value={form.sessionDurationHours}
                    onChange={(e) => setForm({ ...form, sessionDurationHours: parseInt(e.target.value) || 12 })}
                    className="w-full max-w-xs p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-[#E1EAE5] flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save & Apply Settings</span>
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};
