import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Star, Heart, MapPin, Send, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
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

// Minimalist route path variants for each ride duration's mini map box
const ROUTE_SVGS = [
  // 2h Village Canals
  'M 14 58 L 28 56 L 34 44 L 54 40 L 66 26 L 84 18',
  // 3h Classic Backwaters & Lake
  'M 12 60 L 24 58 L 22 44 L 38 38 L 46 24 L 68 28 L 76 14 L 90 12',
  // 4h Deep Kuttanad Explorer
  'M 12 60 L 22 50 L 18 36 L 36 30 L 42 18 L 62 24 L 74 36 L 86 22 L 94 12',
];

const LEVEL_STYLES = [
  { label: 'Canal Glimpse', barWidth: '48%', barColor: 'bg-emerald-400' },
  { label: 'Most Popular', barWidth: '72%', barColor: 'bg-sky-400' },
  { label: 'Deep Explorer', barWidth: '92%', barColor: 'bg-amber-400' },
];

export default function RideSelector({ onSelectDuration, onNavigate }) {
  const rides = shikaraConfig.rides || [];

  const [currentIndex, setCurrentIndex] = useState(1); // 3 Hours default centered
  const [isPaused, setIsPaused] = useState(false);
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
        title="Choose Your Cruise"
        subtitle="Private Shikara rides from 2 to 4 hours. Swipe side-to-side or tap any ride to explore full route stops."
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
          SIDE-TO-SIDE HORIZONTAL SCROLL CARDS (Reference Model: media_1796292651547_3314542f.jpg)
          - Smooth horizontal snap scrolling with left/right peeking cards
          - White rounded frame -> Boat photo with top pills, title & Book Ride CTA -> Stats + Mini Route Map
          ========================================================================= */}
      <div
        ref={scrollTrackRef}
        onScroll={handleTrackScroll}
        className="flex items-stretch gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar px-[max(8vw,calc(50%-177.5px))] sm:px-[calc(50%-200px)] py-4"
      >
        {rides.map((ride, idx) => {
          const isFav = !!favorites[ride.id];
          const level = LEVEL_STYLES[idx] || LEVEL_STYLES[1];
          const routePath = ROUTE_SVGS[idx] || ROUTE_SVGS[1];

          return (
            <article
              key={ride.id}
              ref={(el) => (cardRefs.current[idx] = el)}
              onClick={() => handleRideNavigate(ride)}
              className="w-[84vw] max-w-[355px] sm:w-[400px] sm:max-w-[400px] shrink-0 snap-center bg-white rounded-[28px] sm:rounded-[32px] p-3 sm:p-3.5 shadow-[0_18px_45px_-14px_rgba(15,23,42,0.12)] hover:shadow-[0_24px_55px_-14px_rgba(0,71,48,0.18)] border border-slate-100/90 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between group"
            >
              {/* 1. Top Boat Photo Container */}
              <div className="relative w-full aspect-[4/3] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-slate-900">
                <img
                  src={ride.imageUrl}
                  alt={ride.name}
                  loading="eager"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 select-none pointer-events-none"
                />

                {/* Smooth dark gradient at bottom so white title & location shine crisply */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

                {/* Top-Right Floating Pill + Heart Button */}
                <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
                  <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-slate-800 text-[11px] font-semibold shadow-sm">
                    {ride.isPopular ? 'Popular' : 'Private'}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => toggleFavorite(e, ride.id)}
                    aria-label={`Save ${ride.durationHours} hour ride`}
                    className="w-8 h-8 rounded-full bg-white/95 hover:bg-white text-slate-700 flex items-center justify-center shadow-sm transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors ${
                        isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-700'
                      }`}
                    />
                  </button>
                </div>

                {/* Bottom Overlay: Left Title & Location, Right "Book Ride" Pill Button */}
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-end justify-between gap-2 z-10">
                  <div className="min-w-0">
                    <h3 className="text-white font-bold text-lg sm:text-xl leading-tight tracking-tight drop-shadow-sm truncate">
                      {ride.durationHours} Hour Ride
                    </h3>
                    <div className="flex items-center gap-1 text-white/90 text-[11px] sm:text-xs font-medium mt-0.5 truncate">
                      <MapPin className="w-3.5 h-3.5 text-white/90 shrink-0" />
                      <span className="truncate">Punnamada · {ride.boatName}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRideNavigate(ride);
                    }}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-white hover:bg-slate-50 text-slate-900 font-semibold text-xs sm:text-[13px] shadow-md transition-transform hover:scale-[1.03] active:scale-95 cursor-pointer"
                  >
                    <span>Book Ride</span>
                    <Send className="w-3.5 h-3.5 text-slate-800" />
                  </button>
                </div>
              </div>

              {/* 2. Bottom White Details Grid + Mini Route Map */}
              <div className="pt-3.5 px-1.5 pb-1 grid grid-cols-12 gap-3 items-stretch">
                
                {/* Left Column (7 cols): 3 Top Metrics + Progress Bar & Rating */}
                <div className="col-span-7 flex flex-col justify-between gap-3">
                  {/* Top Row: Fare, Stops, Duration */}
                  <div className="grid grid-cols-3 gap-1.5">
                    <div>
                      <div className="text-xs sm:text-[13px] font-bold text-slate-900 leading-tight">
                        ₹{ride.basePrice.toLocaleString('en-IN')}
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium mt-0.5">
                        Boat Fare
                      </div>
                    </div>
                    <div>
                      <div className="text-xs sm:text-[13px] font-bold text-slate-900 leading-tight">
                        {ride.stopsCount} Stops
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium mt-0.5">
                        Canals
                      </div>
                    </div>
                    <div>
                      <div className="text-xs sm:text-[13px] font-bold text-slate-900 leading-tight">
                        {ride.durationHours}h 00m
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium mt-0.5">
                        Duration
                      </div>
                    </div>
                  </div>

                  {/* Bottom Row: Colored Progress Bar + Star Rating */}
                  <div className="flex items-end justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${level.barColor}`}
                          style={{ width: level.barWidth }}
                        />
                      </div>
                      <div className="text-[10px] sm:text-[11px] font-medium text-slate-500 mt-1.5 truncate">
                        {level.label}
                      </div>
                    </div>

                    <div className="shrink-0 text-right leading-none">
                      <div className="inline-flex items-center gap-0.5 text-xs sm:text-[13px] font-bold text-slate-900">
                        <span>{ride.rating || '4.9'}</span>
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium mt-1">
                        Rating
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column (5 cols): Minimalist Mini Canal Route Map */}
                <div className="col-span-5 bg-[#f4f5f7] rounded-2xl p-2 min-h-[78px] border border-slate-100/90 flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 105 72" className="w-full h-full max-h-[68px]" aria-hidden="true">
                    {/* Canal route line */}
                    <path
                      d={routePath}
                      fill="none"
                      stroke="#475569"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Start jetty dot */}
                    <circle cx={idx === 0 ? 14 : 12} cy={idx === 0 ? 58 : 60} r="3" fill="#64748b" />
                    {/* End destination dot */}
                    <circle
                      cx={idx === 0 ? 84 : idx === 1 ? 90 : 94}
                      cy={idx === 0 ? 18 : 12}
                      r="3.2"
                      fill="#0f172a"
                    />
                  </svg>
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
