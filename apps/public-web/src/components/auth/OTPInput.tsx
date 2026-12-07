import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, RefreshCw, Edit2, CheckCircle2, Loader2, Zap } from 'lucide-react';
import { PrimaryButton } from '../common/PrimaryButton';

export interface OTPInputProps {
  phone?: string;
  phoneNumber?: string;
  onVerify: (otp: string) => void;
  onChangePhone?: () => void;
  onChangeNumber?: () => void;
  onResend?: () => void;
  loading?: boolean;
  verifying?: boolean;
  verified?: boolean;
  errorMessage?: string;
  inline?: boolean;
  length?: number;
}

export const OTPInput: React.FC<OTPInputProps> = ({
  phone,
  phoneNumber,
  onVerify,
  onChangePhone,
  onChangeNumber,
  onResend,
  loading = false,
  verifying = false,
  verified = false,
  errorMessage = '',
  inline = false,
  length = 4,
}) => {
  const displayPhone = phone || phoneNumber || '';
  const handleChangeAction = onChangePhone || onChangeNumber;
  const demoCode = length === 6 ? '123456' : '1234';
  const [digits, setDigits] = useState<string[]>(() =>
    Array.from({ length }, () => '')
  );
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const isVerifying = loading || verifying;
  const activeError = error || errorMessage;

  useEffect(() => {
    if (errorMessage) {
      setShakeKey((k) => k + 1);
    }
  }, [errorMessage]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((t) => t - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (val: string, index: number) => {
    if (isVerifying || verified) return;
    const clean = val.replace(/[^0-9]/g, '');
    const newDigits = [...digits];
    newDigits[index] = clean ? clean[clean.length - 1] : '';
    setDigits(newDigits);
    if (error) setError('');

    if (clean && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    if (isVerifying || verified) return;
    const pasted = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, length);
    if (!pasted) return;
    e.preventDefault();
    const next = Array.from({ length }, (_, idx) => pasted[idx] || '');
    setDigits(next);
    if (error) setError('');
    const focusIdx = Math.min(pasted.length, length - 1);
    inputsRef.current[focusIdx]?.focus();
  };

  const handleResend = () => {
    if (!canResend || isVerifying || verified) return;
    setCanResend(false);
    setTimer(30);
    setError('');
    setDigits(Array.from({ length }, () => ''));
    onResend?.();
    inputsRef.current[0]?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isVerifying || verified) return;
    const fullOtp = digits.join('');
    if (fullOtp.length !== length) {
      setError(`Please enter the complete ${length}-digit code`);
      setShakeKey((k) => k + 1);
      return;
    }
    onVerify(fullOtp);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col">
      {!inline && (
        <>
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 rounded-full bg-[#E7F6EE] flex items-center justify-center text-[#008C52]">
              <ShieldCheck className="w-8 h-8" />
            </div>
          </div>

          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-[#17231D] tracking-tight">
              Verify Your Mobile Number
            </h2>
            <p className="text-xs text-[#718078] mt-1.5">
              We've sent a {length}-digit verification code to:
            </p>
            <div className="inline-flex items-center gap-2 mt-2 px-3 py-1 bg-[#F1FAF5] border border-[#E1EAE5] rounded-full text-xs font-semibold text-[#17231D]">
              <span>{displayPhone.startsWith('+') ? displayPhone : `+91 ${displayPhone}`}</span>
              {handleChangeAction && (
                <button
                  type="button"
                  onClick={handleChangeAction}
                  className="text-[#008C52] hover:underline flex items-center gap-1 font-bold"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>Change</span>
                </button>
              )}
            </div>
          </div>
        </>
      )}

      {inline ? (
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <label className="text-xs font-bold text-[#17231D]">
            Enter {length}-digit OTP
          </label>
          <button
            type="button"
            disabled={isVerifying || verified}
            onClick={() => {
              setDigits(demoCode.split(''));
              setError('');
            }}
            className="text-[11px] font-bold text-[#006B40] bg-[#E7F6EE] hover:bg-[#D1EFE0] px-2.5 py-1 rounded-lg transition disabled:opacity-50"
          >
            Auto-fill: {demoCode}
          </button>
        </div>
      ) : (
        <div className="mb-5 p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-center">
          <button
            type="button"
            disabled={isVerifying || verified}
            onClick={() => {
              setDigits(demoCode.split(''));
              setError('');
            }}
            className="text-xs font-semibold text-[#006B40] hover:underline inline-flex items-center gap-1"
          >
            <Zap className="w-3.5 h-3.5 text-[#008C52]" aria-hidden="true" />
            <span>Demo Code: <span className="font-bold underline tracking-widest">{demoCode}</span></span>
          </button>
        </div>
      )}

      {/* Centered OTP Digit Boxes */}
      <div
        key={shakeKey}
        className={`flex items-center justify-center gap-2.5 sm:gap-3.5 mb-2 w-full ${
          shakeKey > 0 && activeError ? 'animate-shake' : ''
        }`}
      >
        {digits.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => (inputsRef.current[idx] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            placeholder="•"
            value={digit}
            disabled={isVerifying || verified}
            autoFocus={inline && idx === 0}
            onChange={(e) => handleChange(e.target.value, idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            onPaste={handlePaste}
            className={`w-12 h-12 sm:w-14 sm:h-14 shrink-0 text-center text-lg sm:text-xl font-black rounded-2xl border-2 outline-none transition-all duration-150 tabular-nums placeholder:text-[#9CA3AF] ${
              verified
                ? 'border-[#008C52] bg-[#E7F6EE] text-[#006B40] scale-[1.03]'
                : activeError
                ? 'border-[#DC4C4C]/70 bg-[#FEF2F2] text-[#17231D]'
                : digit
                ? 'border-[#008C52] bg-[#F1FAF5] text-[#17231D] shadow-xs scale-[1.02]'
                : 'border-[#E1EAE5] bg-[#F8FBF9] text-[#17231D] hover:border-[#13A66A]/60'
            } focus:border-[#008C52] focus:bg-white focus:ring-4 focus:ring-[#008C52]/12 disabled:cursor-not-allowed`}
          />
        ))}
      </div>

      {activeError && (
        <p className="text-xs text-[#DC4C4C] text-center font-semibold mt-1.5 mb-2 animate-fadeIn">
          {activeError}
        </p>
      )}

      {/* Verification Status Banner */}
      {isVerifying && (
        <div className="my-3 p-3 rounded-2xl bg-[#F1FAF5] border border-[#13A66A]/25 flex items-center justify-center gap-2.5 text-xs font-bold text-[#006B40] animate-fadeIn">
          <Loader2 className="w-4 h-4 text-[#008C52] animate-spin shrink-0" />
          <span>Verifying your code securely...</span>
        </div>
      )}

      {verified && (
        <div className="my-3 p-3.5 rounded-2xl bg-[#E7F6EE] border border-[#008C52]/40 flex items-center justify-center gap-2.5 text-xs font-extrabold text-[#006B40] shadow-xs animate-slideDownFade">
          <div className="w-6 h-6 rounded-full bg-[#008C52] text-white flex items-center justify-center animate-popIn shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <span>OTP Verified! Signing you in...</span>
        </div>
      )}

      {/* Resend OTP */}
      {!verified && (
        <div className="text-center my-3.5">
          {canResend ? (
            <button
              type="button"
              disabled={isVerifying}
              onClick={handleResend}
              className="text-xs font-bold text-[#008C52] hover:underline inline-flex items-center gap-1.5 disabled:opacity-50"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Resend OTP</span>
            </button>
          ) : (
            <span className="text-xs text-[#718078]">
              Resend OTP in <strong className="text-[#17231D] tabular-nums">{timer}s</strong>
            </span>
          )}
        </div>
      )}

      <PrimaryButton
        type="submit"
        title={
          verified
            ? 'Verified'
            : isVerifying
            ? 'Verifying...'
            : 'Verify & Continue'
        }
        loading={isVerifying}
        disabled={verified}
        showArrow={!verified && !isVerifying}
        className={verified ? '!bg-[#159A5B]' : ''}
      />
    </form>
  );
};
