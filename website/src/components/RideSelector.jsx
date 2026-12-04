import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, Users, Star, Fuel, ShieldCheck, UserCheck, MapPin } from 'lucide-react';
import { shikaraConfig } from '../config/shikaraConfig';
import SectionHeader from './SectionHeader';

const SNOWFLAKES = [
  { left: '4%', size: 17, sway: '6px', duration: '3.4s', delay: '0s' },
  { left: '12%', size: 22, sway: '-8px', duration: '4.1s', delay: '1.2s' },
  { left: '22%', size: 13, sway: '5px', duration: '3.2s', delay: '0.5s' },
  { left: '33%', size: 17, sway: '-6px', duration: '4.4s', delay: '2.0s' },
  { left: '44%', size: 22, sway: '8px', duration: '3.6s', delay: '0.3s' },
  { left: '55%', size: 13, sway: '-5px', duration: '3.9s', delay: '1.6s' },
  { left: '65%', size: 17, sway: '7px', duration: '3.3s', delay: '0.9s' },
  { left: '75%', size: 22, sway: '-7px', duration: '4.2s', delay: '2.3s' },
  { left: '85%', size: 14, sway: '5px', duration: '3.5s', delay: '0.7s' },
  { left: '94%', size: 17, sway: '-6px', duration: '4.0s', delay: '1.4s' },
];

