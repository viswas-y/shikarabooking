import React, { useState, useEffect, useRef } from 'react';
import { resolveImageUrl } from '../api';
import SectionHeader from './SectionHeader';

// ============================================================================
// SIDE-SCROLL SHOWCASE GALLERY + 3D CURVED THUMBNAIL STRIP
// - Horizontal side-scroll only (swipe/drag photo, scrub/tap 3D thumbnail wheel, trackpad deltaX)
// - Vertical page scroll passes naturally without hijacking or advancing gallery slides
// ============================================================================
export const CAROUSEL_PHOTOS = [
  {
    id: 'photo-1',
    src: '/images/gallery/gallery-aerial-backwaters.jpg',
    label: 'Aerial Emerald Backwaters',
    alt: 'Aerial panorama of emerald backwaters and winding village canals in Alleppey',
  },
  {
    id: 'photo-2',
    src: '/images/gallery/gallery-crimson-sunset.jpg',
    label: 'Sunset Over Vembanad Lake',
    alt: 'Golden crimson sunset reflections across the open waters of Vembanad Lake',
  },
  {
    id: 'photo-3',
    src: '/images/gallery/gallery-village-morning.jpg',
    label: 'Morning Village Canals',
    alt: 'Quiet riverside morning in a traditional Kerala village with coconut palms',
  },
  {
    id: 'photo-4',
    src: '/images/gallery/gallery-narrow-canal-canopy.jpg',
    label: 'Lush Bamboo Canopy',
    alt: 'Covered wooden shikara boat gliding smoothly under lush bamboo tree canopy',
  },
  {
    id: 'photo-5',
    src: '/images/gallery/gallery-lake-shikara.jpg',
    label: 'Handcrafted Wooden Shikara',
    alt: 'Traditional handcrafted wooden shikara boat anchored along calm mirror waters',
  },
  {
    id: 'photo-6',
    src: '/images/gallery/gallery-canoe-reflections.jpg',
    label: 'Mirror Canal Reflections',
    alt: 'Local boatman punting a country canoe through tranquil backwater channels',
  },
  {
    id: 'photo-7',
    src: '/images/gallery/gallery-hyacinth-waterway.jpg',
    label: 'Water Hyacinth Waterways',
    alt: 'Floating purple water hyacinth blooms along traditional houseboat banks',
  },
  {
    id: 'photo-8',
    src: '/images/gallery/gallery-tropical-canal.jpg',
    label: 'Tropical Footbridge Crossing',
    alt: 'Tropical waterway with lush ferns and rustic wooden village footbridge',
  },
  {
    id: 'photo-9',
    src: '/images/gallery/gallery-village-jetty.jpg',
    label: 'Punnamada Boarding Jetty',
    alt: 'Peaceful boat jetty stand at Punnamada with moored country craft',
  },
  {
    id: 'photo-10',
    src: '/images/gallery/gallery-sunset-canoe.jpg',
    label: 'Golden Hour Horizon',
    alt: 'Solitary country canoe sailing across glowing golden horizon at twilight',
  },
  {
    id: 'photo-11',
    src: '/images/hero-shikara.jpg',
    label: 'Palm-Shaded Canal Cruise',
    alt: 'Shikara cruise underway along palm-shaded canal banks in Alleppey',
  },
  {
    id: 'photo-12',
    src: '/images/shikara-card1-cover.jpg',
    label: 'Open 360° Cushioned Seating',
    alt: 'Authentic Kerala shikara with cushioned cane seating and open canal view',
  },
];

