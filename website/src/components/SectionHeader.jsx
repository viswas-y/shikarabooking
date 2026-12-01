import React from 'react';

/**
 * Shared section header matching the alleppeygt.com editorial model:
 * tracked uppercase #004730 eyebrow with hairline rule + bold Georgia serif heading.
 */
export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  as: HeadingTag = 'h2',
  className = '',
  headingClassName = '',
  subtitleClassName = '',
}) {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'text-center max-w-2xl mx-auto' : 'text-left'} ${className}`}>
      {eyebrow && (
        <div
          className={`flex items-center gap-3 mb-3 ${
            isCentered ? 'justify-center' : 'justify-start'
          }`}
        >
          {isCentered && <span className="h-px w-8 sm:w-10 bg-[#004730]/30" aria-hidden="true" />}
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#004730] font-sans">
            {eyebrow}
          </span>
          <span className="h-px w-8 sm:w-10 bg-[#004730]/30" aria-hidden="true" />
        </div>
      )}

      <HeadingTag
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#004730] leading-[1.12] tracking-tight mb-3 ${headingClassName}`}
      >
        {title}
      </HeadingTag>

      {subtitle && (
        <p
          className={`text-sm sm:text-base text-slate-600 font-normal leading-relaxed ${
            isCentered ? 'max-w-xl mx-auto' : ''
          } ${subtitleClassName}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
