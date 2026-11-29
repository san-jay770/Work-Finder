import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  FileText,
  Eye,
  CheckSquare,
  Square,
  Building2,
  MapPin,
  Send,
  X,
  FileCheck2,
  AlertCircle,
  HelpCircle,
  Download,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useAdmin } from '../../context/AdminContext';
import { ManagedBusiness } from '../../types/admin';

export const AdminVerificationsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialBusinessId = searchParams.get('businessId');
  const { businesses, approveBusinessVerification, rejectBusinessVerification, requestMoreVerificationInfo } =
    useAdmin();

  const [activeTab, setActiveTab] = useState<'PENDING' | 'VERIFIED' | 'REJECTED' | 'ALL'>('PENDING');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected business for inspection modal
  const [inspectingBiz, setInspectingBiz] = useState<ManagedBusiness | null>(() => {
    if (initialBusinessId) {
      return businesses.find((b) => b.id === initialBusinessId) || null;
    }
    return businesses.find((b) => b.verificationStatus === 'PENDING') || null;
  });

  // Verification Checklist State
  const [checklist, setChecklist] = useState<{ [key: string]: boolean }>({
    entityMatch: true,
    addressVerified: true,
    ownerIdentity: true,
    policyCompliant: true,
  });

  // Action modals
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('DOCUMENT_MISMATCH');
  const [rejectNotes, setRejectNotes] = useState('');

  const [requestInfoModalOpen, setRequestInfoModalOpen] = useState(false);
  const [missingDocsText, setMissingDocsText] = useState('');

  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Filtered queue
  const queue = businesses.filter((b) => {
    const matchesTab = activeTab === 'ALL' || b.verificationStatus === activeTab;
    const matchesSearch =
      b.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const pendingCount = businesses.filter((b) => b.verificationStatus === 'PENDING').length;
  const verifiedCount = businesses.filter((b) => b.verificationStatus === 'VERIFIED').length;
  const rejectedCount = businesses.filter((b) => b.verificationStatus === 'REJECTED').length;

  const toggleCheck = (item: string) => {
    setChecklist((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  const allChecksPassed = Object.values(checklist).every(Boolean);

  const handleApprove = (biz: ManagedBusiness) => {
    approveBusinessVerification(biz.id, 'All verification checklist points verified by admin.');
    setSuccessToast(`Business "${biz.businessName}" has been successfully VERIFIED.`);
    setTimeout(() => setSuccessToast(null), 3500);
    // Find next pending
    const nextPending = businesses.find((b) => b.id !== biz.id && b.verificationStatus === 'PENDING');
    setInspectingBiz(nextPending || null);
  };

  const handleConfirmReject = () => {
    if (!inspectingBiz) return;
    rejectBusinessVerification(inspectingBiz.id, rejectReason, rejectNotes);
    setRejectModalOpen(false);
    setRejectNotes('');
    setSuccessToast(`Verification rejected for "${inspectingBiz.businessName}".`);
    setTimeout(() => setSuccessToast(null), 3500);
    setInspectingBiz(null);
  };

  const handleConfirmRequestInfo = () => {
    if (!inspectingBiz) return;
    requestMoreVerificationInfo(inspectingBiz.id, missingDocsText || 'Clarification required on submitted documents.');
    setRequestInfoModalOpen(false);
    setMissingDocsText('');
    setSuccessToast(`Information request sent to ${inspectingBiz.ownerName}.`);
    setTimeout(() => setSuccessToast(null), 3500);
  };

  return (
    <AdminLayout title="Business Verification">
      <div className="space-y-6">
        {/* Toast notification */}
        {successToast && (
          <div className="p-4 rounded-xl bg-[#E7F6EE] border border-[#008C52] text-[#008C52] text-sm font-semibold flex items-center justify-between shadow-sm animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#008C52]" />
              <span>{successToast}</span>
            </div>
            <button onClick={() => setSuccessToast(null)} className="text-[#008C52] hover:opacity-75">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#17231D] tracking-tight">Business Verification Queue</h1>
            <p className="text-sm text-[#718078] mt-1">
              Verify trade licenses, GSTIN, FSSAI certificates, and physical address proof for employers
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>{pendingCount} Awaiting Review</span>
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-[#E1EAE5] pb-2">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveTab('PENDING')}
              className={`pb-2.5 text-sm font-semibold relative transition-colors ${
                activeTab === 'PENDING' ? 'text-[#008C52]' : 'text-[#718078] hover:text-[#17231D]'
              }`}
            >
              Pending Reviews ({pendingCount})
              {activeTab === 'PENDING' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#008C52] rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('VERIFIED')}
              className={`pb-2.5 text-sm font-semibold relative transition-colors ${
                activeTab === 'VERIFIED' ? 'text-[#008C52]' : 'text-[#718078] hover:text-[#17231D]'
              }`}
            >
              Verified ({verifiedCount})
              {activeTab === 'VERIFIED' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#008C52] rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('REJECTED')}
              className={`pb-2.5 text-sm font-semibold relative transition-colors ${
                activeTab === 'REJECTED' ? 'text-[#008C52]' : 'text-[#718078] hover:text-[#17231D]'
              }`}
            >
              Rejected ({rejectedCount})
              {activeTab === 'REJECTED' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#008C52] rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('ALL')}
              className={`pb-2.5 text-sm font-semibold relative transition-colors ${
                activeTab === 'ALL' ? 'text-[#008C52]' : 'text-[#718078] hover:text-[#17231D]'
              }`}
            >
              All Records
              {activeTab === 'ALL' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#008C52] rounded-full" />
              )}
            </button>
          </div>

          <div className="relative w-64">
            <Search className="w-3.5 h-3.5 text-[#718078] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search business, owner..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-white border border-[#E1EAE5] rounded-xl text-xs text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
            />
          </div>
        </div>

        {/* Two-Pane Workspace (List on Left, Dossier & Decision on Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: List of items */}
          <div className="lg:col-span-5 space-y-3">
            {queue.map((biz) => {
              const isSelected = inspectingBiz?.id === biz.id;
              return (
                <div
                  key={biz.id}
                  onClick={() => setInspectingBiz(biz)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white border-[#008C52] shadow-md ring-1 ring-[#008C52]'
                      : 'bg-white border-[#E1EAE5] hover:border-[#008C52]/50 hover:bg-[#F7FAF8]'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#F1FAF5] text-[#008C52] font-bold flex items-center justify-center text-sm border border-[#E1EAE5]">
                        {biz.businessName.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm text-[#17231D]">{biz.businessName}</h3>
                        <p className="text-xs text-[#718078]">
                          {biz.category} • {biz.city}
                        </p>
                      </div>
                    </div>
                    {biz.verificationStatus === 'PENDING' && (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700">
                        Pending
                      </span>
                    )}
                    {biz.verificationStatus === 'VERIFIED' && (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#E7F6EE] text-[#008C52]">
                        Verified
                      </span>
                    )}
                    {biz.verificationStatus === 'REJECTED' && (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-red-50 text-red-700">
                        Rejected
                      </span>
                    )}
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#E1EAE5] flex items-center justify-between text-xs text-[#718078]">
                    <span>Owner: {biz.ownerName}</span>
                    <span>{biz.documentFiles?.length || 0} Docs</span>
                  </div>
                </div>
              );
            })}

            {queue.length === 0 && (
              <div className="bg-white rounded-2xl p-8 border border-[#E1EAE5] text-center text-[#718078] text-xs">
                No verification requests found in this category.
              </div>
            )}
          </div>

          {/* Right Column: Detailed Review & Decision Pane */}
          <div className="lg:col-span-7">
            {inspectingBiz ? (
              <div className="bg-white rounded-2xl border border-[#E1EAE5] shadow-sm overflow-hidden sticky top-24">
                {/* Dossier Header */}
                <div className="p-6 border-b border-[#E1EAE5] bg-[#F7FAF8]">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[11px] font-bold text-[#008C52] uppercase tracking-wider">
                        Verification Dossier #{inspectingBiz.id}
                      </span>
                      <h2 className="text-xl font-bold text-[#17231D] mt-0.5">{inspectingBiz.businessName}</h2>
                      <div className="flex items-center gap-3 text-xs text-[#718078] mt-1">
                        <span className="flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5" />
                          {inspectingBiz.businessType}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {inspectingBiz.city}, {inspectingBiz.district}
                        </span>
                      </div>
                    </div>
                    <div>
                      {inspectingBiz.verificationStatus === 'PENDING' && (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                          Awaiting Review
                        </span>
                      )}
                      {inspectingBiz.verificationStatus === 'VERIFIED' && (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#E7F6EE] text-[#008C52]">
                          Approved & Active
                        </span>
                      )}
                      {inspectingBiz.verificationStatus === 'REJECTED' && (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800">
                          Rejected
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  {/* Government & Regulatory Registrations */}
                  <div>
                    <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider mb-3">
                      Regulatory Credentials
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                        <span className="text-[#718078] font-medium block">FSSAI License No.</span>
                        <span className="font-mono font-bold text-[#17231D] text-sm mt-0.5 block">
                          {inspectingBiz.fssaiNumber || 'None (Not food-service)'}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
                        <span className="text-[#718078] font-medium block">GSTIN Number</span>
                        <span className="font-mono font-bold text-[#17231D] text-sm mt-0.5 block">
                          {inspectingBiz.gstNumber || 'Unregistered MSME'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Document Proofs */}
                  <div>
                    <h3 className="text-xs font-bold text-[#718078] uppercase tracking-wider mb-3">
                      Uploaded Proofs ({inspectingBiz.documentFiles?.length || 0})
                    </h3>
                    <div className="space-y-2">
                      {inspectingBiz.documentFiles && inspectingBiz.documentFiles.length > 0 ? (
                        inspectingBiz.documentFiles.map((doc, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl border border-[#E1EAE5] flex items-center justify-between hover:bg-[#F7FAF8] transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-[#E7F6EE] text-[#008C52] flex items-center justify-center">
                                <FileText className="w-4 h-4" />
                              </div>
                              <div>
                                <span className="text-xs font-semibold text-[#17231D] block">{doc.name}</span>
                                <span className="text-[11px] text-[#718078]">
                                  {doc.type} • {doc.size}
                                </span>
                              </div>
                            </div>
                            <span className="text-[11px] font-semibold text-[#008C52] bg-[#E7F6EE] px-2 py-0.5 rounded-md">
                              Valid Certificate
                            </span>
                          </div>
                        ))
                      ) : (
                        <div className="p-4 rounded-xl bg-[#F7FAF8] border border-dashed border-[#E1EAE5] text-xs text-[#718078] text-center">
                          No document uploads submitted.
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Verification Audit Checklist */}
                  <div className="p-4 rounded-2xl bg-[#F1FAF5] border border-[#008C52]/20">
                    <h3 className="text-xs font-bold text-[#008C52] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      Verification Audit Checklist
                    </h3>
                    <div className="space-y-2.5">
                      <label
                        className="flex items-center gap-2.5 text-xs text-[#17231D] cursor-pointer"
                        onClick={() => toggleCheck('entityMatch')}
                      >
                        {checklist.entityMatch ? (
                          <CheckSquare className="w-4 h-4 text-[#008C52]" />
                        ) : (
                          <Square className="w-4 h-4 text-gray-400" />
                        )}
                        <span>Trade Name matches legal documentation</span>
                      </label>

                      <label
                        className="flex items-center gap-2.5 text-xs text-[#17231D] cursor-pointer"
                        onClick={() => toggleCheck('addressVerified')}
                      >
                        {checklist.addressVerified ? (
                          <CheckSquare className="w-4 h-4 text-[#008C52]" />
                        ) : (
                          <Square className="w-4 h-4 text-gray-400" />
                        )}
                        <span>Physical commercial location confirmed in {inspectingBiz.city}</span>
                      </label>

                      <label
                        className="flex items-center gap-2.5 text-xs text-[#17231D] cursor-pointer"
                        onClick={() => toggleCheck('ownerIdentity')}
                      >
                        {checklist.ownerIdentity ? (
                          <CheckSquare className="w-4 h-4 text-[#008C52]" />
                        ) : (
                          <Square className="w-4 h-4 text-gray-400" />
                        )}
                        <span>Authorized owner ID linked: {inspectingBiz.ownerName}</span>
                      </label>

                      <label
                        className="flex items-center gap-2.5 text-xs text-[#17231D] cursor-pointer"
                        onClick={() => toggleCheck('policyCompliant')}
                      >
                        {checklist.policyCompliant ? (
                          <CheckSquare className="w-4 h-4 text-[#008C52]" />
                        ) : (
                          <Square className="w-4 h-4 text-gray-400" />
                        )}
                        <span>Clean background: No unresolved scam or fee complaints</span>
                      </label>
                    </div>
                  </div>

                  {/* Decision Actions */}
                  <div className="pt-4 border-t border-[#E1EAE5]">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleApprove(inspectingBiz)}
                        disabled={!allChecksPassed || inspectingBiz.verificationStatus === 'VERIFIED'}
                        className={`flex-1 py-2.5 text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors ${
                          allChecksPassed && inspectingBiz.verificationStatus !== 'VERIFIED'
                            ? 'bg-[#008C52] hover:bg-[#006B40] text-white cursor-pointer'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Approve & Grant Badge
                      </button>

                      <button
                        onClick={() => setRequestInfoModalOpen(true)}
                        className="px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold rounded-xl border border-amber-200 transition-colors flex items-center gap-1.5"
                      >
                        <HelpCircle className="w-4 h-4" />
                        Request More Info
                      </button>

                      <button
                        onClick={() => setRejectModalOpen(true)}
                        disabled={inspectingBiz.verificationStatus === 'REJECTED'}
                        className="px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold rounded-xl border border-red-200 transition-colors flex items-center gap-1.5"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                    </div>
                    {!allChecksPassed && (
                      <p className="text-[11px] text-[#718078] mt-2 text-center">
                        All 4 audit checklist items must be checked before approval can be granted.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 border border-[#E1EAE5] text-center text-[#718078]">
                Select a business from the queue to start reviewing.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reject Modal */}
      {rejectModalOpen && inspectingBiz && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#17231D] text-base">Reject Verification Request</h3>
                <p className="text-xs text-[#718078]">Employer will receive this decision and reason</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#17231D] block mb-1">Rejection Category</label>
                <select
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D]"
                >
                  <option value="DOCUMENT_MISMATCH">Document Mismatch with Stated Name</option>
                  <option value="EXPIRED_LICENSE">License or Document Expired</option>
                  <option value="UNREGISTERED_RESIDENTIAL_ADDRESS">Unregistered Residential Address</option>
                  <option value="SUSPICIOUS_IDENTITY">Owner Identity Cannot Be Authenticated</option>
                  <option value="POLICY_VIOLATION">Prohibited Commercial Category</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#17231D] block mb-1">
                  Specific Auditor Notes (Sent to Owner)
                </label>
                <textarea
                  rows={3}
                  value={rejectNotes}
                  onChange={(e) => setRejectNotes(e.target.value)}
                  placeholder="Explain clearly what document was deficient..."
                  className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D] focus:outline-hidden focus:border-red-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={handleConfirmReject}
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl transition-colors shadow-xs"
              >
                Confirm Rejection
              </button>
              <button
                onClick={() => setRejectModalOpen(false)}
                className="px-4 py-2.5 bg-white border border-[#E1EAE5] text-xs font-semibold rounded-xl text-[#17231D]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Request More Info Modal */}
      {requestInfoModalOpen && inspectingBiz && (
        <div className="fixed inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#17231D] text-base">Request Additional Information</h3>
                <p className="text-xs text-[#718078]">Notify owner to re-upload clear proof</p>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#17231D] block mb-1">Missing or Illegible Documents</label>
              <textarea
                rows={3}
                value={missingDocsText}
                onChange={(e) => setMissingDocsText(e.target.value)}
                placeholder="e.g. GST certificate was cropped and signature is unreadable. Please upload a clear PDF scan."
                className="w-full p-2.5 bg-[#F7FAF8] border border-[#E1EAE5] rounded-xl text-xs text-[#17231D] focus:outline-hidden focus:border-[#008C52]"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={handleConfirmRequestInfo}
                className="flex-1 py-2.5 bg-[#008C52] hover:bg-[#006B40] text-white font-bold text-xs rounded-xl transition-colors shadow-xs flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                Send Request to Owner
              </button>
              <button
                onClick={() => setRequestInfoModalOpen(false)}
                className="px-4 py-2.5 bg-white border border-[#E1EAE5] text-xs font-semibold rounded-xl text-[#17231D]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
