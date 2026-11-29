import React from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';

export interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  title?: string;
  children?: React.ReactNode;
  showArrow?: boolean;
  withArrow?: boolean;
  loading?: boolean;
  isLoading?: boolean;
  fullWidth?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  title,
  children,
  showArrow = false,
  withArrow = false,
  loading = false,
  isLoading = false,
  fullWidth = true,
  disabled,
  className = '',
  ...props
}) => {
  const isSpinning = loading || isLoading;
  const hasArrow = showArrow || withArrow;
  const content = children || title;

  return (
    <button
      disabled={disabled || isSpinning}
      className={`h-12 rounded-[12px] bg-[#008C52] hover:bg-[#006B40] text-white font-semibold text-sm transition-all duration-150 flex items-center justify-center gap-2 px-5 shadow-sm active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      {isSpinning ? (
        <Loader2 className="w-5 h-5 animate-spin text-white" />
      ) : (
        <>
          <span>{content}</span>
          {hasArrow && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />}
        </>
      )}
    </button>
  );
};
