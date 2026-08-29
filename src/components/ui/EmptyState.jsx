import React from 'react';

export default function EmptyState({
  message = "No data available.",
  ctaText,
  onCtaClick,
  className = '',
}) {
  return (
    <div className={`admin-empty ${className}`}>
      <span className="mb-3 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#9b8251]">Nothing to show</span>
      <p className="mb-4 text-sm text-[#6d6a63]">{message}</p>
      {ctaText && onCtaClick && (
        <button
          onClick={onCtaClick}
          className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#171714] underline underline-offset-4 hover:text-[#9b8251]"
        >
          {ctaText}
        </button>
      )}
    </div>
  );
}
