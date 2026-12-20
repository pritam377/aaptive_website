import React from 'react';

interface AaptiveLogoProps {
  compact?: boolean;
}

export const AaptiveLogo: React.FC<AaptiveLogoProps> = ({ compact = false }) => {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="6" fill="#0B1426" />
        <path
          d="M16 6L25.5 24.5H20.6L16 14.8L11.4 24.5H6.5L16 6Z"
          fill="#FFFFFF"
        />
        <path d="M12.7 20.5H19.3L20.8 24.5H11.2L12.7 20.5Z" fill="#316BFF" />
      </svg>
      <span
        className={`font-display font-bold tracking-tight text-light-on-surface ${
          compact ? 'text-[17px]' : 'text-[19px]'
        }`}
      >
        Aaptive Technologies
      </span>
    </span>
  );
};
