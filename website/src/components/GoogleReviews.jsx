import React, { useRef, useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { shikaraConfig } from '../config/shikaraConfig';
import SectionHeader from './SectionHeader';

/**
 * Official 4-color Google "G" SVG mark
 */
function GoogleLogo({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function StarRow({ count = 5, sizeClass = 'h-3.5 w-3.5' }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          className={`${sizeClass} ${
            idx < Math.round(count) ? 'fill-[#FBBC05] text-[#FBBC05]' : 'fill-slate-200 text-slate-200'
          }`}
        />
      ))}
    </div>
  );
}

/**
 * Polished Guest Testimonials & Google Rating section
 */
export default function GoogleReviews() {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const { averageRating = 4.9, totalReviews = 710, reviews = [] } = shikaraConfig.googleReviewsData || {};

  const updateScrollState = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 12);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 12);
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [reviews.length]);

  const handleScroll = (direction) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.max(300, el.clientWidth * 0.78);
    el.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' });
  };

  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="relative py-12 sm:py-16 bg-[#f6f8f5] border-y border-emerald-900/10 scroll-mt-20 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* 1. Centered Editorial Section Header matching the site model */}
        <SectionHeader
          eyebrow="GUEST STORIES"
          title={
            <>
              What Our <span className="italic font-normal text-[#16A34A]">Happy Clients</span> Say
            </>
          }
          subtitle="Real stories from couples, families, and travelers who cruised Alleppey's peaceful village canals with us."
          className="mb-6 sm:mb-8"
        />

        {/* 2. Sleek Compact Google Rating Summary Pill + Desktop Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-7 sm:mb-9">
          
          {/* Google Verified Summary Pill */}
          <div className="inline-flex items-center gap-3.5 bg-white px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
              <GoogleLogo className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-3">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#004730] leading-none">
                {averageRating.toFixed(1)}
              </span>
              <div className="border-l border-slate-200 pl-3">
                <StarRow count={averageRating} sizeClass="h-3.5 w-3.5" />
                <p className="text-[11px] sm:text-xs font-medium text-slate-500 mt-1 leading-none">
                  Based on <strong className="text-slate-800">{totalReviews}+ Google reviews</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleScroll('left')}
              disabled={!canScrollLeft}
              aria-label="Previous client reviews"
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                canScrollLeft
                  ? 'bg-white border-slate-300 text-[#004730] hover:bg-[#004730] hover:text-white hover:border-[#004730] shadow-xs'
                  : 'bg-white/60 border-slate-200 text-slate-300 cursor-default'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              disabled={!canScrollRight}
              aria-label="Next client reviews"
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                canScrollRight
                  ? 'bg-[#004730] text-white hover:bg-[#083526] shadow-md hover:scale-105'
                  : 'bg-emerald-950/20 text-white/70 cursor-default'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* 3. Polished Review Cards Carousel */}
        <div
          ref={scrollContainerRef}
          onScroll={updateScrollState}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 sm:gap-5 overflow-x-auto px-4 pb-4 md:mx-0 md:px-0"
        >
          {reviews.map((review, idx) => (
            <article
              key={idx}
              className="group relative flex w-[84%] shrink-0 snap-center flex-col rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-[0_8px_28px_-10px_rgba(0,71,48,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-600/30 hover:shadow-[0_20px_40px_-12px_rgba(0,71,48,0.16)] sm:w-[46%] lg:w-[calc(33.333%-0.9rem)] xl:w-[calc(25%-0.95rem)]"
            >
              {/* Top Bar: Stars + Trip Badge */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <StarRow count={review.rating} sizeClass="h-4 w-4" />
                {review.tripTag && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#004730] bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                    {review.tripTag}
                  </span>
                )}
              </div>

              {/* Quote Accent + Review Copy */}
              <div className="relative mb-6 flex-grow">
                <Quote className="w-7 h-7 text-emerald-700/12 fill-emerald-700/10 mb-2" aria-hidden="true" />
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 font-normal">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              {/* Author & Google Verification Footer */}
              <div className="mt-auto pt-4 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#004730] to-emerald-600 text-white font-serif font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">
                  {review.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-base font-bold text-[#004730] leading-tight truncate">
                    {review.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">
                    {review.location || review.date}
                  </p>
                </div>
                <div
                  className="w-7 h-7 rounded-full bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0"
                  title="Verified Google Guest"
                >
                  <GoogleLogo className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 4. Rich Evergreen Trust & Action Banner */}
        <div className="mt-6 sm:mt-8 rounded-3xl bg-[#004730] text-white p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-lg shadow-emerald-950/15">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm">
                <GoogleLogo className="w-6 h-6" />
              </div>
              <div>
                <p className="font-serif text-lg sm:text-xl font-bold text-white leading-tight">
                  Rated {averageRating.toFixed(1)}/5 by Happy Travelers
                </p>
                <div className="flex items-center gap-1.5 text-xs text-emerald-100/90 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                  <span>{totalReviews}+ verified private Shikara journeys at Punnamada Jetty</span>
                </div>
              </div>
            </div>
          </div>

          <a
            href={shikaraConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-emerald-50 text-[#004730] font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02] active:scale-[0.98] shrink-0"
          >
            <GoogleLogo className="w-4 h-4" />
            <span>View All Reviews on Google</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </a>
        </div>

      </div>
    </section>
  );
}
