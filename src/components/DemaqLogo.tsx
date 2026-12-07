import React from 'react';
import { useApp } from '../context/AppContext';
import logoOnDark from '../assets/brand/demaq-logo-on-dark.webp';
import logoOnLight from '../assets/brand/demaq-logo-on-light.webp';
import markOnDark from '../assets/brand/demaq-mark-on-dark.webp';
import markOnLight from '../assets/brand/demaq-mark-on-light.webp';

export interface DemaqLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  theme?: 'dark' | 'light';
  ariaLabel?: string;
}

/**
 * The official DemaQ Digital Solution logo (supplied artwork).
 * The original has a white wordmark for dark backgrounds; the light-theme copy is the same
 * artwork with the white lettering and robot outline set in dark slate.
 */
export const DemaqLogo: React.FC<DemaqLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  theme: propTheme,
  ariaLabel = 'DemaQ Digital Solution'
}) => {
  const { theme: appTheme } = useApp();
  const isLight = (propTheme || appTheme) === 'light';

  const heights = showText
    ? { sm: 'h-9 sm:h-10', md: 'h-10 sm:h-11', lg: 'h-13 sm:h-14', xl: 'h-18 sm:h-20' }
    : { sm: 'h-8', md: 'h-9 sm:h-10', lg: 'h-12 sm:h-13', xl: 'h-16 sm:h-18' };

  const src = showText ? (isLight ? logoOnLight : logoOnDark) : (isLight ? markOnLight : markOnDark);

  return (
    <img
      src={src}
      alt={showText ? ariaLabel : ''}
      aria-hidden={showText ? undefined : true}
      width={showText ? 511 : 120}
      height={showText ? 160 : 128}
      decoding="async"
      draggable={false}
      className={`inline-block w-auto ${heights[size]} select-none ${className}`}
    />
  );
};

export default DemaqLogo;
