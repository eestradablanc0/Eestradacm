import React from 'react';

export const BRAND_LOGO_SRC = '/assets/aistudio/Logo_EE_ede66758.png';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '' }) => {
  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="h-7 w-auto shrink-0 object-contain"
      />
      <span className="font-serif text-[1.18rem] font-medium tracking-[-0.02em] text-[#383733]">
        Esme <span className="font-normal">Estrada</span>
      </span>
    </span>
  );
};

export const BrandMonogramMark: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center rounded-full border border-dashed border-[#BCBCB6] p-3.5 ${className}`}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt=""
        referrerPolicy="no-referrer"
        className="h-full w-full object-contain"
      />
    </div>
  );
};
