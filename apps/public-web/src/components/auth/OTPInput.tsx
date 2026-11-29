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
}

export const OTPInput: React.FC<OTPInputProps> = ({
  phone,
  phoneNumber,
  onVerify,
  onChangePhone,
  onChangeNumber,
  loading = false,
}) => {
  const displayPhone = phone || phoneNumber || '';
  const handleChangeAction = onChangePhone || onChangeNumber;
  const [digits, setDigits] = useState(['1', '2', '3', '4', '5', '6']);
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

    if (clean && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    if (!canResend) return;
    setCanResend(false);
    setTimer(30);
    setDigits(['', '', '', '', '', '']);
    inputsRef.current[0]?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullOtp = digits.join('');
    if (fullOtp.length !== 6) {
      setError('Please enter the complete 6-digit code');
      return;
    }
    onVerify(fullOtp);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col">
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
          We've sent a 6-digit verification code to:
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

      {/* Demo notice pill */}
      <div className="mb-5 p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-center">
        <p className="text-xs font-semibold text-[#006B40]">
          ⚡ Demo Code: <span className="font-bold underline tracking-widest">123456</span>
        </p>
      </div>

      {/* 6 Digit Inputs */}
      <div className="flex justify-between gap-2 sm:gap-2.5 mb-2">
        {digits.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => (inputsRef.current[idx] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e.target.value, idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`w-11 h-13 sm:w-12 sm:h-14 text-center text-xl font-bold rounded-[10px] border outline-none transition-colors ${
              digit
                ? 'border-[#008C52] bg-[#F1FAF5] text-[#008C52]'
                : 'border-[#E1EAE5] bg-[#F8FBF9] text-[#17231D]'
            } focus:border-[#008C52] focus:ring-1 focus:ring-[#008C52]`}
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
