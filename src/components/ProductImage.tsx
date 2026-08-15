import React, { useState } from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
  fallbackInitials: string;
  bgColor?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  fallbackInitials,
  bgColor = '#1F2937',
  size = 'md',
  className = ''
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Sizing definitions matching requirements:
  // Desktop: 70-100px, Mobile: 60-80px, modal: larger
  const sizeClasses = {
    sm: 'w-12 h-12 text-sm',
    md: 'w-16 h-16 sm:w-20 sm:h-20 text-base sm:text-lg',
    lg: 'w-20 h-20 sm:w-24 sm:h-24 text-xl sm:text-2xl',
    xl: 'w-24 h-24 sm:w-28 sm:h-28 text-2xl sm:text-3xl'
  };

  const getFallbackGradient = (initials: string, baseColor?: string) => {
    if (baseColor && baseColor !== '#000000' && baseColor !== '#18181B') {
      return baseColor;
    }
    const colors = [
      'linear-gradient(135deg, #EF4444 0%, #991B1B 100%)',
      'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
      'linear-gradient(135deg, #10B981 0%, #047857 100%)',
      'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
      'linear-gradient(135deg, #F59E0B 0%, #B45309 100%)',
      'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)'
    ];
    let hash = 0;
    for (let i = 0; i < initials.length; i++) {
      hash = initials.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  const resolveSrc = (path: string) => {
    if (path.startsWith('/') && !path.startsWith('http')) {
      const base = import.meta.env.BASE_URL.replace(/\/$/, '');
      return `${base}${path}`;
    }
    return path;
  };

  return (
    <div 
      className={`relative rounded-2xl flex items-center justify-center shrink-0 overflow-hidden select-none transition-transform duration-300 ${sizeClasses[size]} ${className}`}
    >
      {/* Loading Skeleton */}
      {isLoading && !hasError && (
        <div className="absolute inset-0 bg-neutral-800/80 animate-pulse rounded-2xl flex items-center justify-center">
          <div className="w-6 h-6 rounded-full border-2 border-red-500/30 border-t-red-500 animate-spin" />
        </div>
      )}

      {/* Main Image */}
      {!hasError ? (
        <img
          src={resolveSrc(src)}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          className={`w-full h-full object-contain p-0.5 rounded-2xl transition-opacity duration-300 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          }`}
        />
      ) : (
        /* Reliable Fallback Logo Tile */
        <div 
          className="w-full h-full rounded-2xl flex flex-col items-center justify-center p-2 text-white font-heading font-black shadow-inner border border-white/10"
          style={{ background: getFallbackGradient(fallbackInitials, bgColor) }}
        >
          <span className="leading-none tracking-wider uppercase drop-shadow-md">
            [{fallbackInitials}]
          </span>
          <span className="text-[9px] font-semibold tracking-tight text-white/90 text-center truncate max-w-full px-1 mt-1">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
};
