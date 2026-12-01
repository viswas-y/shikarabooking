import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { resolveImageUrl } from '../api';
import SectionHeader from './SectionHeader';

// ============================================================================
// GALLERY CAROUSEL CONFIGURATION
// - Mobile (< 768px): Vertical Stepped-Depth Stack (video_3.mp4 model)
// - Desktop (>= 768px): 3D Hinged Rolodex Flip-Down Stack (video.mp4 model)
// ============================================================================
export const GALLERY_CONFIG = {
  autoplayInterval: 2800,
  transitionDuration: 750,
  transitionEase: 'cubic-bezier(0.22, 1, 0.36, 1)',
  resumeDelayAfterInteraction: 2200,
};

export const CAROUSEL_PHOTOS = [
  {
    id: 'photo-1',
    src: '/images/gallery/gallery-aerial-backwaters.jpg',
    alt: 'Aerial panorama of emerald backwaters and winding village canals in Alleppey',
  },
  {
    id: 'photo-2',
    src: '/images/gallery/gallery-crimson-sunset.jpg',
    alt: 'Golden crimson sunset reflections across the open waters of Vembanad Lake',
  },
  {
    id: 'photo-3',
    src: '/images/gallery/gallery-village-morning.jpg',
    alt: 'Quiet riverside morning in a traditional Kerala village with coconut palms',
  },
  {
    id: 'photo-4',
    src: '/images/gallery/gallery-narrow-canal-canopy.jpg',
    alt: 'Covered wooden shikara boat gliding smoothly under lush bamboo tree canopy',
  },
  {
    id: 'photo-5',
    src: '/images/gallery/gallery-lake-shikara.jpg',
    alt: 'Traditional handcrafted wooden shikara boat anchored along calm mirror waters',
  },
  {
    id: 'photo-6',
    src: '/images/gallery/gallery-canoe-reflections.jpg',
    alt: 'Local boatman punting a country canoe through tranquil backwater channels',
  },
  {
    id: 'photo-7',
    src: '/images/gallery/gallery-hyacinth-waterway.jpg',
    alt: 'Floating purple water hyacinth blooms along traditional houseboat banks',
  },
  {
    id: 'photo-8',
    src: '/images/gallery/gallery-tropical-canal.jpg',
    alt: 'Tropical waterway with lush ferns and rustic wooden village footbridge',
  },
  {
    id: 'photo-9',
    src: '/images/gallery/gallery-village-jetty.jpg',
    alt: 'Peaceful boat jetty stand at Punnamada with moored country craft',
  },
  {
    id: 'photo-10',
    src: '/images/gallery/gallery-sunset-canoe.jpg',
    alt: 'Solitary country canoe sailing across glowing golden horizon at twilight',
  },
  {
    id: 'photo-11',
    src: '/images/hero-shikara.jpg',
    alt: 'Shikara cruise underway along palm-shaded canal banks in Alleppey',
  },
  {
    id: 'photo-12',
    src: '/images/shikara-card1-cover.jpg',
    alt: 'Authentic Kerala shikara with cushioned cane seating and open canal view',
  },
];

