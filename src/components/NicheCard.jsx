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
      style={{
        boxShadow: isActive
          ? `inset 0 -60px 80px -40px ${perfume.glow}66, 0 24px 60px -24px rgba(0,0,0,0.9)`
          : '0 24px 60px -28px rgba(0,0,0,0.9)',
        transition: 'box-shadow 0.9s ease',
      }}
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
            // Hover: the light rises, the bottle stays still
            filter: `brightness(${isActive ? 1.34 : dimmed ? 0.55 : 0.88}) saturate(${isActive ? 1.14 : dimmed ? 0.82 : 1})`,
            transform: isActive ? 'scale(1.045)' : 'scale(1)',
            transition: 'filter 0.9s cubic-bezier(0.22,1,0.36,1), transform 1.4s cubic-bezier(0.22,1,0.36,1), opacity 0.7s ease',
          }}
        />
      )}

      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/30" />
      {/* Light cone emanating from the bulb inside the image */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[7%] h-[64%] transition-opacity duration-1000 sm:top-[11%]"
        style={{
          opacity: isActive ? 1 : 0.25,
          background: `linear-gradient(to bottom, ${perfume.glow}52, ${perfume.glow}1f 45%, transparent 82%)`,
          clipPath: 'polygon(46.5% 0, 53.5% 0, 94% 100%, 6% 100%)',
          mixBlendMode: 'screen',
        }}
      />
      {/* Bulb glow at the source of the light */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[7%] h-16 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-1000 sm:top-[11%]"
        style={{
          opacity: isActive ? 0.95 : 0.35,
          background: `radial-gradient(ellipse at center, ${perfume.glow}66, transparent 68%)`,
          mixBlendMode: 'screen',
        }}
      />
    </button>
  );
}

export default memo(NicheCard);
