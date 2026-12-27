import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { gsap, EASE, motionDuration } from '../animations/gsapAnimations';

function PerfumePreview({ selected, selectedIndex, totalCount, isClosing, onBack, onNavigate, onSelectIndex, onAddToBag }) {
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const [imgState, setImgState] = useState('loading');

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      setImgState(img.naturalWidth > 0 ? 'loaded' : 'error');
    } else {
      setImgState('loading');
    }
  }, [selected.id, selected.image]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: EASE } })
        .fromTo(
          '.preview-img',
          { scale: 1.28, opacity: 0.35, filter: 'brightness(0.55) blur(6px)' },
          { scale: 1, opacity: 1, filter: 'brightness(1) blur(0px)', duration: motionDuration(1.7) }
        )
        .fromTo('.preview-line', { y: 38, opacity: 0 }, { y: 0, opacity: 1, duration: motionDuration(1.0), stagger: 0.09 }, '-=1.15');
    }, containerRef);
    return () => ctx.revert();
  }, [selected.id]);

  const nameParts = selected.name.split(' ');
  const firstWord = nameParts[0];
  const restWords = nameParts.slice(1).join(' ');

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-30 flex flex-col overflow-x-hidden overflow-y-auto bg-obsidian lg:grid lg:grid-cols-[30%_40%_30%] lg:grid-rows-1 lg:overflow-hidden"
      style={{
        opacity: isClosing ? 0 : 1,
        transform: isClosing ? 'scale(0.965)' : 'scale(1)',
        filter: isClosing ? 'brightness(0.5)' : 'brightness(1)',
        transition: 'opacity 0.62s ease, transform 0.62s cubic-bezier(0.65,0,0.25,1), filter 0.62s ease',
      }}
    >
      {/* Cross-fade through darkness when the perfume changes */}
      <div key={selected.id} aria-hidden="true" className="dark-dissolve pointer-events-none absolute inset-0 z-20 bg-black" />
      {/* Accent glow washing the stone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-1000"
        style={{
          background: `radial-gradient(ellipse 55% 65% at 76% 42%, ${selected.glow}2e, transparent 72%)`,
        }}
      />
      <section className="relative order-2 flex flex-1 flex-col px-6 pb-10 pt-6 md:px-12 lg:order-1 lg:min-h-0 lg:px-10 lg:pb-8 lg:pt-10 xl:px-14">
        <div className="relative my-auto">
        <p className="preview-line eyebrow">
          N°0{selectedIndex + 1} · {selected.concentration} — {selected.size}
        </p>
        <h2 className="preview-line mt-2 font-display text-4xl font-medium leading-[1.02] text-bone md:text-5xl lg:text-[clamp(2.2rem,5.6vh,3rem)]">
          {firstWord}{' '}
          <span className="italic" style={{ color: selected.glow }}>
            {restWords}
          </span>
        </h2>
        <p className="preview-line mt-3 max-w-md text-sm leading-relaxed text-bone-dim md:mt-5 md:text-base lg:mt-3 lg:text-[0.95rem]">
          {selected.description}
        </p>

        <dl className="preview-line mt-5 hidden max-w-md md:mt-9 lg:mt-4 lg:block">
          {[
            ['Top', selected.notes.top],
            ['Heart', selected.notes.heart],
            ['Base', selected.notes.base],
          ].map(([label, value]) => (
            <div key={label} className="flex items-baseline gap-8 border-t border-line py-2.5 last:border-b md:py-3.5 lg:py-2">
              <dt className="w-14 shrink-0 text-[0.58rem] uppercase tracking-[0.35em] text-bone-dim">{label}</dt>
              <dd className="font-display text-base font-light text-bone md:text-lg lg:text-base">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="preview-line mt-5 flex items-baseline gap-5 md:mt-8 lg:mt-4">
          <p className="font-display text-3xl font-light text-bone md:text-4xl lg:text-[2rem]">${selected.price}</p>
          <p className="text-[0.6rem] uppercase tracking-[0.3em] text-bone-dim">
            Extrait · {selected.size}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onAddToBag(selected)}
          className="preview-line btn-shine group mt-4 w-fit cursor-pointer border px-6 py-3.5 text-left transition-colors duration-700 md:mt-6 lg:mt-5"
          style={{ borderColor: `${selected.glow}88` }}
        >
          <span className="flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.32em] text-bone">
            Add to bag
            <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1.5" />
          </span>
        </button>

        <div className="preview-line mt-7 flex flex-wrap items-center gap-x-9 gap-y-3 md:mt-12 lg:mt-5">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 text-[0.63rem] uppercase tracking-[0.3em] text-bone-dim transition-colors hover:text-gold"
          >
            <ArrowLeft size={13} /> Back to the wall
          </button>
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate(-1)}
              aria-label="Previous perfume"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-bone transition-colors hover:border-gold hover:text-gold md:h-10 md:w-10"
            >
              <ArrowLeft size={15} />
            </button>
            <span className="text-[0.63rem] tracking-[0.35em] text-bone-dim">
              0{selectedIndex + 1} / 0{totalCount}
            </span>
            <button
              type="button"
              onClick={() => onNavigate(1)}
              aria-label="Next perfume"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-bone transition-colors hover:border-gold hover:text-gold md:h-10 md:w-10"
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Collection progress */}
        <div className="preview-line mt-6 flex max-w-md items-center gap-2 lg:mt-4">
          {Array.from({ length: totalCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`View perfume ${i + 1}`}
              onClick={() => onSelectIndex?.(i)}
              className="group flex h-5 flex-1 cursor-pointer items-center"
            >
              <span
                className="block h-px w-full transition-all duration-700 group-hover:opacity-80"
                style={{
                  background: i === selectedIndex ? selected.glow : 'rgba(236,229,216,0.22)',
                  transform: i === selectedIndex ? 'scaleY(2)' : 'scaleY(1)',
                }}
              />
            </button>
          ))}
        </div>
        </div>
      </section>

      {/* Bottle close-up */}
      <section className="relative order-1 h-[50svh] min-h-[300px] shrink-0 overflow-hidden bg-[#0d0c0a] pt-16 md:h-[42svh] md:min-h-[260px] md:pt-20 lg:order-2 lg:h-full lg:min-h-0 lg:pt-0">
        <div className="relative h-full w-full lg:my-6 lg:h-[calc(100%-3rem)]">
        {imgState === 'loading' && (
          <div aria-hidden="true" className="skeleton-stone absolute inset-0 flex items-center justify-center">
            <span className="velmara-spinner h-7 w-7" />
          </div>
        )}

        {imgState === 'error' ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-stone-deep px-6 text-center">
            <p className="font-display text-2xl font-light italic" style={{ color: selected.glow }}>
              {selected.name}
            </p>
            <p className="text-[0.6rem] uppercase tracking-[0.3em] text-bone-dim">
              Image unavailable
            </p>
          </div>
        ) : (
          <img
            ref={imgRef}
            key={selected.id}
            src={selected.image}
            alt={`${selected.name} perfume bottle in its stone niche`}
            draggable={false}
            decoding="async"
            onLoad={() => setImgState('loaded')}
            onError={() => setImgState('error')}
            className={`preview-img absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
              imgState === 'loaded' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian/55 via-transparent to-black/35" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian to-transparent lg:hidden" />
      </section>

      {/* Empty dark stone space — right 30% stays quiet */}
      <section aria-hidden="true" className="relative order-3 hidden overflow-hidden lg:block">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 30% 42%, rgba(236,229,216,0.05), transparent 70%), linear-gradient(to right, rgba(0,0,0,0.25), rgba(0,0,0,0.72))',
          }}
        />
      </section>
    </div>
  );
}

export default memo(PerfumePreview);