export default function Gallery({ gallery }) {
  const rawPhotos = gallery && gallery.length > 0 ? gallery : CAROUSEL_PHOTOS;
  const photos = rawPhotos.map((p, i) => {
    const rawSrc = p.src || p.imageUrl || p.url || (typeof p === 'string' ? p : '');
    const fallback = CAROUSEL_PHOTOS[i % CAROUSEL_PHOTOS.length];
    return {
      id: p.id || `photo-${i}`,
      src: rawSrc || fallback.src,
      label: p.label || p.title || fallback.label,
      alt: p.alt || p.title || 'Alleppey backwaters private shikara boat cruise moment',
    };
  });
  const totalPhotos = photos.length;
  const initialIdx = Math.min(2, Math.max(0, totalPhotos - 1));

  const targetFloatRef = useRef(initialIdx);
  const currentFloatRef = useRef(initialIdx);
  const animRafRef = useRef(null);
  const dragStateRef = useRef({ active: false, startX: 0, startFloat: initialIdx, moved: false });
  const stageDragRef = useRef({ active: false, startX: 0, startY: 0, startFloat: initialIdx, mode: null });
  const wheelSnapTimerRef = useRef(null);
  const [floatIndex, setFloatIndex] = useState(initialIdx);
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

  // 60fps smooth spring/lerp loop so side swipes, drags, and thumbnail taps animate cleanly
  const startAnimationLoop = () => {
    if (animRafRef.current) return;
    const tick = () => {
      const target = targetFloatRef.current;
      const current = currentFloatRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.002) {
        currentFloatRef.current = target;
        setFloatIndex(target);
        animRafRef.current = null;
        return;
      }

      const isDragging = dragStateRef.current.active || stageDragRef.current.mode === 'horizontal';
      const next = current + diff * (isDragging ? 0.38 : 0.18);
      currentFloatRef.current = next;
      setFloatIndex(next);
      animRafRef.current = requestAnimationFrame(tick);
    };
    animRafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (animRafRef.current) {
        cancelAnimationFrame(animRafRef.current);
        animRafRef.current = null;
      }
      if (wheelSnapTimerRef.current) {
        clearTimeout(wheelSnapTimerRef.current);
      }
    };
  }, []);

  // Select any photo immediately by tap/click or swipe (updates both top preview & rotating wheel)
  const selectPhoto = (targetIdx) => {
    if (totalPhotos <= 1) return;
    const clampedIdx = Math.max(0, Math.min(totalPhotos - 1, targetIdx));
    targetFloatRef.current = clampedIdx;
    startAnimationLoop();
  };

  // Horizontal touch swipe / mouse drag on the top main showcase photo (vertical scroll passes through)
  const handleStageStart = (clientX, clientY) => {
    stageDragRef.current = {
      active: true,
      startX: clientX,
      startY: clientY,
      startFloat: targetFloatRef.current,
      mode: null,
    };
  };

  const handleStageMove = (clientX, clientY) => {
    const st = stageDragRef.current;
    if (!st.active) return;
    const dx = clientX - st.startX;
    const dy = clientY - st.startY;

    if (!st.mode) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        // User intends vertical page scroll — release horizontal handler cleanly
        st.active = false;
        st.mode = 'vertical';
        return;
      }
      st.mode = 'horizontal';
    }

    if (st.mode === 'horizontal') {
      const pxPerPhoto = isMobile ? 190 : 280;
      const nextFloat = Math.max(0, Math.min(totalPhotos - 1, st.startFloat - dx / pxPerPhoto));
      targetFloatRef.current = nextFloat;
      startAnimationLoop();
    }
  };

  const handleStageEnd = () => {
    const st = stageDragRef.current;
    if (!st.active) return;
    const wasHorizontal = st.mode === 'horizontal';
    st.active = false;
    st.mode = null;
    if (wasHorizontal) {
      const delta = targetFloatRef.current - st.startFloat;
      let snapIdx = Math.round(targetFloatRef.current);
      if (Math.abs(delta) > 0.14 && snapIdx === Math.round(st.startFloat)) {
        snapIdx = Math.round(st.startFloat) + (delta > 0 ? 1 : -1);
      }
      selectPhoto(snapIdx);
    }
  };

  // Trackpad sideways wheel (deltaX only — vertical wheel scrolls the page normally)
  const handleSideWheel = (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 4) return;
    const nextFloat = Math.max(
      0,
      Math.min(totalPhotos - 1, targetFloatRef.current + e.deltaX / 220)
    );
    targetFloatRef.current = nextFloat;
    startAnimationLoop();
    if (wheelSnapTimerRef.current) clearTimeout(wheelSnapTimerRef.current);
    wheelSnapTimerRef.current = setTimeout(() => {
      selectPhoto(Math.round(targetFloatRef.current));
    }, 160);
  };

  // Direct horizontal drag/scrub on the bottom 3D curved thumbnail wheel
  const handleStripPointerDown = (e) => {
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startFloat: targetFloatRef.current,
      moved: false,
    };
  };

  const handleStripPointerMove = (e) => {
    if (!dragStateRef.current.active) return;
    const deltaX = e.clientX - dragStateRef.current.startX;
    if (!dragStateRef.current.moved) {
      if (Math.abs(deltaX) < 10) return;
      dragStateRef.current.moved = true;
    }
    const pxPerStep = isMobile ? 56 : 74;
    const nextFloat = Math.max(
      0,
      Math.min(totalPhotos - 1, dragStateRef.current.startFloat - deltaX / pxPerStep)
    );
    targetFloatRef.current = nextFloat;
    startAnimationLoop();
  };

  const handleStripPointerEnd = () => {
    if (!dragStateRef.current.active) return;
    const wasMoved = dragStateRef.current.moved;
    dragStateRef.current.active = false;
    if (wasMoved) {
      targetFloatRef.current = Math.round(targetFloatRef.current);
      startAnimationLoop();
    }
    setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 60);
  };

  /**
   * True 3D Convex Cylindrical Wheel Style (matches gallery_animation.mp4)
   * Center thumbnail sits flat & bright; outer thumbnails rotate around a 3D drum arc
   */
  const getThumbnailStyle = (d) => {
    const absD = Math.abs(d);
    const stepDeg = isMobile ? 24 : 22;
    const radius = isMobile ? 128 : 228;
    const zBase = isMobile ? 65 : 140;

    if (absD > 3.6) {
      const clampD = d < 0 ? -3.6 : 3.6;
      const theta = (clampD * stepDeg * Math.PI) / 180;
      const xPx = radius * Math.sin(theta);
      const zPx = zBase + radius * (Math.cos(theta) - 1);
      return {
        transform: `translate3d(${xPx.toFixed(1)}px, 14px, ${zPx.toFixed(1)}px) rotateY(${(clampD * stepDeg).toFixed(1)}deg) scale(0.65)`,
        opacity: 0,
        zIndex: 0,
        pointerEvents: 'none',
      };
    }

    const theta = (d * stepDeg * Math.PI) / 180;
    const xPx = radius * Math.sin(theta);
    const yPx = Math.pow(absD, 1.5) * (isMobile ? 2.0 : 2.8);
    // Keep z positive so preserve-3d hitboxes never sit behind z=0 parent plane
    const zPx = zBase + radius * (Math.cos(theta) - 1);
    const rotY = d * stepDeg;
    const scale = isMobile
      ? Math.max(0.68, 1.02 - absD * 0.105)
      : Math.max(0.68, 1.06 - absD * 0.115);
    const opacity = absD <= 2.4 ? Math.max(0.45, 1 - absD * 0.2) : Math.max(0, 0.52 - (absD - 2.4) * 0.44);
    const zIndex = Math.round(50 - absD * 10);
    const brightness = Math.max(0.62, 1 - absD * 0.13);

    return {
      transform: `translate3d(${xPx.toFixed(1)}px, ${yPx.toFixed(1)}px, ${zPx.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
      opacity,
      zIndex,
      filter: `brightness(${brightness.toFixed(2)})`,
      pointerEvents: opacity > 0.1 ? 'auto' : 'none',
    };
  };

  return (
    <section
      id="gallery"
      onWheel={handleSideWheel}
      className="relative w-full bg-[#fcfbf8] pt-8 sm:pt-12 pb-10 sm:pb-14 scroll-mt-20 select-none overflow-x-clip"
      aria-label="Alleppey Backwaters Photos"
    >
      <div className="w-full flex flex-col items-center">

        {/* Compact Section Header */}
        <SectionHeader
          eyebrow="MOMENTS ON WATER"
          title={
            <>
              Backwaters in <span className="italic font-normal text-[#16A34A]">Pictures</span>
            </>
          }
          subtitle="Swipe sideways or tap any photo below to explore serene village canals and open backwaters."
          className="mb-5 sm:mb-7 px-4 shrink-0"
          headingClassName="mb-1.5"
        />

        {/* Center Showcase Stage + Curved 3D Thumbnail Carousel */}
        <div
          className="w-full max-w-[1180px] mx-auto px-3 sm:px-6 flex flex-col items-center justify-center"
        >
          {/* 1. Large Featured Photo Frame (side-swipe / drag enabled, vertical scroll free) */}
          <div
            className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-slate-900 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22)] border border-white/80 shrink-0 cursor-grab active:cursor-grabbing"
            onTouchStart={(e) => {
              if (e.touches && e.touches.length === 1) {
                handleStageStart(e.touches[0].clientX, e.touches[0].clientY);
              }
            }}
            onTouchMove={(e) => {
              if (e.touches && e.touches.length === 1) {
                handleStageMove(e.touches[0].clientX, e.touches[0].clientY);
              }
            }}
            onTouchEnd={handleStageEnd}
            onMouseDown={(e) => handleStageStart(e.clientX, e.clientY)}
            onMouseMove={(e) => handleStageMove(e.clientX, e.clientY)}
            onMouseUp={handleStageEnd}
            onMouseLeave={handleStageEnd}
            style={{
              touchAction: 'pan-y',
              width: isMobile ? 'min(92vw, 430px, 50svh)' : 'min(76vw, 680px, 74svh)',
              aspectRatio: isMobile ? '4 / 4.65' : '16 / 10',
            }}
          >
            {photos.map((photo, idx) => {
              const d = idx - floatIndex;
              const absD = Math.abs(d);
              const isVisible = absD <= 1.25;
              const translateX = d * (isMobile ? 28 : 44);
              const scale = Math.max(0.92, 1 - absD * 0.06);
              const opacity = Math.max(0, 1 - absD * 1.05);

              return (
                <div
                  key={photo.id}
                  style={{
                    transform: isVisible
                      ? `translate3d(${translateX.toFixed(1)}px, 0, 0) scale(${scale.toFixed(3)})`
                      : 'translate3d(0, 0, 0) scale(0.92)',
                    opacity: isVisible ? opacity : 0,
                    zIndex: Math.round(20 - absD * 10),
                    pointerEvents: absD < 0.5 ? 'auto' : 'none',
                  }}
                  className="absolute inset-0 w-full h-full will-change-transform"
                >
                  <img
                    src={resolveImageUrl(photo.src)}
                    alt={photo.alt}
                    loading="eager"
                    width={isMobile ? 540 : 960}
                    height={isMobile ? 574 : 600}
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                </div>
              );
            })}
          </div>

          {/* 2. Signature 3D Curved Cylindrical Thumbnail Strip (compact on mobile, unchanged on desktop) */}
          <div
            onPointerDown={handleStripPointerDown}
            onPointerMove={handleStripPointerMove}
            onPointerUp={handleStripPointerEnd}
            onPointerCancel={handleStripPointerEnd}
            onPointerLeave={handleStripPointerEnd}
            className="relative w-full max-w-[680px] mx-auto mt-3 sm:mt-5 h-[66px] sm:h-[104px] flex items-center justify-center shrink-0 overflow-hidden cursor-grab active:cursor-grabbing"
            style={{
              touchAction: 'none',
              perspective: isMobile ? '620px' : '740px',
              perspectiveOrigin: '50% 50%',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
            }}
          >
            <div
              className="relative w-full h-full flex items-center justify-center pointer-events-none"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {photos.map((photo, idx) => {
                const d = idx - floatIndex;
                const absD = Math.abs(d);
                const thumbStyle = getThumbnailStyle(d);
                const isCentered = absD < 0.45;

                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => {
                      if (!dragStateRef.current.moved) {
                        selectPhoto(idx);
                      }
                    }}
                    aria-label={`View ${photo.label}`}
                    style={{
                      transform: thumbStyle.transform,
                      opacity: thumbStyle.opacity,
                      zIndex: thumbStyle.zIndex,
                      filter: thumbStyle.filter,
                      pointerEvents: thumbStyle.pointerEvents,
                      WebkitBackfaceVisibility: 'hidden',
                      backfaceVisibility: 'hidden',
                    }}
                    className={`absolute rounded-lg sm:rounded-2xl overflow-hidden cursor-pointer focus:outline-none transition-[border-color,box-shadow] duration-200 ${
                      isMobile ? 'w-[42px] h-[42px]' : 'w-[70px] h-[70px]'
                    } ${
                      isCentered
                        ? 'border-2 border-[#163b2f] shadow-[0_8px_22px_rgba(22,59,47,0.3)]'
                        : 'border border-white/80 shadow-md'
                    }`}
                  >
                    <img
                      src={resolveImageUrl(photo.src)}
                      alt={photo.alt}
                      loading="eager"
                      className="w-full h-full object-cover select-none pointer-events-none"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
