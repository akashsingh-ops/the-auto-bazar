import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface PartImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  objectFit?: 'contain' | 'cover';
  compact?: boolean;
}

export function PartImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  objectFit = 'contain',
  compact = false,
}: PartImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`${aspectClass} w-full bg-[#EEF2F6] flex flex-col items-center justify-center text-center px-3 select-none ${className}`}
        role="img"
        aria-label={`${alt} — photo unavailable`}
      >
        <ImageOff
          className={compact ? 'w-5 h-5 text-ink-subtle mb-1' : 'w-8 h-8 text-ink-subtle mb-2'}
          strokeWidth={1.6}
        />
        {!compact && (
          <>
            <span className="text-xs font-medium text-ink-muted">Photo awaited</span>
            <span className="text-[11px] text-ink-subtle mt-0.5">Ask on WhatsApp for live photo</span>
          </>
        )}
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full bg-canvas overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`w-full h-full transition-transform duration-200 ${
          objectFit === 'cover' ? 'object-cover' : 'object-contain'
        }`}
      />
    </div>
  );
}
