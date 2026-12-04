import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  Mail,
  KeyRound,
  AlertCircle,
  ArrowRight,
  ShieldAlert,
  Info,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { AppLogo } from '../../components/common/AppLogo';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { SecondaryButton } from '../../components/common/SecondaryButton';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, verifyMfa, isAuthenticated } = useAdmin();

  // If already authenticated, redirect to overview
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/overview');
    }
  }, [isAuthenticated, navigate]);

  const [email, setEmail] = useState('admin@workfinder.in');
  const [password, setPassword] = useState('••••••••••••');
  const [mfaCode, setMfaCode] = useState('');
  const [step, setStep] = useState<'CREDENTIALS' | 'MFA'>('CREDENTIALS');
  const [error, setError] = useState<string | null>(null);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);

  const handleCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError('Please provide both administrative email and password.');
      return;
    }

    const res = login(email, password);
    if (res.success && res.mfaRequired) {
      setStep('MFA');
    } else if (res.error) {
      setError(res.error);
    }
  };

  const handleMfaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mfaCode.length < 6) {
      setError('Please enter the 6-digit security code.');
      return;
    }

    const success = verifyMfa(mfaCode);
    if (success) {
      navigate('/admin/overview');
    } else {
      setError('Invalid 2FA authentication code. Try demo code: 123456');
    }
  };

  return (
    <div className="min-h-screen w-full bg-white sm:bg-[#F7FAF8] flex flex-col justify-center items-center p-5 sm:p-6 selection:bg-[#E7F6EE] selection:text-[#006B40]">
      {/* Brand Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 mb-2">
          <AppLogo size="md" showTagline={false} />
          <span className="text-[10px] font-black tracking-widest uppercase bg-[#17231D] text-white px-2 py-0.5 rounded-md">
            Admin
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-[#17231D] tracking-tight">
          Work Finder Administration
        </h1>
        <p className="text-xs text-[#718078] mt-1">
          Secure, isolated management portal for verified operations.
        </p>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-[#E1EAE5] p-6 sm:p-8 space-y-5">
        {/* Security Badge */}
        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F1FAF5] border border-[#13A66A]/20 text-[11px] text-[#006B40] font-semibold">
          <ShieldCheck className="w-4 h-4 text-[#008C52] shrink-0" />
          <span>Restricted Portal: Authorized Personnel & Security Roles Only.</span>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {step === 'CREDENTIALS' ? (
          /* Step 1: Email & Password */
          <form onSubmit={handleCredentialsSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#17231D] mb-1">
                Admin Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@jobnest.in"
                  className="w-full h-11 pl-10 pr-3 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] focus:bg-white focus:border-[#008C52] outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-[#17231D]">Password</label>
                <button
                  type="button"
                  onClick={() => setIsForgotPasswordOpen(true)}
                  className="text-[11px] font-semibold text-[#008C52] hover:underline"
                >
                  Forgot?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full h-11 pl-10 pr-3 text-xs font-medium rounded-xl border border-[#E1EAE5] bg-[#F7FAF8] focus:bg-white focus:border-[#008C52] outline-none"
                />
              </div>
            </div>

            {/* Demo Notice */}
            <div className="p-3 rounded-xl bg-[#F7FAF8] border border-[#E1EAE5] text-[11px] text-[#718078] space-y-1">
              <span className="font-bold text-[#17231D] flex items-center gap-1">
                <Info className="w-3.5 h-3.5 text-[#008C52]" /> Prototype Credentials
              </span>
              <p>Email: <code className="text-[#008C52] font-bold">admin@jobnest.in</code> | Password: Any</p>
            </div>

            <PrimaryButton fullWidth type="submit" withArrow>
              Continue to Two-Factor Verification
            </PrimaryButton>
          </form>
        ) : (
          /* Step 2: 2FA MFA Verification */
          <form onSubmit={handleMfaSubmit} className="space-y-4">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-[#E7F6EE] text-[#008C52] flex items-center justify-center mx-auto mb-2">
                <KeyRound className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-[#17231D]">Two-Factor Authentication</h3>
              <p className="text-xs text-[#718078]">
                Enter the 6-digit security code generated by your Authenticator app.
              </p>
            </div>

            <div>
              <input
                type="text"
                maxLength={6}
                value={mfaCode}
                onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ''))}
                placeholder="123456"
                autoFocus
                className="w-full h-12 text-center text-xl font-mono font-bold tracking-widest rounded-xl border-2 border-[#008C52] bg-[#F7FAF8] text-[#17231D] focus:bg-white outline-none"
              />
              <p className="text-[11px] text-center text-[#718078] mt-1.5">
                Demo Code: <strong className="text-[#008C52]">123456</strong>
              </p>
            </div>

            <div className="flex gap-2">
              <SecondaryButton fullWidth type="button" onClick={() => setStep('CREDENTIALS')}>
                Back
              </SecondaryButton>
              <PrimaryButton fullWidth type="submit">
                Verify & Sign In
              </PrimaryButton>
            </div>
          </form>
        )}

        {/* Security & Audit Footnote */}
        <div className="pt-2 border-t border-[#E1EAE5] text-center">
          <p className="text-[11px] text-[#718078]">
            All administrative sign-ins and system actions are logged with IP & session integrity.
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {isForgotPasswordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-sm bg-white rounded-2xl p-5 shadow-2xl border border-[#E1EAE5] space-y-3">
            <h3 className="text-base font-bold text-[#17231D]">Reset Admin Password</h3>
            <p className="text-xs text-[#718078]">
              For security compliance, administrative credential resets require manual authorization from your organization's Super Administrator or IAM lead.
            </p>
            <div className="p-3 rounded-xl bg-[#F7FAF8] text-xs font-mono text-[#008C52]">
              Contact: security-ops@jobnest.in
            </div>
            <button
              onClick={() => setIsForgotPasswordOpen(false)}
              className="w-full py-2.5 bg-[#008C52] text-white text-xs font-bold rounded-xl"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
