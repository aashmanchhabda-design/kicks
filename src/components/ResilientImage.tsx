import React, { useState } from 'react';
import { Footprints } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  loading?: 'eager' | 'lazy';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  style,
  fallbackTitle,
  fallbackSubtitle,
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0A1128] via-[#131D3D] to-[#1A0B2E] text-[#F4F1EA] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Footprints className="w-8 h-8 text-[#D4AF37] mb-3 opacity-80" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="font-serif text-lg font-medium tracking-wide text-[#F4F1EA]">
            {fallbackTitle}
          </span>
        )}
        {fallbackSubtitle && (
          <span className="font-mono text-xs text-[#F4F1EA]/60 mt-1">
            {fallbackSubtitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      onError={() => setHasError(true)}
      className={className}
      style={style}
    />
  );
};
