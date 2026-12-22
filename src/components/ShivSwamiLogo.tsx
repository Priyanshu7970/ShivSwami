import React from "react";

interface ShivSwamiLogoProps {
  className?: string;
  showText?: boolean;
}

export const ShivSwamiLogo: React.FC<ShivSwamiLogoProps> = ({
  className = "h-10 w-10",
  showText = true,
}) => {
  return (
    <div className="flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Shiv Swami RO Purifier Logo"
      >
        <defs>
          <linearGradient
            id="shivSwamiGrad"
            x1="8"
            y1="4"
            x2="56"
            y2="60"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="29" fill="url(#shivSwamiGrad)" />
        <path
          d="M32 13C32 13 17 30.2 17 40.5C17 48.8 23.7 55.5 32 55.5C40.3 55.5 47 48.8 47 40.5C47 30.2 32 13 32 13Z"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
        <path
          d="M25.5 41.5L30 46L39.5 35.5"
          stroke="#0284C7"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showText && (
        <div className="leading-tight">
          <div className="text-lg font-extrabold tracking-tight text-slate-900">
            Shiv Swami <span className="text-sky-600">RO</span>
          </div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
            Purifier &amp; Softeners
          </div>
        </div>
      )}
    </div>
  );
};