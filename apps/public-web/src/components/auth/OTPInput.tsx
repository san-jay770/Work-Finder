import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, RefreshCw, Edit2 } from 'lucide-react';
import { PrimaryButton } from '../common/PrimaryButton';

export interface OTPInputProps {
  phone?: string;
  phoneNumber?: string;
  onVerify: (otp: string) => void;
  onChangePhone?: () => void;
  onChangeNumber?: () => void;
  loading?: boolean;
  inline?: boolean;
  length?: number;
}

export const OTPInput: React.FC<OTPInputProps> = ({
  phone,
  phoneNumber,
  onVerify,
  onChangePhone,
  onChangeNumber,
  loading = false,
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
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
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
    if (!canResend) return;
    setCanResend(false);
    setTimer(30);
    setDigits(Array.from({ length }, () => ''));
    inputsRef.current[0]?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullOtp = digits.join('');
    if (fullOtp.length !== length) {
      setError(`Please enter the complete ${length}-digit code`);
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
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-semibold text-[#17231D]">
            Enter {length}-digit OTP
          </label>
          <button
            type="button"
            onClick={() => setDigits(demoCode.split(''))}
            className="text-[11px] font-semibold text-[#006B40] bg-[#E7F6EE] hover:bg-[#D1EFE0] px-2.5 py-0.5 rounded-md transition"
          >
            Demo: {demoCode}
          </button>
        </div>
      ) : (
        /* Demo notice pill */
        <div className="mb-5 p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-center">
          <button
            type="button"
            onClick={() => setDigits(demoCode.split(''))}
            className="text-xs font-semibold text-[#006B40] hover:underline"
          >
            ⚡ Demo Code: <span className="font-bold underline tracking-widest">{demoCode}</span>
          </button>
        </div>
      )}

      {/* Compact Centered 4-Digit OTP Boxes */}
      <div className="flex items-center justify-center gap-3 sm:gap-4 mb-2 w-full">
        {digits.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => (inputsRef.current[idx] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            placeholder="-"
            value={digit}
            autoFocus={inline && idx === 0}
            onChange={(e) => handleChange(e.target.value, idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            onPaste={handlePaste}
            style={{ width: '56px', height: '48px' }}
            className={`shrink-0 text-center text-lg font-bold rounded-xl border outline-none transition-all placeholder:text-[#9CA3AF] ${
              digit
                ? 'border-[#008C52] bg-[#F1FAF5] text-[#17231D] shadow-xs'
                : 'border-transparent bg-[#F3F4F6] text-[#17231D] hover:bg-[#EAECEF]'
            } focus:border-[#008C52] focus:bg-white focus:ring-2 focus:ring-[#008C52]/20`}
          />
        ))}
      </div>

      {error && <p className="text-xs text-[#DC4C4C] text-center font-medium mt-1 mb-3">{error}</p>}

      {/* Resend OTP */}
      <div className="text-center my-4">
        {canResend ? (
          <button
            type="button"
            onClick={handleResend}
            className="text-xs font-semibold text-[#008C52] hover:underline inline-flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Resend OTP</span>
          </button>
        ) : (
          <span className="text-xs text-[#718078]">
            Resend OTP in <strong className="text-[#17231D]">{timer}s</strong>
          </span>
        )}
      </div>

      <PrimaryButton
        type="submit"
        title="Verify & Continue"
        loading={loading}
        showArrow
      />
    </form>
  );
};
