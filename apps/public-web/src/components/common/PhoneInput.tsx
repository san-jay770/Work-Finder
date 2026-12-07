import React from 'react';
import { CheckCircle2, Smartphone, X } from 'lucide-react';

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  helperText?: string;
  disabled?: boolean;
}

export const PhoneInput: React.FC<PhoneInputProps> = ({
  value,
  onChange,
  label = 'Mobile Number',
  error,
  helperText,
  disabled = false,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
    onChange(cleaned);
  };

  const isComplete = value.length === 10;

  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <div className="flex items-center justify-between gap-2">
          <label className="text-xs font-bold text-[#17231D] flex items-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5 text-[#008C52]" />
            <span>{label}</span>
          </label>
          <span
            className={`text-[11px] font-bold transition-colors ${
              isComplete ? 'text-[#008C52]' : 'text-[#718078]'
            }`}
          >
            {isComplete ? '✓ 10/10 digits' : `${value.length}/10 digits`}
          </span>
        </div>
      )}

      <div
        className={`group h-14 rounded-2xl bg-white border-2 px-3 sm:px-3.5 flex items-center gap-2.5 transition-all duration-200 shadow-[0_2px_12px_rgba(0,140,82,0.06)] ${
          disabled
            ? 'bg-[#F7FAF8] border-[#E1EAE5] opacity-80 cursor-not-allowed'
            : error
            ? 'border-[#DC4C4C] ring-4 ring-[#DC4C4C]/10'
            : isComplete
            ? 'border-[#008C52]/70 focus-within:border-[#008C52] focus-within:ring-4 focus-within:ring-[#008C52]/12'
            : 'border-[#DCE6E0] hover:border-[#13A66A]/60 focus-within:border-[#008C52] focus-within:ring-4 focus-within:ring-[#008C52]/12'
        }`}
      >
        {/* Country Code Pill */}
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#F1FAF5] border border-[#D4EDE0] flex-shrink-0">
          <span className="text-base leading-none" role="img" aria-label="India">
            🇮🇳
          </span>
          <span className="text-xs sm:text-sm font-extrabold text-[#006B40] tracking-tight">
            +91
          </span>
        </div>

        {/* Phone Number Field */}
        <input
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          value={value}
          onChange={handleChange}
          disabled={disabled}
          placeholder="98765 43210"
          className="w-full min-w-0 bg-transparent text-[15px] sm:text-base text-[#17231D] font-bold tracking-[0.12em] tabular-nums placeholder:text-[#9CA3AF] placeholder:font-medium placeholder:tracking-normal outline-none disabled:cursor-not-allowed"
          maxLength={10}
        />

        {/* Status / Quick Clear */}
        <div className="flex items-center gap-1.5 shrink-0">
          {isComplete && (
            <CheckCircle2 className="w-5 h-5 text-[#008C52] animate-popIn" />
          )}
          {!disabled && value.length > 0 && (
            <button
              type="button"
              onClick={() => onChange('')}
              aria-label="Clear mobile number"
              className="w-7 h-7 rounded-full text-[#718078] hover:text-[#17231D] hover:bg-[#F1FAF5] flex items-center justify-center transition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {error && (
        <p className="text-xs text-[#DC4C4C] font-semibold animate-fadeIn">{error}</p>
      )}
      {!error && helperText && (
        <p className="text-xs text-[#718078]">{helperText}</p>
      )}
    </div>
  );
};
