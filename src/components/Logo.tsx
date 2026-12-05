import React from 'react';

interface LogoProps {
  compact?: boolean;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({ compact = false, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 text-left focus:outline-none group cursor-pointer"
    >
      <svg
        viewBox="0 0 84 56"
        className={compact ? 'h-9 w-13 shrink-0' : 'h-10 w-15 shrink-0'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Golden Sun Arch */}
        <path
          d="M12 28C16 14 31 6 46 11"
          stroke="#F59E0B"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="33" cy="18" r="5" fill="#FBBF24" />
        {/* Cable Car Line & Cabin */}
        <line x1="47" y1="14" x2="77" y2="23" stroke="#1E293B" strokeWidth="1.5" />
        <rect x="61" y="21" width="9" height="7" rx="1.5" fill="#0284C7" />
        <line x1="65.5" y1="19" x2="65.5" y2="21" stroke="#1E293B" strokeWidth="1.5" />
        {/* Back Mountain */}
        <path d="M8 42L27 19L45 36L57 24L75 42H8Z" fill="#15803D" />
        {/* Front Mountain */}
        <path d="M16 42L34 22L54 42H16Z" fill="#22C55E" />
        {/* Pine Trees Silhouette */}
        <path d="M11 36L14 27L17 36H11Z" fill="#166534" />
        <path d="M6 39L9 31L12 39H6Z" fill="#14532D" />
        {/* Winding Sangu River */}
        <path
          d="M2 47C18 42 26 39 38 40C27 44 21 48 16 53L2 47Z"
          fill="#0EA5E9"
        />
        <path
          d="M18 53C28 45 45 43 74 49C55 51 35 54 18 53Z"
          fill="#0284C7"
        />
      </svg>
      <div className="leading-none">
        <div className="text-[15px] sm:text-[17px] font-extrabold tracking-tight text-[#0F294A] group-hover:text-blue-700 transition-colors">
          BANDARBAN
        </div>
        <span className="mt-0.5 inline-block rounded-md bg-[#16A34A] px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-white shadow-xs">
          ONE
        </span>
      </div>
    </button>
  );
};
