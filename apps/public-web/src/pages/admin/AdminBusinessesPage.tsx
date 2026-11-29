import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  Building2,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  AlertTriangle,
  Store,
  MapPin,
  FileText,
  ExternalLink,
  ChevronRight,
  Eye,
  ShieldCheck,
  Briefcase,
  Users,
  X,
  Download,
  AlertCircle,
  FileCheck,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { ManagedBusiness } from '../../types/admin';

export const AdminBusinessesPage: React.FC = () => {
  const navigate = useNavigate();
  const { businessId } = useParams<{ businessId?: string }>();
  const { businesses, approveBusinessVerification, rejectBusinessVerification } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'VERIFIED' | 'PENDING' | 'REJECTED' | 'SUSPENDED'>('ALL');
  const [selectedBusiness, setSelectedBusiness] = useState<ManagedBusiness | null>(() => {
    if (businessId) {
      return businesses.find((b) => b.id === businessId) || null;
    }
    return null;
  });

  const [documentViewerFile, setDocumentViewerFile] = useState<{
    name: string;
    type: string;
    size: string;
    status: string;
  } | null>(null);

  // Filtered businesses
  const filteredBusinesses = businesses.filter((b) => {
    const matchesSearch =
      b.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || b.verificationStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalBusinesses = businesses.length;
  const verifiedCount = businesses.filter((b) => b.verificationStatus === 'VERIFIED').length;
  const pendingCount = businesses.filter((b) => b.verificationStatus === 'PENDING').length;
  const suspendedCount = businesses.filter((b) => b.verificationStatus === 'SUSPENDED').length;

  return (
    <AdminLayout title="Business Management">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">Business Directory</h1>
            <p className="text-sm text-[#718078] mt-1">
              Manage enterprise employers, local shops, multi-branch establishments, and credentials
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/admin/verifications"
              className="px-4 py-2 bg-[#008C52] hover:bg-[#006B40] text-white text-sm font-semibold rounded-xl flex items-center gap-2 shadow-xs transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Review Verifications ({pendingCount})</span>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Total Registered</span>
              <div className="w-8 h-8 rounded-lg bg-[#F1FAF5] text-[#008C52] flex items-center justify-center">
                <Building2 className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-[#17231D] mt-2">{totalBusinesses}</div>
            <div className="text-xs text-[#718078] mt-1">Across 4 key districts</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Verified</span>
              <div className="w-8 h-8 rounded-lg bg-[#E7F6EE] text-[#008C52] flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-[#008C52] mt-2">{verifiedCount}</div>
            <div className="text-xs text-[#718078] mt-1">Active verified badge</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Pending Review</span>
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-amber-600 mt-2">{pendingCount}</div>
            <div className="text-xs text-[#718078] mt-1">Requires document audit</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E1EAE5] shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#718078]">Suspended</span>
              <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                <XCircle className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-red-600 mt-2">{suspendedCount}</div>
            <div className="text-xs text-[#718078] mt-1">Due to violations or reports</div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-2xl p-4 border border-[#E1EAE5] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by business, owner, city, category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-sm text-[#17231D] focus:outline-hidden focus:border-[#008C52] transition-colors"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {(['ALL', 'VERIFIED', 'PENDING', 'REJECTED', 'SUSPENDED'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  statusFilter === status
                    ? 'bg-[#17231D] text-white shadow-xs'
                    : 'bg-[#F7FAF8] text-[#718078] hover:bg-[#E1EAE5]'
                }`}
              >
                {status === 'ALL' ? 'All Businesses' : status}
              </button>
            ))}
          </div>
        </div>

        {/* Businesses Table */}
        <div className="bg-white rounded-2xl border border-[#E1EAE5] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-[#17231D]">
              <thead className="bg-[#F7FAF8] text-xs font-semibold text-[#718078] uppercase tracking-wider border-b border-[#E1EAE5]">
                <tr>
                  <th className="px-6 py-4">Business & Type</th>
                  <th className="px-6 py-4">Primary Owner</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4">Branches</th>
                  <th className="px-6 py-4">Active Jobs</th>
                  <th className="px-6 py-4">Verification</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1EAE5]">
                {filteredBusinesses.map((biz) => (
                  <tr key={biz.id} className="hover:bg-[#F7FAF8]/80 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#F1FAF5] border border-[#E1EAE5] flex items-center justify-center font-bold text-[#008C52]">
                          {biz.businessName.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-[#17231D]">{biz.businessName}</div>
                          <div className="text-xs text-[#718078] flex items-center gap-2 mt-0.5">
                            <span className="px-2 py-0.5 rounded-md bg-[#F1FAF5] text-[#008C52] font-medium text-[11px]">
                              {biz.category}
                            </span>
                            <span>•</span>
                            <span>{biz.businessType}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-[#17231D]">{biz.ownerName}</div>
                      <div className="text-xs text-[#718078]">ID: {biz.ownerId}</div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-xs text-[#17231D]">
                        <MapPin className="w-3.5 h-3.5 text-[#718078]" />
                        <span>
                          {biz.city}, {biz.district}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                        {biz.branchCount} {biz.branchCount === 1 ? 'branch' : 'branches'}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span className="font-semibold text-[#17231D]">{biz.activeJobs}</span>
                      <span className="text-xs text-[#718078] ml-1">jobs</span>
                    </td>

                    <td className="px-6 py-4">
                      {biz.verificationStatus === 'VERIFIED' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E7F6EE] text-[#008C52]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Verified
                        </span>
                      )}
                      {biz.verificationStatus === 'PENDING' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">
                          <Clock className="w-3.5 h-3.5" />
                          Pending Review
                        </span>
                      )}
                      {biz.verificationStatus === 'REJECTED' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700">
                          <XCircle className="w-3.5 h-3.5" />
                          Rejected
                        </span>
                      )}
                      {biz.verificationStatus === 'SUSPENDED' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Suspended
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedBusiness(biz)}
                          className="px-3 py-1.5 bg-[#F1FAF5] hover:bg-[#E7F6EE] text-[#008C52] text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Inspect
                        </button>
                        {biz.verificationStatus === 'PENDING' && (
                          <Link
                            to={`/admin/verifications?businessId=${biz.id}`}
                            className="px-3 py-1.5 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                            Verify
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredBusinesses.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-[#718078]">
                      No businesses match the search criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Business Details Drawer / Modal */}
      {selectedBusiness && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-2xs flex justify-end">
          <div className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
            {/* Drawer Header */}
            <div className="px-6 py-5 border-b border-[#E1EAE5] flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#008C52] uppercase tracking-wider">Business Dossier</span>
                <h2 className="text-xl font-bold text-[#17231D] mt-0.5">{selectedBusiness.businessName}</h2>
              </div>
              <button
                onClick={() => setSelectedBusiness(null)}
                className="w-8 h-8 rounded-lg hover:bg-[#F7FAF8] flex items-center justify-center text-[#718078]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Summary Card */}
              <div className="p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#008C52] text-white flex items-center justify-center font-bold text-xl shadow-xs">
                  {selectedBusiness.businessName.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#17231D] text-lg">{selectedBusiness.businessName}</span>
                    {selectedBusiness.verificationStatus === 'VERIFIED' && (
                      <span className="px-2 py-0.5 bg-[#E7F6EE] text-[#008C52] text-xs font-bold rounded-md">
                        Verified
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[#718078] mt-1">
                    {selectedBusiness.category} • Registered on {selectedBusiness.registrationDate}
                  </div>
                  <div className="text-xs text-[#718078] mt-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>
                      {selectedBusiness.city}, {selectedBusiness.district}, {selectedBusiness.state}
                    </span>
                  </div>
                </div>
              </div>

              {/* Legal Identifiers */}
              <div>
                <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider mb-3">
                  Regulatory & Compliance IDs
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-white border border-[#E1EAE5]">
                    <span className="text-[11px] text-[#718078] uppercase font-semibold">FSSAI License</span>
                    <p className="text-sm font-mono font-bold text-[#17231D] mt-1">
                      {selectedBusiness.fssaiNumber || 'Not Applicable'}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-[#E1EAE5]">
                    <span className="text-[11px] text-[#718078] uppercase font-semibold">GSTIN / Tax ID</span>
                    <p className="text-sm font-mono font-bold text-[#17231D] mt-1">
                      {selectedBusiness.gstNumber || 'Unregistered'}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-[#E1EAE5]">
                    <span className="text-[11px] text-[#718078] uppercase font-semibold">Udyam MSME</span>
                    <p className="text-sm font-mono font-bold text-[#17231D] mt-1">
                      {selectedBusiness.udyamNumber || 'N/A'}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-[#E1EAE5]">
                    <span className="text-[11px] text-[#718078] uppercase font-semibold">Authorized Owner</span>
                    <p className="text-sm font-bold text-[#17231D] mt-1">{selectedBusiness.ownerName}</p>
                  </div>
                </div>
              </div>

              {/* Uploaded Documents */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider">
                    Uploaded Verification Documents
                  </h3>
                  <span className="text-xs text-[#718078]">
                    {selectedBusiness.documentFiles?.length || 0} files on file
                  </span>
                </div>
                <div className="space-y-2">
                  {selectedBusiness.documentFiles && selectedBusiness.documentFiles.length > 0 ? (
                    selectedBusiness.documentFiles.map((doc, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-white border border-[#E1EAE5] flex items-center justify-between hover:border-[#008C52] transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-[#F1FAF5] text-[#008C52] flex items-center justify-center">
                            <FileText className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-[#17231D]">{doc.name}</div>
                            <div className="text-[11px] text-[#718078]">
                              {doc.type} • {doc.size} • Status:{' '}
                              <span className="text-[#008C52] font-semibold">{doc.status}</span>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => setDocumentViewerFile(doc)}
                          className="px-2.5 py-1 bg-[#F7FAF8] hover:bg-[#E1EAE5] text-xs font-semibold text-[#17231D] rounded-lg transition-colors flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 rounded-xl bg-[#F7FAF8] border border-dashed border-[#E1EAE5] text-center text-xs text-[#718078]">
                      No digital documents uploaded yet.
                    </div>
                  )}
                </div>
              </div>

              {/* Operating Metrics */}
              <div>
                <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider mb-3">
                  Marketplace Footprint
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-[#F7FAF8] text-center">
                    <span className="text-[11px] text-[#718078]">Active Jobs</span>
                    <div className="text-lg font-bold text-[#17231D] mt-0.5">{selectedBusiness.activeJobs}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F7FAF8] text-center">
                    <span className="text-[11px] text-[#718078]">Total Applicants</span>
                    <div className="text-lg font-bold text-[#17231D] mt-0.5">{selectedBusiness.totalApplicants}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F7FAF8] text-center">
                    <span className="text-[11px] text-[#718078]">Branches</span>
                    <div className="text-lg font-bold text-[#17231D] mt-0.5">{selectedBusiness.branchCount}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer Actions */}
            <div className="p-6 border-t border-[#E1EAE5] bg-[#F7FAF8] flex items-center justify-between gap-3">
              <Link
                to={`/admin/verifications?businessId=${selectedBusiness.id}`}
                className="flex-1 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-semibold rounded-xl text-center shadow-xs transition-colors"
              >
                Open Verification Workspace
              </Link>
              <button
                onClick={() => setSelectedBusiness(null)}
                className="px-4 py-2.5 bg-white border border-[#E1EAE5] hover:bg-[#F7FAF8] text-xs font-semibold text-[#17231D] rounded-xl transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Simulated Document Viewer Modal */}
      {documentViewerFile && (
        <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#E1EAE5]">
            <div className="px-6 py-4 bg-[#17231D] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-[#13A66A]" />
                <span className="font-semibold text-sm">{documentViewerFile.name}</span>
              </div>
              <button
                onClick={() => setDocumentViewerFile(null)}
                className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-gray-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-8 bg-[#F7FAF8] flex flex-col items-center justify-center min-h-[300px]">
              <div className="w-20 h-20 rounded-2xl bg-white shadow-md border border-[#E1EAE5] flex items-center justify-center text-[#008C52] mb-4">
                <FileText className="w-10 h-10" />
              </div>
              <h4 className="text-base font-bold text-[#17231D]">{documentViewerFile.name}</h4>
              <p className="text-xs text-[#718078] mt-1">
                Format: {documentViewerFile.type} • File Size: {documentViewerFile.size} • Signed & Verified
              </p>
              <div className="mt-6 flex items-center gap-3">
                <button
                  onClick={() => alert(`Simulating PDF download for: ${documentViewerFile.name}`)}
                  className="px-4 py-2 bg-[#008C52] hover:bg-[#006B40] text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow-xs"
                >
                  <Download className="w-4 h-4" />
                  Download File
                </button>
                <button
                  onClick={() => setDocumentViewerFile(null)}
                  className="px-4 py-2 bg-white border border-[#E1EAE5] text-xs font-semibold text-[#17231D] rounded-xl hover:bg-[#F7FAF8]"
                >
                  Close Viewer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
