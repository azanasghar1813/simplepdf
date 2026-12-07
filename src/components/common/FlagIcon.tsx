import React from 'react';

interface FlagIconProps {
  countryCode: string;
  className?: string;
  title?: string;
}

export const FlagIcon: React.FC<FlagIconProps> = ({
  countryCode,
  className = 'w-5 h-3.5',
  title,
}) => {
  const code = (countryCode || '').toUpperCase();

  switch (code) {
    case 'US':
      return (
        <svg
          viewBox="0 0 640 480"
          className={`inline-block overflow-hidden rounded-[2px] shadow-2xs border border-black/10 flex-shrink-0 ${className}`}
          role="img"
          aria-label={title || 'United States Flag'}
        >
          <g fillRule="evenodd">
            <path fill="#bd3d44" d="M0 0h640v480H0z" />
            <path
              stroke="#fff"
              strokeWidth="37"
              d="M0 55.4h640M0 129.2h640M0 203h640M0 277h640M0 350.8h640M0 424.6h640"
            />
            <path fill="#192f5d" d="M0 0h260v258.5H0z" />
            <g fill="#fff">
              <circle cx="40" cy="40" r="10" />
              <circle cx="100" cy="40" r="10" />
              <circle cx="160" cy="40" r="10" />
              <circle cx="220" cy="40" r="10" />
              <circle cx="70" cy="95" r="10" />
              <circle cx="130" cy="95" r="10" />
              <circle cx="190" cy="95" r="10" />
              <circle cx="40" cy="150" r="10" />
              <circle cx="100" cy="150" r="10" />
              <circle cx="160" cy="150" r="10" />
              <circle cx="220" cy="150" r="10" />
              <circle cx="70" cy="205" r="10" />
              <circle cx="130" cy="205" r="10" />
              <circle cx="190" cy="205" r="10" />
            </g>
          </g>
        </svg>
      );

    case 'ES':
      return (
        <svg
          viewBox="0 0 640 480"
          className={`inline-block overflow-hidden rounded-[2px] shadow-2xs border border-black/10 flex-shrink-0 ${className}`}
          role="img"
          aria-label={title || 'Spain Flag'}
        >
          <path fill="#c60b1e" d="M0 0h640v480H0z" />
          <path fill="#ffc400" d="M0 120h640v240H0z" />
        </svg>
      );

    case 'BR':
    case 'PT':
      return (
        <svg
          viewBox="0 0 640 480"
          className={`inline-block overflow-hidden rounded-[2px] shadow-2xs border border-black/10 flex-shrink-0 ${className}`}
          role="img"
          aria-label={title || 'Brazil Flag'}
        >
          <path fill="#009b3a" d="M0 0h640v480H0z" />
          <path fill="#fedf00" d="M320 40L600 240L320 440L40 240z" />
          <circle cx="320" cy="240" r="110" fill="#002776" />
          <path
            d="M215 250 C260 215, 380 215, 425 255 C390 230, 250 230, 215 250 Z"
            fill="#ffffff"
          />
        </svg>
      );

    case 'DE':
      return (
        <svg
          viewBox="0 0 640 480"
          className={`inline-block overflow-hidden rounded-[2px] shadow-2xs border border-black/10 flex-shrink-0 ${className}`}
          role="img"
          aria-label={title || 'Germany Flag'}
        >
          <path fill="#000" d="M0 0h640v160H0z" />
          <path fill="#dd0000" d="M0 160h640v160H0z" />
          <path fill="#ffce00" d="M0 320h640v160H0z" />
        </svg>
      );

    case 'FR':
      return (
        <svg
          viewBox="0 0 640 480"
          className={`inline-block overflow-hidden rounded-[2px] shadow-2xs border border-black/10 flex-shrink-0 ${className}`}
          role="img"
          aria-label={title || 'France Flag'}
        >
          <path fill="#0055a5" d="M0 0h213.3v480H0z" />
          <path fill="#fff" d="M213.3 0h213.4v480H213.3z" />
          <path fill="#ef4135" d="M426.7 0H640v480H426.7z" />
        </svg>
      );

    case 'SA':
    case 'AR':
      return (
        <svg
          viewBox="0 0 640 480"
          className={`inline-block overflow-hidden rounded-[2px] shadow-2xs border border-black/10 flex-shrink-0 ${className}`}
          role="img"
          aria-label={title || 'Saudi Arabia Flag'}
        >
          <path fill="#006c35" d="M0 0h640v480H0z" />
          <g fill="#ffffff">
            <path d="M160 210 Q320 180 480 210 Q320 195 160 210 Z" />
            <path d="M170 300 H470 Q485 300 470 293 H200 L185 285 L180 300 L160 300 Q155 305 160 310 L180 310 L185 320 L200 307 H470 Q485 300 470 300 Z" />
          </g>
        </svg>
      );

    case 'IN':
      return (
        <svg
          viewBox="0 0 640 480"
          className={`inline-block overflow-hidden rounded-[2px] shadow-2xs border border-black/10 flex-shrink-0 ${className}`}
          role="img"
          aria-label={title || 'India Flag'}
        >
          <path fill="#ff9933" d="M0 0h640v160H0z" />
          <path fill="#ffffff" d="M0 160h640v160H0z" />
          <path fill="#128807" d="M0 320h640v160H0z" />
          <circle cx="320" cy="240" r="46" fill="none" stroke="#000080" strokeWidth="8" />
        </svg>
      );

    case 'PK':
      return (
        <svg
          viewBox="0 0 640 480"
          className={`inline-block overflow-hidden rounded-[2px] shadow-2xs border border-black/10 flex-shrink-0 ${className}`}
          role="img"
          aria-label={title || 'Pakistan Flag'}
        >
          <path fill="#ffffff" d="M0 0h160v480H0z" />
          <path fill="#01411c" d="M160 0h480v480H160z" />
          <g transform="translate(400, 240) rotate(-40)">
            <circle cx="0" cy="0" r="95" fill="#ffffff" />
            <circle cx="28" cy="-12" r="88" fill="#01411c" />
            <polygon
              points="65,-40 76,-10 106,-10 82,8 91,38 65,20 40,38 49,8 24,-10 54,-10"
              fill="#ffffff"
            />
          </g>
        </svg>
      );

    default:
      return (
        <span className="inline-flex items-center justify-center font-mono font-bold text-[9px] uppercase bg-slate-200 text-slate-700 rounded-[2px] px-1 py-0.5 border border-slate-300">
          {code || '??'}
        </span>
      );
  }
};