export default function RideSelector({ onSelectDuration, onNavigate }) {
  const rides = shikaraConfig.rides || [];

  const [currentIndex, setCurrentIndex] = useState(1); // 3 Hours default centered
  const [isPaused, setIsPaused] = useState(false);
  const [photoSteps, setPhotoSteps] = useState({});
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const directionRef = useRef(1); // Side-to-side ping-pong direction (+1 right, -1 left)

  const scrollTrackRef = useRef(null);
  const cardRefs = useRef([]);
  const isProgrammaticScroll = useRef(false);

  const scrollToCard = useCallback((idx, smooth = true) => {
    const track = scrollTrackRef.current;
    const card = cardRefs.current[idx];
    if (!track || !card) return;

    const targetLeft = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
    isProgrammaticScroll.current = true;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: smooth ? 'smooth' : 'auto',
    });
    setCurrentIndex(idx);

    setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, smooth ? 600 : 50);
  }, []);

  // Center the Popular 3h ride on initial load without scrolling the page vertically
  useEffect(() => {
    const timer = setTimeout(() => {
      scrollToCard(1, false);
    }, 60);
    return () => clearTimeout(timer);
  }, [scrollToCard]);

  // Gentle side-to-side auto scroll animation when idle (pauses on hover/touch)
  useEffect(() => {
    if (isPaused || rides.length <= 1) return;
    const timer = setInterval(() => {
      let nextIdx = currentIndex + directionRef.current;
      if (nextIdx >= rides.length) {
        directionRef.current = -1;
        nextIdx = rides.length - 2;
      } else if (nextIdx < 0) {
        directionRef.current = 1;
        nextIdx = 1;
      }
      scrollToCard(nextIdx, true);
    }, 3600);

    return () => clearInterval(timer);
  }, [isPaused, currentIndex, rides.length, scrollToCard]);

  // Smooth entrance animation when Cards section enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Gentle automatic boat interior/exterior photo crossfade every 3s
  useEffect(() => {
    if (isPaused || rides.length === 0) return;
    const timer = setInterval(() => {
      setPhotoSteps((prev) => {
        const next = { ...prev };
        rides.forEach((ride) => {
          const count = ride.boatPhotos && ride.boatPhotos.length > 0 ? Math.min(4, ride.boatPhotos.length) : 1;
          if (count > 1) {
            next[ride.id] = ((prev[ride.id] || 0) + 1) % count;
          }
        });
        return next;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused, rides]);

  // Sync active tab when user scrolls horizontally by hand
  const handleTrackScroll = () => {
    if (isProgrammaticScroll.current) return;
    const track = scrollTrackRef.current;
    if (!track) return;

    const centerX = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const dist = Math.abs(centerX - cardCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== currentIndex) {
      setCurrentIndex(closestIdx);
    }
  };

  const handleRideNavigate = (ride) => {
    if (onSelectDuration) onSelectDuration(ride.durationHours);
    if (onNavigate) {
      onNavigate(`/shikara-ride-${ride.durationHours}-hours`);
    }
  };

  const handlePhotoDotClick = (e, rideId, dotIdx) => {
    e.stopPropagation();
    setPhotoSteps((prev) => ({ ...prev, [rideId]: dotIdx }));
  };

  return (
    <section
      id="rides"
      ref={sectionRef}
      className="pt-8 sm:pt-10 md:pt-12 pb-2 sm:pb-3 max-w-[1440px] mx-auto scroll-mt-20 select-none overflow-x-clip"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setTimeout(() => setIsPaused(false), 2500)}
    >
      {/* Section Header */}
      <SectionHeader
        eyebrow="CRUISE DURATION"
        title={
          <>
            Choose Your <span className="italic font-normal text-[#16A34A]">Cruise</span>
          </>
        }
        subtitle="Private Shikara rides for 2, 3, or 4 hours. Swipe side-to-side or tap any card to book."
        className="mb-6 sm:mb-8 px-4"
      />

      {/* Quick Duration Tabs + Side Arrows */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 mb-5 sm:mb-7 px-4">
        <button
          type="button"
          onClick={() => scrollToCard(Math.max(0, currentIndex - 1), true)}
          disabled={currentIndex === 0}
          aria-label="Scroll left"
          className={`hidden sm:flex w-8 h-8 rounded-full border items-center justify-center transition-all cursor-pointer ${
            currentIndex === 0
              ? 'border-slate-200 text-slate-300 bg-white/50 cursor-default'
              : 'border-slate-300 text-slate-700 bg-white hover:bg-slate-100 shadow-2xs'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-1">
          {rides.map((ride, idx) => {
            const isSelected = currentIndex === idx;
            return (
              <button
                key={ride.id}
                type="button"
                onClick={() => {
                  scrollToCard(idx, true);
                  if (onSelectDuration) onSelectDuration(ride.durationHours);
                }}
                className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#163b2f] text-white shadow-md scale-105'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/90 shadow-2xs'
                }`}
              >
                <span>{ride.durationLabel}</span>
                {ride.isPopular && (
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded-full uppercase tracking-wider font-extrabold ${
                      isSelected ? 'bg-amber-400 text-slate-950' : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    Popular
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollToCard(Math.min(rides.length - 1, currentIndex + 1), true)}
          disabled={currentIndex === rides.length - 1}
          aria-label="Scroll right"
          className={`hidden sm:flex w-8 h-8 rounded-full border items-center justify-center transition-all cursor-pointer ${
            currentIndex === rides.length - 1
              ? 'border-slate-200 text-slate-300 bg-white/50 cursor-default'
              : 'border-slate-300 text-slate-700 bg-white hover:bg-slate-100 shadow-2xs'
          }`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* =========================================================================
          SIDE-TO-SIDE HORIZONTAL SCROLL CARDS (Reference Model: media_1796294631460_d97d1dc4.png)
          - Smooth horizontal snap scrolling with left/right peeking cards
          - Clean white card -> Square/4:3.6 photo with top-left badge & bottom dots -> Title + Price pill -> 2-line desc -> 2 tags -> Full-width Book Now pill
          ========================================================================= */}
      <div
        ref={scrollTrackRef}
        onScroll={handleTrackScroll}
        className="flex items-stretch gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar px-[max(7vw,calc(50%-180px))] sm:px-[calc(50%-188px)] py-4"
      >
        {rides.map((ride, idx) => {
          const photosList = (ride.boatPhotos && ride.boatPhotos.length > 0)
            ? ride.boatPhotos.slice(0, 4)
            : [{ url: ride.imageUrl, title: ride.name }];
          const activePhotoIdx = (photoSteps[ride.id] || 0) % photosList.length;
          const isActiveCard = currentIndex === idx;
          const perPersonRate = Math.round(ride.basePrice / 6);
          const badgeLabel = ride.durationHours === 3 ? 'Most Popular' : 'Private Boat';

          return (
            <article
              key={ride.id}
              ref={(el) => (cardRefs.current[idx] = el)}
              onClick={() => handleRideNavigate(ride)}
              style={{ transitionDelay: isVisible ? '0ms' : `${idx * 90}ms` }}
              className={`w-[86vw] max-w-[360px] sm:w-[376px] sm:max-w-[376px] shrink-0 snap-center bg-white rounded-[20px] p-3 sm:p-3.5 transition-all duration-500 ease-out hover:-translate-y-1.5 cursor-pointer flex flex-col group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${
                isActiveCard
                  ? 'scale-100 shadow-[0_20px_48px_-12px_rgba(22,74,55,0.20)] border border-emerald-200/90 ring-1 ring-[#16A34A]/15'
                  : 'scale-[0.95] opacity-90 sm:opacity-95 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.08)] border border-slate-200/80 hover:scale-[0.98] hover:opacity-100'
              }`}
            >
              {/* 1. Landscape Photo Frame with Smooth Crossfade Slideshow + Top-Left White Pill Badge */}
              <div className="relative w-full aspect-[16/10] shrink-0 rounded-[14px] overflow-hidden bg-slate-900">
                {photosList.map((photo, pIdx) => {
                  const isCurrentPhoto = pIdx === activePhotoIdx;
                  return (
                    <img
                      key={photo.url || pIdx}
                      src={photo.url || ride.imageUrl}
                      alt={`${ride.durationHours} Hour Private Shikara Ride`}
                      loading="eager"
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out select-none pointer-events-none ${
                        isCurrentPhoto
                          ? 'opacity-100 scale-100 group-hover:scale-105'
                          : 'opacity-0 scale-105'
                      }`}
                    />
                  );
                })}

                {/* Top-Left Crisp White Tag */}
                <span className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-xs text-slate-800 text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-xs z-10 inline-flex items-center gap-1.5">
                  {isActiveCard && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
                  )}
                  <span>{badgeLabel}</span>
                </span>

                {/* Subtle bottom vignette for photo dots */}
                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/35 to-transparent pointer-events-none" />

                {/* Bottom-Center Mini Photo Switcher Dots */}
                {photosList.length > 1 && (
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
                    {photosList.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        type="button"
                        onClick={(e) => handlePhotoDotClick(e, ride.id, dotIdx)}
                        aria-label={`View photo ${dotIdx + 1} of ${ride.durationHours} hour ride`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          activePhotoIdx === dotIdx
                            ? 'w-3.5 bg-white shadow-xs'
                            : 'w-1.5 bg-white/55 hover:bg-white/85'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* 2. Content Body matching 2nd Reference Photo */}
              <div className="pt-3.5 px-1 pb-0.5 flex-1 flex flex-col justify-between">
                <div>
                  {/* Micro Location & Rating Line */}
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 truncate">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">Alleppey Backwaters</span>
                    </span>
                    <span className="inline-flex items-center gap-1 shrink-0 font-semibold text-slate-800">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{ride.rating || '4.9'}</span>
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-1 text-lg sm:text-[19px] font-semibold text-slate-900 tracking-tight leading-snug">
                    {ride.durationHours} Hour Ride
                  </h3>

                  {/* Horizontal Specs Row */}
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-2.5 gap-y-1.5 text-[11px] sm:text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>Up to 6 guests</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>Captain</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Fuel className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>Fuel</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>Life jackets</span>
                    </span>
                  </div>
                </div>

                {/* 3. Clean Footer Row: Price (Left) + Deep Green CTA Button (Right) */}
                <div className="mt-4 pt-1 flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl sm:text-[22px] font-semibold text-slate-900 tracking-tight">
                      ₹{perPersonRate.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-slate-500 font-normal">
                      / person
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRideNavigate(ride);
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-[0_6px_18px_rgba(37,211,102,0.32)] transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer shrink-0"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
                      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.16 8.16 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.42 0-2.81-.37-4.04-1.07l-.29-.17-3.12.82.83-3.04-.19-.3a8.15 8.15 0 0 1-1.25-4.47c0-4.54 3.7-8.25 8.24-8.25zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.25-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08s.89 2.41 1.01 2.58c.13.17 1.75 2.67 4.24 3.75.59.26 1.05.41 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.59.21-1.09.15-1.19-.06-.1-.23-.17-.48-.29z" />
                    </svg>
                    <span>Book Now</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Animated Seasonal Booking Offer Pill (centered between Rides & Gallery) */}
      <div className="mt-7 sm:mt-9 flex justify-center px-4">
        <a
          href="#booking-widget"
          className="relative overflow-hidden inline-flex items-center justify-center gap-2 sm:gap-2.5 bg-gradient-to-r from-[#0a2d4a]/95 to-[#0e5478]/95 backdrop-blur-[10px] px-4 sm:px-6 py-2.5 rounded-2xl sm:rounded-full border border-[#1a7aad]/40 shadow-[0_0_20px_rgba(14,84,120,0.35)] hover:shadow-[0_0_28px_rgba(14,84,120,0.6)] transition-all duration-300 hover:scale-[1.01] max-w-[94vw] sm:max-w-fit mx-auto text-center"
        >
          {SNOWFLAKES.map((flake, i) => (
            <svg
              key={i}
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              className="absolute top-0 pointer-events-none"
              style={{
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                '--sway': flake.sway,
                animation: `snowfall ${flake.duration} linear ${flake.delay} infinite`,
              }}
              aria-hidden="true"
            >
              <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 2l-2.5 2.5M12 2l2.5 2.5M12 22l-2.5-2.5M12 22l2.5-2.5M3.3 7l3.4-.5M3.3 7l.9 3.3M20.7 17l-3.4.5M20.7 17l-.9-3.3M3.3 17l3.4.5M3.3 17l.9-3.3M20.7 7l-3.4-.5M20.7 7l-.9 3.3" />
            </svg>
          ))}

          <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse relative z-10 shrink-0" />
          <span className="text-white font-medium tracking-wide text-xs sm:text-sm drop-shadow-md relative z-10 leading-snug">
            Winter is Coming:{' '}
            <span className="font-bold">Book now &amp; hold for just ₹1,000.</span>{' '}
            <span className="block sm:inline">Pay balance at check-in.</span>
          </span>
        </a>
      </div>
    </section>
  );
}
