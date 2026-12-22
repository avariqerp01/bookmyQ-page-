import { useState } from 'react';

export function QMonogram({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="15"
        cy="15"
        r="10.5"
        stroke="currentColor"
        strokeWidth="3.8"
      />
      <path
        d="M20.2 20.2L27.5 27.5"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <circle cx="15" cy="15" r="3.2" fill="#FFCC3F" />
    </svg>
  );
}

export function IntellQBrandMark() {
  return (
    <span className="inline-flex items-center gap-2 font-[var(--font-display)] font-extrabold text-xl tracking-tight text-[#404040] whitespace-nowrap shrink-0">
      <QMonogram className="w-6 h-6 text-[#385197]" />
      <span>
        Intell<span className="text-[#385197]">Q</span>
      </span>
    </span>
  );
}

export function BookmyQBrandMark({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const isSm = size === 'sm';
  const isLg = size === 'lg';
  return (
    <span
      className={`inline-flex items-center font-[var(--font-display)] font-bold tracking-tight whitespace-nowrap shrink-0 text-[#404040] ${
        isSm
          ? 'gap-1.5 text-base'
          : isLg
          ? 'gap-2.5 text-[30px] sm:text-[32px] leading-none'
          : 'gap-2 text-[26px] leading-none'
      }`}
    >
      <QMonogram
        className={
          isSm
            ? 'w-4 h-4 text-[#385197]'
            : isLg
            ? 'w-8 h-8 text-[#385197]'
            : 'w-7 h-7 text-[#385197]'
        }
      />
      <span>
        Bookmy<span className="text-[#385197]">Q</span>
      </span>
    </span>
  );
}

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  className = 'w-full h-full object-cover',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-[#404040] flex flex-col items-center justify-center p-6 text-center text-[#F2EEE7]">
        <QMonogram className="w-8 h-8 text-[#FFCC3F] mb-3" />
        <p className="font-[var(--font-display)] font-semibold text-sm tracking-tight">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  const isExternal = /^https?:\/\//i.test(src);

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy={isExternal ? 'no-referrer' : undefined}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
