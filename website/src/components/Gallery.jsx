import React, { useState, useEffect, useRef } from 'react';
import { resolveImageUrl } from '../api';
import SectionHeader from './SectionHeader';

// ============================================================================
// SCROLL-DRIVEN GALLERY CAROUSEL
// - Mobile (< 768px): Large Vertical Stepped-Depth Stack (video_3.mp4 model)
// - Desktop (>= 768px): Large 3D Hinged Rolodex Flip-Down Deck (video.mp4 model)
// - Driven continuously by page scroll; releases smoothly once all photos pass.
// ============================================================================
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
  const rawPhotos = gallery && gallery.length > 0 ? gallery : CAROUSEL_PHOTOS;
  const photos = rawPhotos.map((p, i) => {
    const rawSrc = p.src || p.imageUrl || p.url || (typeof p === 'string' ? p : '');
    return {
      id: p.id || `photo-${i}`,
      src: rawSrc || CAROUSEL_PHOTOS[i % CAROUSEL_PHOTOS.length].src,
      alt: p.alt || p.title || 'Alleppey backwaters private shikara boat cruise moment',
    };
  });
  const totalPhotos = photos.length;

  const sectionRef = useRef(null);
  const [floatIndex, setFloatIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  // Track screen breakpoint
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Continuous scroll-linked animation via requestAnimationFrame
  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.min(maxScroll, Math.max(0, -rect.top));
      const rawProgress = scrolled / maxScroll;

      // Slight dwell at start (first 5%) and end (last 5%) so first & last photos settle nicely
      const adjusted = Math.min(1, Math.max(0, (rawProgress - 0.05) / 0.9));
      setFloatIndex(adjusted * (totalPhotos - 1));
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [totalPhotos]);

  /**
   * Continuous transform for each card based on d = idx - floatIndex
   * - Mobile: Large vertical telescoping stack (video_3.mp4)
   * - Desktop: Large 3D bottom-hinged flip-down stack (video.mp4)
   */
  const getCardStyle = (d) => {
    if (isMobile) {
      const absD = Math.abs(d);
      if (absD > 3.6) {
        return {
          transform: `translate3d(0, ${d < 0 ? -46 : 46}%, -120px) scale(0.52)`,
          opacity: 0,
          zIndex: 0,
          filter: 'brightness(0.65)',
        };
      }

      const sign = d < 0 ? -1 : 1;
      const scale = Math.max(0.56, 1 - absD * 0.125);
      // Smooth non-linear vertical step so +1/-1/+2/-2/+3/-3 tuck cleanly without overflowing
      const yPct = sign * (absD * 14.5 - absD * absD * 0.95);
      const zPx = -absD * 32;
      const zIndex = Math.round(60 - absD * 12);
      const brightness = Math.max(0.68, 1 - absD * 0.095);
      const opacity = absD <= 3.0 ? 1 : Math.max(0, 1 - (absD - 3.0) / 0.6);

      return {
        transform: `translate3d(0, ${yPct.toFixed(2)}%, ${zPx.toFixed(1)}px) scale(${scale.toFixed(3)})`,
        opacity,
        zIndex,
        filter: `brightness(${brightness.toFixed(2)})`,
      };
    }

    // DESKTOP: 3D Hinged Rolodex Flip-Down Stack (video.mp4 model)
    if (d >= 0) {
      if (d > 4.6) {
        return {
          transform: 'translate3d(0, -110px, -280px) rotateX(0deg) scale(0.75)',
          opacity: 0,
          zIndex: 0,
          filter: 'brightness(0.65)',
        };
      }

      const yLift = -d * 22;
      const zBack = -d * 56;
      const sc = Math.max(0.72, 1 - d * 0.045);
      const zIndex = Math.round(50 - d * 8);
      const brightness = Math.max(0.68, 1 - d * 0.065);
      const opacity = d <= 4.0 ? 1 : Math.max(0, 1 - (d - 4.0) / 0.6);

      return {
        transform: `translate3d(0, ${yLift.toFixed(1)}px, ${zBack.toFixed(1)}px) rotateX(0deg) scale(${sc.toFixed(3)})`,
        opacity,
        zIndex,
        filter: `brightness(${brightness.toFixed(2)})`,
      };
    }

    // Flipped / Flipping forward (d < 0)
    if (d < -2.35) {
      return {
        transform: 'translate3d(0, 24px, -12px) rotateX(-89deg) scale(0.92)',
        opacity: 0,
        zIndex: 0,
        filter: 'brightness(0.75)',
      };
    }

    if (d >= -1) {
      // Currently hinging forward around bottom center (0deg -> -78deg)
      const p = -d; // 0 to 1
      const rotX = -p * 78;
      const yDrop = p * 10;
      const zFwd = p * 20;
      const sc = 1 + p * 0.01;
      const brightness = 1 - p * 0.05;

      return {
        transform: `translate3d(0, ${yDrop.toFixed(1)}px, ${zFwd.toFixed(1)}px) rotateX(${rotX.toFixed(1)}deg) scale(${sc.toFixed(3)})`,
        opacity: 1,
        zIndex: 55,
        filter: `brightness(${brightness.toFixed(2)})`,
      };
    }

    // Already flipped (-2.35 <= d < -1): tuck underneath newly falling card
    const past = -d - 1; // 0 to 1.35
    const rotX = -78 - past * 8;
    const yDrop = 10 + past * 10;
    const zFwd = 20 - past * 16;
    const sc = 1.01 - past * 0.04;
    const opacity = Math.max(0, 0.94 - past * 0.68);
    const zIndex = Math.round(54 - past * 4);

    return {
      transform: `translate3d(0, ${yDrop.toFixed(1)}px, ${zFwd.toFixed(1)}px) rotateX(${rotX.toFixed(1)}deg) scale(${sc.toFixed(3)})`,
      opacity,
      zIndex,
      filter: `brightness(${Math.max(0.75, 0.95 - past * 0.12).toFixed(2)})`,
    };
  };

  // Scroll travel height proportional to photo count so user smoothly scrolls through all images
  const scrollTravelHeight = isMobile
    ? `${totalPhotos * 220 + 200}px`
    : `${totalPhotos * 250 + 220}px`;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative w-full bg-[#fcfbf8] scroll-mt-16 select-none"
      style={{
        height: `calc(100svh + ${scrollTravelHeight})`,
      }}
      aria-label="Alleppey Backwaters Photos"
    >
      {/* Sticky Viewport Stage: Pins smoothly while user scrolls through all photos */}
      <div className="sticky top-0 z-10 h-[100svh] w-full flex flex-col justify-center pt-14 sm:pt-[72px] pb-4 overflow-x-clip">
        
        {/* Compact Section Header */}
        <SectionHeader
          eyebrow="MOMENTS ON WATER"
          title={
            <>
              Backwaters in <span className="italic font-normal text-[#16A34A]">Pictures</span>
            </>
          }
          subtitle="Scroll gently through tranquil village canals, wide open lakes, and daily backwater life."
          className="mb-3 sm:mb-5 px-4 shrink-0"
          headingClassName="mb-1.5"
        />

        {/* Responsive 3D Stack Stage */}
        <div
          className="relative w-full max-w-[1280px] mx-auto px-3 sm:px-6 flex items-center justify-center flex-1 min-h-0"
          style={{
            perspective: isMobile ? '1100px' : '1350px',
            perspectiveOrigin: isMobile ? '50% 50%' : '50% 22%',
          }}
        >
          <div
            className="relative w-full h-full flex items-center justify-center pointer-events-none"
            style={{
              transformStyle: 'preserve-3d',
              paddingBottom: isMobile ? '0px' : '60px',
              paddingTop: isMobile ? '0px' : '36px',
            }}
          >
            {photos.map((photo, idx) => {
              const d = idx - floatIndex;
              const styleState = getCardStyle(d);

              // Skip off-screen cards visually for peak mobile performance while keeping nearest neighbors eager
              const isNear = Math.abs(d) < 5;

              return (
                <div
                  key={photo.id}
                  style={{
                    transform: styleState.transform,
                    opacity: styleState.opacity,
                    zIndex: styleState.zIndex,
                    filter: styleState.filter,
                    transformOrigin: isMobile ? 'center center' : 'bottom center',
                    width: isMobile ? 'min(86vw, 360px, 43svh)' : 'min(82vw, 780px, 90svh)',
                    aspectRatio: isMobile ? '3 / 4' : '16 / 10',
                    willChange: isNear ? 'transform, opacity' : 'auto',
                    WebkitBackfaceVisibility: 'hidden',
                    backfaceVisibility: 'hidden',
                  }}
                  className="absolute rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 border border-white/65 shadow-[0_22px_55px_-14px_rgba(0,0,0,0.42)]"
                >
                  <img
                    src={resolveImageUrl(photo.src)}
                    alt={photo.alt}
                    loading="eager"
                    width={isMobile ? 540 : 960}
                    height={isMobile ? 720 : 600}
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
