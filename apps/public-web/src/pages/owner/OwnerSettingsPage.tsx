import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Shield, Trash2, FileText, AlertTriangle, Store } from 'lucide-react';
import { ResponsiveContainer } from '../../components/common/ResponsiveContainer';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export const OwnerSettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { showToast } = useApp();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const handleDeleteBusinessAccount = () => {
    if (deleteConfirmText !== 'DELETE') {
      showToast('Please type DELETE to confirm');
      return;
    }
    showToast('Business account scheduled for permanent deletion. You have been logged out.');
    logout();
    navigate('/splash');
  };

  return (
    <ResponsiveContainer maxWidth="max-w-2xl">
      <div className="py-6 sm:py-10 px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-[#E1EAE5] shadow-sm p-6 sm:p-8 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#F1FAF5]">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#17231D] hover:bg-[#F7FAF8] transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h1 className="text-base font-bold text-[#17231D]">Business Settings</h1>
            <div className="w-10" />
          </div>

          {/* Business Info Card */}
          <div className="p-4 rounded-2xl bg-[#F7FAF8] border border-[#E1EAE5] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#008C52] text-white flex items-center justify-center">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#17231D]">{user?.businessName || user?.name || 'My Business'}</div>
                <div className="text-xs text-[#718078]">+91 {user?.phone || '9876543212'}</div>
              </div>
            </div>
            <span className="text-[11px] font-bold text-[#006B40] bg-[#E7F6EE] px-2.5 py-1 rounded-full">
              Employer
            </span>
          </div>

          {/* Policy Links */}
          <div className="space-y-2">
            <button
              onClick={() => navigate('/privacy-policy')}
              className="w-full p-4 rounded-xl border border-[#E1EAE5] hover:border-[#008C52] text-left flex items-center justify-between transition"
            >
              <div className="flex items-center gap-3">
                <Shield className="w-4 h-4 text-[#008C52]" />
                <span className="text-xs font-bold text-[#17231D]">Privacy Policy & Compliance</span>
              </div>
              <ChevronLeft className="w-4 h-4 rotate-180 text-[#CAD7D0]" />
            </button>

            <button
              onClick={() => navigate('/terms')}
              className="w-full p-4 rounded-xl border border-[#E1EAE5] hover:border-[#008C52] text-left flex items-center justify-between transition"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-[#008C52]" />
                <span className="text-xs font-bold text-[#17231D]">Terms of Service & Fair Recruitment</span>
              </div>
              <ChevronLeft className="w-4 h-4 rotate-180 text-[#CAD7D0]" />
            </button>
          </div>

          {/* Danger Zone */}
          <div className="pt-4 border-t border-[#FEE2E2] space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">Danger Zone</h3>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="w-full p-4 rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] text-xs font-bold flex items-center justify-between transition"
            >
              <div className="flex items-center gap-2.5">
                <Trash2 className="w-4 h-4" />
                <span>Delete Business Account & Postings</span>
              </div>
              <span className="text-[11px] text-[#DC2626]/80 font-normal">Permanent</span>
            </button>
          </div>

          {/* Modal */}
          {showDeleteModal && (
            <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#17231D]">Delete Business Account?</h3>
                <p className="text-xs text-[#718078] leading-relaxed">
                  All active job postings will be closed immediately. Applicant submissions, verification documents, and business branches will be permanently removed.
                </p>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#17231D]">
                    Type <strong className="text-[#DC2626]">DELETE</strong> to confirm:
                  </label>
                  <input
                    type="text"
                    value={deleteConfirmText}
                    onChange={(e) => setDeleteConfirmText(e.target.value)}
                    placeholder="DELETE"
                    className="w-full h-11 px-3 rounded-xl border border-[#E1EAE5] text-xs font-mono uppercase focus:border-[#DC2626] outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="h-11 rounded-xl border border-[#E1EAE5] text-xs font-bold text-[#718078] hover:bg-[#F7FAF8]"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDeleteBusinessAccount}
                    disabled={deleteConfirmText !== 'DELETE'}
                    className="h-11 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold transition disabled:opacity-40"
                  >
                    Confirm Delete
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </ResponsiveContainer>
  );
};
