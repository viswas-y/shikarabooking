import React, { useRef, useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2, Award, ExternalLink } from 'lucide-react';
import { shikaraConfig } from '../config/shikaraConfig';

/**
 * Official 4-color Google "G" SVG mark
 */
function GoogleLogo({ className = 'h-6 w-6' }) {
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

function StarRow({ count = 5, sizeClass = 'h-4 w-4' }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          className={`${sizeClass} ${
            idx < Math.round(count) ? 'fill-[#FBBC05] text-[#FBBC05]' : 'fill-gray-200 text-gray-200'
          }`}
        />
      ))}
    </div>
  );
}

/**
 * Google Reviews carousel modelled after alleppeygt.com
 */
export default function GoogleReviews() {
  const scrollContainerRef = useRef(null);
  const [canScroll, setCanScroll] = useState(true);

  const { averageRating = 4.9, totalReviews = 710, reviews = [] } = shikaraConfig.googleReviewsData || {};

  useEffect(() => {
    const checkOverflow = () => {
      const el = scrollContainerRef.current;
      if (el) {
        setCanScroll(el.scrollWidth > el.clientWidth + 4);
      }
    };
    checkOverflow();
    window.addEventListener('resize', checkOverflow);
    return () => window.removeEventListener('resize', checkOverflow);
  }, [reviews.length]);

  const handleScroll = (direction) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.max(300, el.clientWidth * 0.8);
    el.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' });
  };

  if (reviews.length === 0) return null;

  return (
    <section id="google-reviews" className="bg-[#FAFBF9] py-12 sm:py-16 border-y border-gray-100 scroll-mt-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Header Row: Google Logo + Heading + Overall Rating + Arrows */}
        <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            {/* Google Badge & Title */}
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-gray-100 bg-white shadow-sm">
                <GoogleLogo className="h-7 w-7" />
              </span>
              <div>
                <h2 className="font-serif text-3xl font-bold leading-none text-[#0B3B2B] md:text-4xl tracking-tight">
                  Google Reviews
                </h2>
                <p className="mt-1.5 text-sm text-gray-500">
                  Real experiences from our guests
                </p>
              </div>
            </div>

            {/* Summary Score & Stars */}
            <div className="flex items-center gap-4 sm:pl-6 sm:border-l sm:border-gray-200">
              <span className="font-serif text-4xl font-bold leading-none text-[#0B3B2B]">
                {averageRating.toFixed(1)}
              </span>
              <div>
                <StarRow count={averageRating} sizeClass="h-4 w-4" />
                <p className="mt-1 text-sm text-gray-500">
                  {totalReviews}+ reviews
                </p>
              </div>
            </div>
          </div>

          {/* Prev / Next Controls */}
          <div className={`gap-3 self-end lg:self-auto ${canScroll ? 'flex' : 'hidden'}`}>
            <button
              type="button"
              onClick={() => handleScroll('left')}
              aria-label="Previous reviews"
              className="grid h-11 w-11 place-items-center rounded-full border border-gray-200 bg-white text-gray-600 transition-colors hover:border-[#0B5138] hover:text-[#0B5138] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              aria-label="Next reviews"
              className="grid h-11 w-11 place-items-center rounded-full bg-[#0B5138] text-white transition-colors hover:bg-[#093F2C] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>

        {/* Review Cards Carousel */}
        <div
          ref={scrollContainerRef}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:px-0"
        >
          {reviews.map((review, idx) => (
            <article
              key={idx}
              className="flex w-[85%] shrink-0 snap-center flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_1px_3px_rgba(16,24,40,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(11,81,56,0.10)] sm:w-[46%] lg:w-[calc(25%-0.75rem)]"
            >
              {/* Stars & Quote Mark */}
              <div className="mb-5 flex items-start justify-between">
                <StarRow count={review.rating} sizeClass="h-4 w-4" />
                <Quote className="h-6 w-6 shrink-0 text-[#0B5138]/25 fill-[#0B5138]/25" />
              </div>

              {/* Guest Name */}
              <h3 className="mb-3 font-serif text-lg font-bold text-[#0B3B2B] line-clamp-1">
                {review.name}
              </h3>

              {/* Review Text */}
              <p className="mb-6 text-[15px] leading-relaxed text-gray-600 line-clamp-4">
                {review.text}
              </p>

              {/* Footer: Avatar + Date + Official Google Icon */}
              <div className="mt-auto flex items-center gap-3 border-t border-gray-100 pt-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0B5138]/10 text-xs font-bold text-[#0B5138]">
                  {review.name.charAt(0)}
                </span>
                <span className="text-sm text-gray-500">
                  {review.date}
                </span>
                <GoogleLogo className="ml-auto h-4 w-4 shrink-0" />
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Trust & Google Maps Bar */}
        <div className="mt-6 flex flex-col gap-6 rounded-2xl bg-[#F1F5F0] p-6 lg:flex-row lg:items-center lg:gap-8">
          <p className="font-serif text-xl font-bold leading-snug text-[#0B3B2B] lg:border-r lg:border-gray-300 lg:pr-8">
            Memorable backwater rides,
            <br className="hidden sm:block" /> crafted personally.
          </p>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8 lg:flex-1">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#0B5138]">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#0B3B2B]">Verified reviews</p>
                <p className="text-sm text-gray-500 lg:whitespace-nowrap">Real Shikara cruise guests</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#0B5138]">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#0B3B2B] lg:whitespace-nowrap">
                  {totalReviews}+ guest ratings
                </p>
                <p className="text-sm text-gray-500 lg:whitespace-nowrap">
                  {averageRating.toFixed(1)} out of 5 on Google
                </p>
              </div>
            </div>
          </div>

          <a
            href={shikaraConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B5138] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#093F2C] lg:shrink-0"
          >
            <span>Read more reviews</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
