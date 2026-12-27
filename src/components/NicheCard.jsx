import { memo, useEffect, useRef, useState } from 'react';

function NicheCard({ perfume, index, isActive, dimmed, onHover, onSelect }) {
  const imgRef = useRef(null);
  const mobileTimerRef = useRef(null);
  const [imgState, setImgState] = useState('loading');

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      setImgState(img.naturalWidth > 0 ? 'loaded' : 'error');
    }
  }, [perfume.image]);

  useEffect(() => {
    return () => {
      if (mobileTimerRef.current) {
        clearTimeout(mobileTimerRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    if (window.innerWidth < 640 && !isActive) {
      onHover(perfume.id);
      if (mobileTimerRef.current) {
        clearTimeout(mobileTimerRef.current);
      }
      mobileTimerRef.current = setTimeout(() => {
        onSelect(perfume.id);
      }, 750);
    } else {
      onSelect(perfume.id);
    }
  };

  return (
    <button
      type="button"
      aria-label={`View ${perfume.name}`}
      onMouseEnter={() => onHover(perfume.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(perfume.id)}
      onBlur={() => onHover(null)}
      onTouchStart={() => onHover(perfume.id)}
      onClick={handleClick}
      className={`niche-panel group relative min-w-0 shrink-0 cursor-pointer overflow-hidden bg-stone-deep sm:h-full sm:w-auto sm:shrink sm:flex-1 sm:basis-0 ${
        index < 2
          ? 'h-[calc(50%-6px)] w-[calc(50%-6px)]'
          : 'h-[calc(50%-6px)] w-[calc(33.333%-8px)]'
      }`}
    >
      {imgState === 'loading' && (
        <span aria-hidden="true" className="skeleton-stone absolute inset-0" />
      )}

      {imgState === 'error' ? (
        <span className="absolute inset-0 flex flex-col items-center justify-center bg-stone-deep px-3 text-center">
          <span className="font-display text-xl font-light italic" style={{ color: perfume.glow }}>
            {perfume.name}
          </span>
          <span className="mt-1 text-[0.55rem] uppercase tracking-[0.28em] text-bone-dim">
            Image unavailable
          </span>
        </span>
      ) : (
        <img
          ref={imgRef}
          src={perfume.image}
          alt={`${perfume.name} perfume bottle in a lit stone niche`}
          draggable={false}
          loading="eager"
          decoding="async"
          fetchPriority={index === 0 ? 'high' : 'auto'}
          onLoad={() => setImgState('loaded')}
          onError={() => setImgState('error')}
          className={`absolute inset-0 h-full w-full object-cover object-[50%_38%] transition-all duration-700 ease-out ${
            imgState === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            // Hover: light only slightly brighter, never harsh
            filter: `brightness(${isActive ? 1.32 : dimmed ? 0.62 : 0.9}) saturate(${isActive ? 1.12 : 1})`,
            transform: isActive ? 'scale(1.035)' : 'scale(1)',
          }}
        />
      )}

      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/30" />
      {/* Name label, appears on hover (always visible on mobile) */}
      <span
        className={`absolute bottom-[3.5%] left-1/2 -translate-x-1/2 whitespace-nowrap text-center transition-all duration-500 ${
          isActive ? 'translate-y-0 opacity-100' : 'opacity-0 sm:translate-y-2'
        }`}
      >
        <span className="block font-display text-2xl font-light italic" style={{ color: perfume.glow }}>
          {perfume.name}
        </span>
        <span className="mt-0.5 block text-[0.58rem] uppercase tracking-[0.3em] text-bone-dim">
          N°0{index + 1} · ${perfume.price}
        </span>
      </span>
    </button>
  );
}

export default memo(NicheCard);
