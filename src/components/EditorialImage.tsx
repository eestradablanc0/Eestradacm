import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  fallbackLabel = 'Esme Estrada',
  className = '',
  imgClassName = '',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#ECE9DF] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center bg-[#ECE9DF] p-8 text-center"
          role="img"
          aria-label={alt}
        >
          <img
            src="/assets/aistudio/Logo_EE_ede66758.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="mb-4 h-12 w-auto object-contain opacity-85"
          />
          <span className="font-serif text-base text-[#383733]">
            {fallbackLabel}
          </span>
        </div>
      )}
    </div>
  );
};
