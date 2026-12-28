import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackSubtitle,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FFFBF8] via-[#FAF2ED] to-[#EEF7F8]"
      >
        <UtensilsCrossed
          className="w-7 h-7 text-[#007C85]/70 mb-3"
          strokeWidth={1.5}
        />
        <p className="font-display text-xl font-bold text-[#1F1213] leading-snug max-w-[16ch]">
          {fallbackTitle || alt}
        </p>
        {fallbackSubtitle && (
          <p className="mt-1.5 text-xs text-[#4D3B3C] leading-relaxed max-w-[24ch]">
            {fallbackSubtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
