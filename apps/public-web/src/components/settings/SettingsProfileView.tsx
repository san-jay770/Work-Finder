import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UserCircle2,
  Lock,
  Bell,
  Languages,
  List,
  Contrast,
  Calendar,
  HelpCircle,
  ArrowRight,
  AlertTriangle,
  Shield,
  FileText,
  Trash2,
  LogOut,
  Check,
  X,
} from 'lucide-react';
import { ResponsiveContainer } from '../common/ResponsiveContainer';
import { BottomNavigation } from '../navigation/BottomNavigation';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { useRegistration } from '../../context/RegistrationContext';
import { useOwnerRegistration } from '../../context/OwnerRegistrationContext';
import { AppLanguage } from '../../types';

const APP_LANGUAGES: { code: AppLanguage; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
];

interface SettingsProfileViewProps {
  role: 'worker' | 'owner';
}

export const SettingsProfileView: React.FC<SettingsProfileViewProps> = ({ role }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { showToast, language, setLanguage } = useApp();
  const { personalDetails } = useRegistration();
  const { ownerPersonalDetails, businessDetails } = useOwnerRegistration();

  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showThemeModal, setShowThemeModal] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<'Light' | 'System'>('Light');
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const displayName =
    role === 'owner'
      ? ownerPersonalDetails.fullName || user?.businessName || user?.name || 'Business Owner'
      : personalDetails.fullName || user?.name || 'Sanjay Kumar';

  const displaySubtitle =
    role === 'owner'
      ? ownerPersonalDetails.email || businessDetails.businessEmail || `+91 ${user?.phone || '9876543210'}`
      : personalDetails.email || `+91 ${user?.phone || '9876543210'}`;

  const profilePhoto =
    role === 'owner' ? ownerPersonalDetails.profilePhoto : personalDetails.profilePhoto;

  const currentLangObj = APP_LANGUAGES.find((l) => l.code === language) || APP_LANGUAGES[0];

  const handleDeleteAccount = () => {
    if (deleteConfirmText !== 'DELETE') {
      showToast('Please type DELETE to confirm');
      return;
    }
    showToast('Account scheduled for permanent deletion. You have been logged out.');
    logout();
    navigate('/splash');
  };

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully.');
    navigate('/select-role', { replace: true });
  };

  return (
    <ResponsiveContainer>
      <div className="flex-1 flex flex-col bg-[#F5F6F7] min-h-screen">
        {/* Centered Header */}
        <header className="sticky top-0 z-20 bg-[#F5F6F7]/95 backdrop-blur-sm px-5 pt-4 pb-3">
          <h1 className="text-base font-bold text-[#17231D] text-center">Profile</h1>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 px-4 sm:px-5 pb-6 space-y-5">
          {/* Top Profile Summary Card */}
          <button
            type="button"
            onClick={() =>
              navigate(role === 'owner' ? '/owner/register/review' : '/worker/register/review')
            }
            className="w-full bg-white rounded-2xl p-4 shadow-[0_1px_4px_rgba(0,0,0,0.04)] flex items-center gap-4 text-left hover:bg-[#FCFDFD] transition"
          >
            <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 bg-[#008C52] text-white flex items-center justify-center font-bold text-lg border border-[#E1EAE5]">
              {profilePhoto ? (
                <img
                  src={profilePhoto}
                  alt={displayName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{displayName.slice(0, 2).toUpperCase()}</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-base font-bold text-[#17231D] truncate">{displayName}</div>
              <div className="text-xs text-[#718078] truncate mt-0.5">{displaySubtitle}</div>
            </div>
          </button>

          {/* Section 1: Account */}
          <div>
            <h2 className="text-xs font-medium text-[#718078] px-1 mb-2">Account</h2>
            <div className="bg-white rounded-2xl divide-y divide-[#F1F3F2] shadow-[0_1px_4px_rgba(0,0,0,0.04)] overflow-hidden">
              <SettingsRow
                icon={<UserCircle2 className="w-[18px] h-[18px] text-[#17231D]" />}
                label="Manage Profile"
                onClick={() =>
                  navigate(role === 'owner' ? '/owner/register/personal' : '/worker/register/personal')
                }
              />
              <SettingsRow
                icon={<Lock className="w-[18px] h-[18px] text-[#17231D]" />}
                label="Password & Security"
                onClick={() => setShowSecurityModal(true)}
              />
              <SettingsRow
                icon={<Bell className="w-[18px] h-[18px] text-[#17231D]" />}
                label="Notifications"
                onClick={() => navigate('/notifications')}
              />
              <SettingsRow
                icon={<Languages className="w-[18px] h-[18px] text-[#17231D]" />}
                label="Language"
                rightText={currentLangObj.native}
                onClick={() => setShowLanguageModal(true)}
              />
            </div>
          </div>

          {/* Section 2: Preferences */}
          <div>
            <h2 className="text-xs font-medium text-[#718078] px-1 mb-2">Preferences</h2>
            <div className="bg-white rounded-2xl divide-y divide-[#F1F3F2] shadow-[0_1px_4px_rgba(0,0,0,0.04)] overflow-hidden">
              <SettingsRow
                icon={<List className="w-[18px] h-[18px] text-[#17231D]" />}
                label="About Us"
                onClick={() => setShowAboutModal(true)}
              />
              <SettingsRow
                icon={<Contrast className="w-[18px] h-[18px] text-[#17231D]" />}
                label="Theme"
                rightText={selectedTheme}
                onClick={() => setShowThemeModal(true)}
              />
              <SettingsRow
                icon={<Calendar className="w-[18px] h-[18px] text-[#17231D]" />}
                label="Appointments"
                onClick={() =>
                  navigate(role === 'owner' ? '/owner/interviews' : '/worker/interviews')
                }
              />
            </div>
          </div>

          {/* Section 3: Support */}
          <div>
            <h2 className="text-xs font-medium text-[#718078] px-1 mb-2">Support</h2>
            <div className="bg-white rounded-2xl divide-y divide-[#F1F3F2] shadow-[0_1px_4px_rgba(0,0,0,0.04)] overflow-hidden">
              <SettingsRow
                icon={<HelpCircle className="w-[18px] h-[18px] text-[#17231D]" />}
                label="Help Center"
                onClick={() => setShowHelpModal(true)}
              />
              <SettingsRow
                icon={<LogOut className="w-[18px] h-[18px] text-[#DC2626]" />}
                label="Log Out"
                labelClassName="text-[#DC2626]"
                onClick={handleLogout}
              />
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <BottomNavigation role={role} />
      </div>

      {/* Language Picker Modal */}
      {showLanguageModal && (
        <ModalContainer title="Select Language" onClose={() => setShowLanguageModal(false)}>
          <div className="space-y-2">
            {APP_LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => {
                  setLanguage(l.code);
                  showToast(`Language set to ${l.native}`);
                  setShowLanguageModal(false);
                }}
                data-no-translate="true"
                className={`w-full px-4 py-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition ${
                  language === l.code
                    ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                    : 'border-[#E1EAE5] bg-white text-[#17231D] hover:bg-[#F7FAF8]'
                }`}
              >
                <span>{l.native}</span>
                {language === l.code && <Check className="w-4 h-4 text-[#008C52]" />}
              </button>
            ))}
          </div>
        </ModalContainer>
      )}

      {/* Theme Picker Modal */}
      {showThemeModal && (
        <ModalContainer title="Appearance Theme" onClose={() => setShowThemeModal(false)}>
          <div className="space-y-2">
            {(['Light', 'System'] as const).map((themeOpt) => (
              <button
                key={themeOpt}
                type="button"
                onClick={() => {
                  setSelectedTheme(themeOpt);
                  showToast(`Theme set to ${themeOpt}`);
                  setShowThemeModal(false);
                }}
                className={`w-full px-4 py-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition ${
                  selectedTheme === themeOpt
                    ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40]'
                    : 'border-[#E1EAE5] bg-white text-[#17231D] hover:bg-[#F7FAF8]'
                }`}
              >
                <span>{themeOpt}</span>
                {selectedTheme === themeOpt && <Check className="w-4 h-4 text-[#008C52]" />}
              </button>
            ))}
          </div>
        </ModalContainer>
      )}

      {/* Password & Security Modal */}
      {showSecurityModal && (
        <ModalContainer title="Password & Security" onClose={() => setShowSecurityModal(false)}>
          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5]">
              <div className="text-[#718078]">Verified Mobile Number</div>
              <div className="font-bold text-[#17231D] mt-0.5">+91 {user?.phone || '9876543210'}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowSecurityModal(false);
                setShowDeleteModal(true);
              }}
              className="w-full p-3.5 rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] text-[#DC2626] font-bold flex items-center justify-between hover:bg-[#FEE2E2] transition"
            >
              <span className="flex items-center gap-2">
                <Trash2 className="w-4 h-4" />
                Delete Account Permanently
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </ModalContainer>
      )}

      {/* About Us Modal */}
      {showAboutModal && (
        <ModalContainer title="About Work Finder" onClose={() => setShowAboutModal(false)}>
          <div className="space-y-3 text-xs text-[#718078] leading-relaxed">
            <p>
              <strong className="text-[#17231D]">Work Finder</strong> connects local job seekers, students, and professionals with verified shops, startups, and companies nearby.
            </p>
            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setShowAboutModal(false);
                  navigate('/privacy-policy');
                }}
                className="w-full p-3 rounded-xl border border-[#E1EAE5] text-left font-bold text-[#17231D] flex items-center justify-between hover:bg-[#F7FAF8]"
              >
                <span className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#008C52]" /> Privacy Policy
                </span>
                <ArrowRight className="w-4 h-4 text-[#718078]" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAboutModal(false);
                  navigate('/terms');
                }}
                className="w-full p-3 rounded-xl border border-[#E1EAE5] text-left font-bold text-[#17231D] flex items-center justify-between hover:bg-[#F7FAF8]"
              >
                <span className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#008C52]" /> Terms of Service
                </span>
                <ArrowRight className="w-4 h-4 text-[#718078]" />
              </button>
            </div>
          </div>
        </ModalContainer>
      )}

      {/* Help Center Modal */}
      {showHelpModal && (
        <ModalContainer title="Help Center" onClose={() => setShowHelpModal(false)}>
          <div className="space-y-3 text-xs text-[#718078]">
            <div className="p-3.5 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] space-y-1">
              <div className="font-bold text-[#17231D]">Need Support?</div>
              <p>Contact Work Finder support at support@workfinder.in for account, job verification, or interview queries.</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowHelpModal(false);
                navigate('/delete-account');
              }}
              className="w-full p-3 rounded-xl border border-[#E1EAE5] text-left font-bold text-[#DC2626] flex items-center justify-between hover:bg-[#FEF2F2]"
            >
              <span>Account Deletion Request</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </ModalContainer>
      )}

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#17231D]">Delete Account Permanently?</h3>
            <p className="text-xs text-[#718078] leading-relaxed">
              This action is irreversible. Your profile, saved jobs, applications, and preferences will be permanently deleted.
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
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="h-11 rounded-xl border border-[#E1EAE5] text-xs font-bold text-[#718078] hover:bg-[#F7FAF8]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={deleteConfirmText !== 'DELETE'}
                className="h-11 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold transition disabled:opacity-40"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </ResponsiveContainer>
  );
};

interface SettingsRowProps {
  icon: React.ReactNode;
  label: string;
  rightText?: string;
  labelClassName?: string;
  onClick: () => void;
}

const SettingsRow: React.FC<SettingsRowProps> = ({
  icon,
  label,
  rightText,
  labelClassName = 'text-[#17231D]',
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F9FBFA] transition text-left"
  >
    <div className="flex items-center gap-3.5 min-w-0">
      <span className="shrink-0">{icon}</span>
      <span className={`text-[13px] font-medium truncate ${labelClassName}`}>{label}</span>
    </div>
    <div className="flex items-center gap-2 shrink-0">
      {rightText && (
        <span data-no-translate="true" className="text-xs font-normal text-[#718078]">
          {rightText}
        </span>
      )}
      <ArrowRight className="w-4 h-4 text-[#17231D]" />
    </div>
  </button>
);

interface ModalContainerProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalContainer: React.FC<ModalContainerProps> = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
    <div className="bg-white rounded-3xl w-full max-w-sm p-5 space-y-4 shadow-2xl">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black text-[#17231D]">{title}</h3>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full border border-[#E1EAE5] flex items-center justify-center text-[#718078] hover:text-[#17231D]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      {children}
    </div>
  </div>
);
