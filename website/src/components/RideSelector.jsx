import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, Users, Star, Heart, Fuel, ShieldCheck, UserCheck, Calendar } from 'lucide-react';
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
  const [favorites, setFavorites] = useState({});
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

  const toggleFavorite = (e, rideId) => {
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [rideId]: !prev[rideId] }));
  };

  return (
    <section
      id="rides"
      className="pt-8 sm:pt-10 md:pt-12 pb-12 sm:pb-16 max-w-[1440px] mx-auto scroll-mt-20 select-none overflow-x-clip"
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
        className="flex items-stretch gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar px-[max(8vw,calc(50%-160px))] sm:px-[calc(50%-165px)] py-4"
      >
        {rides.map((ride, idx) => {
          const photosList = (ride.boatPhotos && ride.boatPhotos.length > 0)
            ? ride.boatPhotos.slice(0, 4)
            : [{ url: ride.imageUrl, title: ride.name }];
          const activePhotoIdx = photoSteps[ride.id] || 0;
          const activePhoto = photosList[activePhotoIdx % photosList.length]?.url || ride.imageUrl;
          const isFav = Boolean(favorites[ride.id]);
          const perPersonRate = ride.durationHours === 2 ? 300 : Math.round(ride.basePrice / 6);

          return (
            <article
              key={ride.id}
              ref={(el) => (cardRefs.current[idx] = el)}
              onClick={() => handleRideNavigate(ride)}
              className="w-[82vw] max-w-[320px] sm:w-[330px] sm:max-w-[330px] shrink-0 snap-center bg-white rounded-[22px] sm:rounded-[24px] p-2.5 sm:p-3 shadow-[0_14px_40px_-12px_rgba(15,23,42,0.12)] hover:shadow-[0_22px_50px_-12px_rgba(0,71,48,0.18)] border border-slate-100 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col group"
            >
              {/* 1. Top Boat Photo Box matching reference card bezel + Heart toggle */}
              <div className="relative w-full aspect-[4/3] shrink-0 rounded-[14px] sm:rounded-[16px] overflow-hidden bg-slate-900">
                <img
                  src={activePhoto}
                  alt={`${ride.durationHours} Hour Private Shikara Ride`}
                  loading="eager"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 select-none pointer-events-none"
                />

                {/* Top-Right Circular White Favorite Toggle */}
                <button
                  type="button"
                  onClick={(e) => toggleFavorite(e, ride.id)}
                  aria-label={`Save ${ride.durationHours} hour ride`}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 hover:bg-white shadow-md flex items-center justify-center transition-transform hover:scale-105 active:scale-95 z-10 cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-700'
                    }`}
                  />
                </button>

                {/* Subtle bottom vignette so mini dots stay legible */}
                <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

                {/* Bottom-Center Mini Photo Switcher Dots */}
                {photosList.length > 1 && (
                  <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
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

              {/* 2. Card Content matching Ocean View Suite layout */}
              <div className="px-2 pt-3.5 pb-1.5 flex-1 flex flex-col justify-between">
                <div>
                  {/* Title */}
                  <h3 className="text-lg sm:text-[19px] font-bold text-slate-900 tracking-tight leading-snug">
                    {ride.durationHours} Hour Ride
                  </h3>

                  {/* Rating Line */}
                  <div className="mt-1 flex items-center gap-1.5 text-sm">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" />
                    <span className="font-bold text-slate-900">
                      {ride.rating || '4.9'}
                    </span>
                    <span className="text-slate-500 font-normal">
                      ({ride.reviewsCount || '180+'})
                    </span>
                  </div>

                  {/* Feature Rows */}
                  <div className="mt-3.5 space-y-2 text-[13px] sm:text-sm text-slate-600">
                    <div className="flex items-center gap-4 flex-wrap">
                      <span className="inline-flex items-center gap-2">
                        <Users className="w-4 h-4 text-slate-500 shrink-0" />
                        <span>Up to 6 guests</span>
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-slate-500 shrink-0" />
                        <span>Captain</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Fuel className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>Fuel included</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>Life jackets</span>
                    </div>
                  </div>
                </div>

                {/* 3. Divider + Bottom Price & Green Book Now CTA */}
                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="leading-none">
                    <div className="text-xl sm:text-[22px] font-extrabold text-slate-900 tracking-tight">
                      ₹{perPersonRate.toLocaleString('en-IN')}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      / per person
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRideNavigate(ride);
                    }}
                    className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm flex items-center gap-2 shadow-md shadow-emerald-600/20 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shrink-0"
                  >
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>Book Now</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Animated Seasonal Booking Offer Pill (alleppeygt.com snowfall banner model) */}
      <div className="mt-6 sm:mt-8 flex justify-center px-3">
        <a
          href="#booking-widget"
          className="relative overflow-hidden inline-flex items-center justify-center gap-2.5 sm:gap-3 bg-gradient-to-r from-[#0a2d4a]/95 to-[#0e5478]/95 backdrop-blur-[10px] px-5 sm:px-7 py-2.5 sm:py-3 rounded-full border border-[#1a7aad]/40 shadow-[0_0_20px_rgba(14,84,120,0.4)] hover:shadow-[0_0_28px_rgba(14,84,120,0.65)] transition-all duration-300 hover:scale-[1.01] max-w-full text-center"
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

          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 animate-pulse relative z-10 shrink-0" />
          <span className="text-white font-medium tracking-wide text-xs sm:text-sm md:text-base drop-shadow-md relative z-10">
            Winter is Coming: <span className="font-bold">Book now &amp; hold for just ₹1,000.</span> Pay balance at check-in.
          </span>
        </a>
      </div>
    </section>
  );
}
