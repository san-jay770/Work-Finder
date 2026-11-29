import React, { useState } from 'react';
import {
  ScrollText,
  Search,
  Filter,
  Shield,
  Eye,
  Calendar,
  X,
  User,
  ArrowUpDown,
  Lock,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { AdminAuditLog, AuditTargetType } from '../../types/admin';

export const AdminAuditLogsPage: React.FC = () => {
  const { auditLogs } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [targetTypeFilter, setTargetTypeFilter] = useState<'ALL' | AuditTargetType>('ALL');
  const [selectedLog, setSelectedLog] = useState<AdminAuditLog | null>(null);

  const filteredLogs = auditLogs.filter((log) => {
    const matchesTarget = targetTypeFilter === 'ALL' || log.targetType === targetTypeFilter;
    const matchesSearch =
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.adminName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (log.targetName && log.targetName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (log.reason && log.reason.toLowerCase().includes(searchQuery.toLowerCase())) ||
      log.targetId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTarget && matchesSearch;
  });

  return (
    <AdminLayout title="Audit Trail">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">System Audit & Compliance Log</h1>
            <p className="text-sm text-[#718078] mt-1">
              Append-only tamper-evident ledger tracking every administrator action, suspension, and verification decision
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-gray-100 text-gray-700 text-xs font-semibold flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-gray-500" />
              <span>Immutable Ledger Active</span>
            </span>
          </div>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-2xl p-4 border border-[#E1EAE5] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search logs by action, admin, target, or reason..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-sm text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {(
              [
                'ALL',
                'USER',
                'BUSINESS',
                'JOB',
                'VERIFICATION',
                'REPORT',
                'CATEGORY',
                'AUTH',
                'SETTING',
              ] as const
            ).map((t) => (
              <button
                key={t}
                onClick={() => setTargetTypeFilter(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  targetTypeFilter === t
                    ? 'bg-[#17231D] text-white shadow-xs'
                    : 'bg-[#F7FAF8] text-[#718078] hover:bg-[#E1EAE5]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Audit Log Table */}
        <div className="bg-white rounded-2xl border border-[#E1EAE5] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-[#17231D]">
              <thead className="bg-[#F7FAF8] text-xs font-semibold text-[#718078] uppercase tracking-wider border-b border-[#E1EAE5]">
                <tr>
                  <th className="px-6 py-4">Timestamp</th>
                  <th className="px-6 py-4">Administrator</th>
                  <th className="px-6 py-4">Action Event</th>
                  <th className="px-6 py-4">Target Type & ID</th>
                  <th className="px-6 py-4">Justification / Reason</th>
                  <th className="px-6 py-4">IP Address</th>
                  <th className="px-6 py-4 text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1EAE5]">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-[#F7FAF8]/80 transition-colors">
                    <td className="px-6 py-4 text-xs font-mono text-[#718078] whitespace-nowrap">{log.createdAt}</td>

                    <td className="px-6 py-4">
                      <div className="font-semibold text-xs text-[#17231D]">{log.adminName}</div>
                      <div className="text-[11px] text-[#718078] font-mono">{log.adminUserId}</div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="font-bold text-xs text-[#008C52] bg-[#F1FAF5] px-2.5 py-1 rounded-md">
                        {log.action}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-xs">
                      <div className="font-semibold text-[#17231D]">{log.targetName || log.targetId}</div>
                      <div className="text-[11px] text-[#718078]">
                        Type: <span className="font-semibold">{log.targetType}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-xs text-[#718078] max-w-xs truncate">
                      {log.reason || '—'}
                    </td>

                    <td className="px-6 py-4 text-xs font-mono text-[#718078]">{log.ipAddress || '127.0.0.1'}</td>

                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedLog(log)}
                        className="px-2.5 py-1 bg-[#F1FAF5] hover:bg-[#E7F6EE] text-[#008C52] text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Details
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredLogs.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-[#718078] text-xs">
                      No audit log records match the filter criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Log Inspection Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E1EAE5] pb-3">
              <div>
                <span className="text-xs font-bold text-[#008C52] uppercase tracking-wider">Audit Log Record</span>
                <h3 className="font-bold text-base text-[#17231D] mt-0.5">Event #{selectedLog.id}</h3>
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-center justify-between">
                <span className="text-[#718078]">Action Code</span>
                <span className="font-bold text-[#008C52] text-sm">{selectedLog.action}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  <span className="text-[#718078] block">Admin User</span>
                  <span className="font-bold text-[#17231D] mt-1 block">{selectedLog.adminName}</span>
                  <span className="text-[10px] text-[#718078] font-mono">{selectedLog.adminUserId}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                  <span className="text-[#718078] block">Client IP Address</span>
                  <span className="font-mono font-bold text-[#17231D] mt-1 block">
                    {selectedLog.ipAddress || '127.0.0.1'}
                  </span>
                  <span className="text-[10px] text-[#718078]">Antigravity Authenticated</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                <span className="text-[#718078] block">Target Entity</span>
                <span className="font-bold text-[#17231D] text-sm mt-0.5 block">
                  {selectedLog.targetName || selectedLog.targetId}
                </span>
                <span className="text-[11px] text-[#718078]">
                  Entity Type: {selectedLog.targetType} • ID: {selectedLog.targetId}
                </span>
              </div>

              <div>
                <span className="text-[#718078] font-semibold block mb-1">Administrative Justification</span>
                <p className="p-3 rounded-xl bg-white border border-[#E1EAE5] text-[#17231D] leading-relaxed">
                  {selectedLog.reason || 'Routine administrative action executed with authorization.'}
                </p>
              </div>

              <div className="text-[11px] text-[#718078] pt-1">Timestamp: {selectedLog.createdAt} (IST)</div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setSelectedLog(null)}
                className="w-full py-2.5 bg-[#17231D] hover:bg-black text-white font-bold text-xs rounded-xl transition-colors"
              >
                Close Audit Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