export default function Gallery({ gallery }) {
  const rawPhotos = (gallery && gallery.length > 0) ? gallery : CAROUSEL_PHOTOS;
  const photos = rawPhotos.map((p, i) => {
    const rawSrc = p.src || p.imageUrl || p.url || (typeof p === 'string' ? p : '');
    return {
      id: p.id || `photo-${i}`,
      src: rawSrc || CAROUSEL_PHOTOS[i % CAROUSEL_PHOTOS.length].src,
      alt: p.alt || p.title || 'Alleppey backwaters private shikara boat cruise moment',
    };
  });
  const totalPhotos = photos.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const resumeTimerRef = useRef(null);
  const dragStartX = useRef(null);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalPhotos);
  }, [totalPhotos]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? totalPhotos - 1 : prev - 1));
  }, [totalPhotos]);

  const pauseAutoPlay = useCallback(() => {
    setIsPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
  }, []);

  const scheduleResume = useCallback(() => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, GALLERY_CONFIG.resumeDelayAfterInteraction);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || totalPhotos <= 1) return;
    const timer = setInterval(goToNext, GALLERY_CONFIG.autoplayInterval);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, totalPhotos, goToNext]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        pauseAutoPlay();
        goToPrev();
        scheduleResume();
      } else if (e.key === 'ArrowRight') {
        pauseAutoPlay();
        goToNext();
        scheduleResume();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToPrev, goToNext, pauseAutoPlay, scheduleResume]);

  const handleTouchStart = (e) => {
    pauseAutoPlay();
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null && touchStartY.current !== null) {
      const diffX = touchStartX.current - e.changedTouches[0].clientX;
      const diffY = touchStartY.current - e.changedTouches[0].clientY;

      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 35) {
        if (diffX > 0) goToNext();
        else goToPrev();
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
    scheduleResume();
  };

  const handleMouseDown = (e) => {
    pauseAutoPlay();
    setIsDragging(true);
    dragStartX.current = e.clientX;
  };

  const handleMouseUp = (e) => {
    if (isDragging && dragStartX.current !== null) {
      const diffX = dragStartX.current - e.clientX;
      if (Math.abs(diffX) > 40) {
        if (diffX > 0) goToNext();
        else goToPrev();
      }
    }
    setIsDragging(false);
    dragStartX.current = null;
    scheduleResume();
  };

  const handleCardClick = (offset) => {
    pauseAutoPlay();
    if (offset === 0) {
      goToNext();
    } else {
      setCurrentIndex((prev) => (prev + offset + totalPhotos) % totalPhotos);
    }
    scheduleResume();
  };

  /**
   * Compute card styles:
   * - Mobile: Vertical stepped-width telescoping stack (video_3.mp4)
   * - Desktop: 3D Hinged Flip-Down Card Stack (video.mp4)
   */
  const getCardStyle = (offset) => {
    if (isMobile) {
      const abs = Math.abs(offset);
      const sign = offset < 0 ? -1 : 1;

      if (offset === 0) {
        return {
          transform: 'translate3d(0, 0, 0) scale(1)',
          opacity: 1,
          zIndex: 40,
          filter: 'brightness(1)',
          isClickable: true,
        };
      }
      if (abs === 1) {
        return {
          transform: `translate3d(0, ${sign * 15}%, -30px) scale(0.88)`,
          opacity: 1,
          zIndex: 30,
          filter: 'brightness(0.93)',
          isClickable: true,
        };
      }
      if (abs === 2) {
        return {
          transform: `translate3d(0, ${sign * 29}%, -60px) scale(0.76)`,
          opacity: 0.96,
          zIndex: 20,
          filter: 'brightness(0.84)',
          isClickable: true,
        };
      }
      if (abs === 3) {
        return {
          transform: `translate3d(0, ${sign * 42}%, -90px) scale(0.64)`,
          opacity: 0.88,
          zIndex: 10,
          filter: 'brightness(0.74)',
          isClickable: true,
        };
      }

      return {
        transform: `translate3d(0, ${sign * 48}%, -120px) scale(0.52)`,
        opacity: 0,
        zIndex: 0,
        filter: 'brightness(0.6)',
        isClickable: false,
      };
    }

    // DESKTOP: 3D Hinged Rolodex Flip-Down Stack (video.mp4 model)
    // Pivot point is bottom center so outgoing front card flips down smoothly toward viewer
    if (offset === 0) {
      return {
        transform: 'translate3d(0, 0px, 0px) rotateX(0deg) scale(1)',
        opacity: 1,
        zIndex: 40,
        filter: 'brightness(1)',
        isClickable: true,
      };
    }
    if (offset >= 1 && offset <= 4) {
      const yLift = -offset * 22;
      const zBack = -offset * 55;
      const sc = 1 - offset * 0.045;
      return {
        transform: `translate3d(0, ${yLift}px, ${zBack}px) rotateX(0deg) scale(${sc})`,
        opacity: 1,
        zIndex: 40 - offset * 6,
        filter: `brightness(${1 - offset * 0.06})`,
        isClickable: true,
      };
    }
    if (offset === -1) {
      // Recently flipped card lying forward from bottom hinge
      return {
        transform: 'translate3d(0, 10px, 20px) rotateX(-78deg) scale(1.01)',
        opacity: 0.96,
        zIndex: 45,
        filter: 'brightness(0.95)',
        isClickable: true,
      };
    }
    if (offset === -2) {
      // Second fallen card visible just beneath -1
      return {
        transform: 'translate3d(0, 22px, 8px) rotateX(-84deg) scale(0.98)',
        opacity: 0.58,
        zIndex: 42,
        filter: 'brightness(0.85)',
        isClickable: true,
      };
    }

    // Hidden rear cards on the loop wrap-around
    if (offset < -2) {
      return {
        transform: 'translate3d(0, 24px, -10px) rotateX(-89deg) scale(0.92)',
        opacity: 0,
        zIndex: 0,
        filter: 'brightness(0.7)',
        isClickable: false,
      };
    }

    return {
      transform: 'translate3d(0, -110px, -280px) rotateX(0deg) scale(0.76)',
      opacity: 0,
      zIndex: 0,
      filter: 'brightness(0.7)',
      isClickable: false,
    };
  };

  return (
    <section
      id="gallery"
      className="relative w-full pt-6 sm:pt-10 pb-10 sm:pb-14 bg-[#fcfbf8] scroll-mt-20 overflow-x-clip select-none"
      onMouseEnter={pauseAutoPlay}
      onMouseLeave={scheduleResume}
      aria-roledescription="carousel"
      aria-label="Alleppey Backwaters Photos"
    >
      {/* Screen-reader slide announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Photo {currentIndex + 1} of {totalPhotos}
      </div>

      {/* Section Header */}
      <SectionHeader
        eyebrow="MOMENTS ON WATER"
        title="Backwaters in Pictures"
        subtitle="Glimpses of tranquil village canals, wide open lakes, and daily backwater life."
        className="mb-6 sm:mb-8 px-4"
      />

      {/* Responsive Stage:
          - Mobile: Vertical Stepped-Depth Telescope Stack (h-[470px])
          - Desktop: 3D Hinged Rolodex Flip-Down Stack (h-[520px] lg:h-[570px])
      */}
      <div
        className="relative w-full max-w-[1200px] mx-auto px-4 flex items-center justify-center overflow-visible cursor-grab active:cursor-grabbing"
        style={{
          height: isMobile ? '465px' : '540px',
          perspective: isMobile ? '1100px' : '1250px',
          perspectiveOrigin: isMobile ? '50% 50%' : '50% 24%',
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      >
        <div
          className="relative w-full h-full flex items-center justify-center pointer-events-none"
          style={{
            transformStyle: 'preserve-3d',
            paddingBottom: isMobile ? '0px' : '72px',
            paddingTop: isMobile ? '0px' : '48px',
          }}
        >
          {photos.map((photo, idx) => {
            let offset = (idx - currentIndex + totalPhotos) % totalPhotos;
            if (offset > totalPhotos / 2) offset -= totalPhotos;

            const isPreloaded = idx < 4;
            const styleState = getCardStyle(offset);

            return (
              <div
                key={photo.id}
                onClick={() => styleState.isClickable && handleCardClick(offset)}
                style={{
                  transform: styleState.transform,
                  opacity: styleState.opacity,
                  zIndex: styleState.zIndex,
                  filter: styleState.filter,
                  transformOrigin: isMobile ? 'center center' : 'bottom center',
                  width: isMobile ? 'min(70vw, 260px)' : 'min(70vw, 600px)',
                  aspectRatio: isMobile ? '4 / 5' : '16 / 10',
                  transition: prefersReducedMotion
                    ? 'none'
                    : `transform ${GALLERY_CONFIG.transitionDuration}ms ${GALLERY_CONFIG.transitionEase}, opacity ${GALLERY_CONFIG.transitionDuration}ms ${GALLERY_CONFIG.transitionEase}, filter ${GALLERY_CONFIG.transitionDuration}ms ${GALLERY_CONFIG.transitionEase}`,
                  willChange: 'transform, opacity',
                  pointerEvents: styleState.isClickable ? 'auto' : 'none',
                  WebkitBackfaceVisibility: 'hidden',
                  backfaceVisibility: 'hidden',
                }}
                className={`absolute rounded-xl sm:rounded-2xl overflow-hidden bg-slate-900 border border-white/60 shadow-[0_18px_45px_-12px_rgba(0,0,0,0.38)] ${
                  styleState.isClickable ? 'cursor-pointer' : ''
                }`}
              >
                <img
                  src={resolveImageUrl(photo.src)}
                  alt={photo.alt}
                  loading={isPreloaded ? 'eager' : 'lazy'}
                  width={isMobile ? 480 : 800}
                  height={isMobile ? 600 : 500}
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls: Prev/Next Arrows & Progress Dots */}
      <div className="flex items-center justify-center gap-2.5 sm:gap-3 mt-5 sm:mt-7 px-4 relative z-50">
        <button
          type="button"
          onClick={() => {
            pauseAutoPlay();
            goToPrev();
            scheduleResume();
          }}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-slate-100 text-slate-800 border border-slate-200/90 shadow-xs flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer focus:outline-hidden"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />
        </button>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200/60 shadow-2xs">
          {photos.slice(0, Math.min(photos.length, 6)).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                pauseAutoPlay();
                setCurrentIndex(i);
                scheduleResume();
              }}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex % 6 === i
                  ? 'w-5 bg-[#163b2f]'
                  : 'w-1.5 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            pauseAutoPlay();
            goToNext();
            scheduleResume();
          }}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-slate-100 text-slate-800 border border-slate-200/90 shadow-xs flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer focus:outline-hidden"
          aria-label="Next photo"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />
        </button>
      </div>
    </section>
  );
}
