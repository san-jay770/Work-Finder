import React from 'react';

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  error,
  helperText,
  icon,
  className = '',
  ...props
}) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-xs font-semibold text-[#17231D]">
          {label}
        </label>
      )}
      <div
        className={`h-12 rounded-[10px] bg-[#F8FBF9] border px-3 flex items-center gap-2.5 transition-colors focus-within:border-[#008C52] focus-within:ring-1 focus-within:ring-[#008C52] ${
          error ? 'border-[#DC4C4C]' : 'border-[#E1EAE5]'
        }`}
      >
        {icon && <span className="text-[#718078] flex-shrink-0">{icon}</span>}
        <input
          className={`w-full bg-transparent text-sm text-[#17231D] placeholder-[#718078]/70 outline-none ${className}`}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-[#DC4C4C] font-medium">{error}</p>}
      {!error && helperText && <p className="text-xs text-[#718078]">{helperText}</p>}
    </div>
  );
};
