import React from 'react';

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  helperText?: string;
}

export const PhoneInput: React.FC<PhoneInputProps> = ({
  value,
  onChange,
  label = 'Mobile Number',
  error,
  helperText,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
    onChange(cleaned);
  };

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-xs font-semibold text-[#17231D]">
          {label}
        </label>
      )}
      <div
        className={`h-12 rounded-[10px] bg-[#F8FBF9] border px-3 flex items-center transition-colors focus-within:border-[#008C52] focus-within:ring-1 focus-within:ring-[#008C52] ${
          error ? 'border-[#DC4C4C]' : 'border-[#E1EAE5]'
        }`}
      >
        <div className="flex items-center gap-1.5 pr-2.5 border-r border-[#E1EAE5] flex-shrink-0">
          <span className="text-base">🇮🇳</span>
          <span className="text-sm font-semibold text-[#17231D]">+91</span>
        </div>
        <input
          type="tel"
          value={value}
          onChange={handleChange}
          placeholder="Enter 10-digit mobile number"
          className="w-full pl-3 bg-transparent text-sm text-[#17231D] font-medium tracking-wider placeholder-[#718078]/70 outline-none"
          maxLength={10}
        />
      </div>
      {error && <p className="text-xs text-[#DC4C4C] font-medium">{error}</p>}
      {!error && helperText && <p className="text-xs text-[#718078]">{helperText}</p>}
    </div>
  );
};
