import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  darkFallback?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  darkFallback = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 p-6 text-center ${
          darkFallback
            ? 'bg-light-primary-container text-cream'
            : 'bg-light-surface-container-high text-light-primary'
        } ${className}`}
      >
        <span className="material-symbols-outlined text-3xl text-accent" aria-hidden="true">
          restaurant
        </span>
        {fallbackLabel ? (
          <span className="font-headline text-title-md">{fallbackLabel}</span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
