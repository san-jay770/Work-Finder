import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Users,
  CheckCircle2,
  Lock,
  KeyRound,
  FileCheck2,
  AlertOctagon,
  BarChart3,
  HelpCircle,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { AdminRoleDefinition, AdminRoleType } from '../../types/admin';

export const AdminRolesPage: React.FC = () => {
  const { roles } = useAdmin();
  const [selectedRole, setSelectedRole] = useState<AdminRoleDefinition>(roles[0]);

  const allSystemPermissions = [
    { code: 'manage_workers', label: 'Suspend / Restore Worker Accounts', group: 'Users' },
    { code: 'manage_owners', label: 'Suspend / Restore Owner Accounts', group: 'Users' },
    { code: 'verify_businesses', label: 'Review & Verify Commercial Registrations', group: 'Verification' },
    { code: 'request_documents', label: 'Request Missing Verification Proofs', group: 'Verification' },
    { code: 'moderate_jobs', label: 'Approve, Pause or Remove Flagged Job Listings', group: 'Moderation' },
    { code: 'investigate_reports', label: 'Resolve Scam & Upfront Fee Complaints', group: 'Moderation' },
    { code: 'manage_categories', label: 'Add & Edit Marketplace Taxonomies', group: 'Platform Settings' },
    { code: 'manage_skills', label: 'Add & Edit Skills Directory', group: 'Platform Settings' },
    { code: 'broadcast_announcements', label: 'Publish Platform System Broadcasts', group: 'Communications' },
    { code: 'view_analytics', label: 'View Platform Conversion & Telemetry', group: 'Analytics' },
    { code: 'export_data', label: 'Export Aggregated Compliance Data', group: 'Analytics' },
    { code: 'manage_admins', label: 'Create & Assign Administrator Roles', group: 'Super Admin' },
    { code: 'system_settings', label: 'Configure Maintenance Mode & Security Rules', group: 'Super Admin' },
    { code: 'view_audit_trail', label: 'Audit Tamper-Evident Admin Logs', group: 'Security' },
  ];

  return (
    <AdminLayout title="Roles & Permissions">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">Role-Based Access Control (RBAC)</h1>
            <p className="text-sm text-[#718078] mt-1">
              Enforce least-privilege security policies across administrative roles and audit delegations
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-[#E7F6EE] text-[#008C52] text-xs font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>5 Standard Roles Defined</span>
            </span>
          </div>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {roles.map((r) => {
            const isSelected = selectedRole.id === r.id;
            return (
              <div
                key={r.id}
                onClick={() => setSelectedRole(r)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-white border-[#008C52] shadow-md ring-1 ring-[#008C52]'
                    : 'bg-white border-[#E1EAE5] hover:border-[#008C52]/50 hover:bg-[#F7FAF8]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#F1FAF5] text-[#008C52] flex items-center justify-center font-bold">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#718078]">{r.assignedAdminCount} staff</span>
                </div>
                <h3 className="font-bold text-sm text-[#17231D]">{r.name}</h3>
                <p className="text-[11px] text-[#718078] mt-1 line-clamp-2">{r.description}</p>
              </div>
            );
          })}
        </div>

        {/* Detailed Permission Matrix for Selected Role */}
        <div className="bg-white rounded-2xl border border-[#E1EAE5] shadow-xs overflow-hidden">
          <div className="p-6 border-b border-[#E1EAE5] bg-[#F7FAF8] flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-[#008C52] uppercase tracking-wider">Role Matrix</span>
              <h2 className="text-xl font-bold text-[#17231D] mt-0.5">{selectedRole.name}</h2>
              <p className="text-xs text-[#718078] mt-1">{selectedRole.description}</p>
            </div>
            <div className="text-right">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#E7F6EE] text-[#008C52]">
                {selectedRole.permissions.includes('*')
                  ? 'All Permissions Granted (*)'
                  : `${selectedRole.permissions.length} Permissions Active`}
              </span>
            </div>
          </div>

          <div className="p-6">
            <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider mb-4">
              Authorized System Capabilities
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {allSystemPermissions.map((perm) => {
                const isGranted =
                  selectedRole.permissions.includes('*') || selectedRole.permissions.includes(perm.code);
                return (
                  <div
                    key={perm.code}
                    className={`p-3.5 rounded-xl border flex items-start gap-3 transition-colors ${
                      isGranted ? 'bg-white border-[#008C52]/30 shadow-2xs' : 'bg-gray-50 border-gray-200 opacity-60'
                    }`}
                  >
                    <div className="mt-0.5">
                      {isGranted ? (
                        <CheckCircle2 className="w-4 h-4 text-[#008C52]" />
                      ) : (
                        <Lock className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#17231D] block">{perm.label}</span>
                      <span className="text-[10px] text-[#718078] font-mono mt-0.5 block">
                        scope: {perm.code} ({perm.group})
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
