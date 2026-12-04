import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, Star, ArrowUpRight, MapPin, CheckCircle2 } from 'lucide-react';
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

const RIDE_HIGHLIGHTS = {
  2: {
    idealFor: 'Short Trips • No Sharing Private Boat',
    route: 'Punnamada Lake & Narrow Village Canals',
    includes: 'Captain & Fuel included • ₹2,000 full boat',
  },
  3: {
    idealFor: 'Couples & Sunsets • No Sharing Private Boat',
    route: 'Village Canals, Vembanad Lake & Sunset',
    includes: 'Captain, Fuel & Tea Stop • ₹3,000 full boat',
  },
  4: {
    idealFor: 'Full Explorer • No Sharing Private Boat',
    route: 'Kainakary, Paddy Fields & Water Lilies',
    includes: 'Captain, Fuel & Lunch Stop • ₹4,000 full boat',
  },
};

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
          SIDE-TO-SIDE HORIZONTAL SCROLL CARDS (Reference Model: media_1796372606890_3684df69.png)
          - Top crisp white info header (Title + Pill, metadata, 2-line desc, price + Book Now arrow pill)
          - Bottom rounded-top flush photo with top-center dots, frosted bottom-left pills, & bottom-right rating
          - Entrance stagger + active card spotlight + 3s photo crossfade animations
          ========================================================================= */}
      <div
        ref={scrollTrackRef}
        onScroll={handleTrackScroll}
        className="flex items-stretch gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar px-[max(8vw,calc(50%-168px))] sm:px-[calc(50%-175px)] py-4"
      >
        {rides.map((ride, idx) => {
          const photosList = (ride.boatPhotos && ride.boatPhotos.length > 0)
            ? ride.boatPhotos.slice(0, 4)
            : [{ url: ride.imageUrl, title: ride.name }];
          const activePhotoIdx = (photoSteps[ride.id] || 0) % photosList.length;
          const isActiveCard = currentIndex === idx;
          const perPersonRate = Math.round(ride.basePrice / 6);
          const badgeLabel = ride.durationHours === 3 ? 'Top rated' : 'Private Boat';
          const highlights = RIDE_HIGHLIGHTS[ride.durationHours] || {
            idealFor: 'Alleppey Backwaters • Private Boat',
            route: ride.shortDescription,
            includes: `Captain & Fuel included • ₹${ride.basePrice.toLocaleString('en-IN')} full boat`,
          };

          return (
            <article
              key={ride.id}
              ref={(el) => (cardRefs.current[idx] = el)}
              onClick={() => handleRideNavigate(ride)}
              style={{ transitionDelay: isVisible ? '0ms' : `${idx * 90}ms` }}
              className={`w-[84vw] max-w-[336px] sm:w-[350px] sm:max-w-[350px] shrink-0 snap-center bg-white rounded-[24px] overflow-hidden transition-all duration-500 ease-out hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${
                isActiveCard
                  ? 'scale-100 shadow-[0_22px_50px_-14px_rgba(15,23,42,0.16)] border border-slate-200/90'
                  : 'scale-[0.95] opacity-90 sm:opacity-95 shadow-[0_12px_30px_-12px_rgba(15,23,42,0.08)] border border-slate-200/70 hover:scale-[0.98] hover:opacity-100'
              }`}
            >
              {/* 1. Top Clean White Info Header */}
              <div className="px-5 pt-5 pb-4 sm:px-6 sm:pt-6 sm:pb-5 flex-1 flex flex-col justify-between">
                <div>
                  {/* Row 1: Title + Top-Right Outlined Pill */}
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl sm:text-[22px] font-semibold text-slate-900 tracking-tight leading-snug">
                      {ride.durationHours} Hour Ride
                    </h3>
                    <span className="px-3 py-1 rounded-full border border-slate-300 text-slate-600 text-[11px] font-medium whitespace-nowrap shrink-0">
                      {badgeLabel}
                    </span>
                  </div>

                  {/* Row 2: Friendly Sub-Label (Best For + No Sharing) */}
                  <p className="mt-1.5 text-xs text-emerald-700 font-medium">
                    {highlights.idealFor}
                  </p>

                  {/* Row 3: Scannable Route & Inclusion Highlights */}
                  <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                      <span className="leading-snug">{highlights.route}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                      <span className="leading-snug">{highlights.includes}</span>
                    </div>
                  </div>
                </div>

                {/* Row 4: Price (Left) + Black Pill CTA with White Arrow Circle (Right) */}
                <div className="mt-4 pt-1 flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg sm:text-[19px] font-semibold text-slate-900 tracking-tight">
                      ₹{perPersonRate.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-500 font-normal">
                      / person
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRideNavigate(ride);
                    }}
                    className="inline-flex items-center gap-2.5 pl-3.5 pr-1.5 py-1.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-xs font-medium shadow-sm transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer shrink-0"
                  >
                    <span>Book Now</span>
                    <span className="w-6 h-6 rounded-full bg-white text-slate-950 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" />
                    </span>
                  </button>
                </div>
              </div>

              {/* 2. Bottom Flush Rounded-Top Photo with Top Dots + Frosted Tags + Rating */}
              <div className="relative w-full h-[235px] sm:h-[250px] shrink-0 rounded-t-[20px] overflow-hidden bg-slate-900">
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

                {/* Top gradient so top-center dots stay crisp */}
                <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-black/35 to-transparent pointer-events-none" />

                {/* Top-Center Photo Switcher Dots */}
                {photosList.length > 1 && (
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
                    {photosList.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        type="button"
                        onClick={(e) => handlePhotoDotClick(e, ride.id, dotIdx)}
                        aria-label={`View photo ${dotIdx + 1} of ${ride.durationHours} hour ride`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          activePhotoIdx === dotIdx
                            ? 'w-2 bg-white shadow-xs'
                            : 'w-1.5 bg-white/45 hover:bg-white/80'
                        }`}
                      />
                    ))}
                  </div>
                )}

                {/* Bottom gradient for frosted tags & rating legibility */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />

                {/* Bottom Overlay Row: Frosted Feature Pills (Left) + Star Rating (Right) */}
                <div className="absolute bottom-3 inset-x-3.5 flex items-center justify-between gap-2 z-10">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-medium border border-white/15">
                      Up to 6 Guests
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-medium border border-white/15">
                      Life Jackets
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-white shrink-0 drop-shadow-xs">
                    <Star className="w-3.5 h-3.5 fill-white text-white" />
                    <span>{ride.rating || '4.9'}</span>
                  </div>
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
