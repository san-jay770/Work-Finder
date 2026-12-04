import React from 'react';

interface StickyBottomBarProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * StickyBottomBar: Places the primary CTA at the bottom of the screen on short pages
 * and at the very end of scrollable content on tall pages (never overlapping form fields).
 */
export const StickyBottomBar: React.FC<StickyBottomBarProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`w-full mt-auto pt-6 pb-2 ${className}`}>
      {children}
    </div>
  );
};
