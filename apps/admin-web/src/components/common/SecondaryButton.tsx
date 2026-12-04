import React from 'react';

export interface SecondaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  title?: string;
  children?: React.ReactNode;
  variant?: 'outline' | 'ghost' | 'light';
  fullWidth?: boolean;
}

export const SecondaryButton: React.FC<SecondaryButtonProps> = ({
  title,
  children,
  variant = 'outline',
  fullWidth = true,
  className = '',
  ...props
}) => {
  const content = children || title;

  const variantStyles =
    variant === 'outline'
      ? 'border border-[#E1EAE5] bg-white text-[#17231D] hover:bg-[#F1FAF5] hover:border-[#008C52]'
      : variant === 'light'
      ? 'bg-[#E7F6EE] text-[#006B40] hover:bg-[#D4EFE0]'
      : 'bg-transparent text-[#718078] hover:text-[#17231D] hover:bg-gray-100';

  return (
    <button
      className={`h-12 rounded-[12px] font-semibold text-sm transition-all duration-150 flex items-center justify-center gap-2 px-4 active:scale-[0.99] disabled:opacity-50 ${variantStyles} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      {content}
    </button>
  );
};
