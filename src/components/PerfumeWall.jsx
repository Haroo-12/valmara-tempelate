import { memo } from 'react';
import { brand } from '../arrays/perfumes';
import NicheCard from './NicheCard';

const DUST = [
  { left: '8%', top: '72%', size: 5, duration: '11s', delay: '0s' },
  { left: '22%', top: '82%', size: 4, duration: '14s', delay: '2s' },
  { left: '41%', top: '76%', size: 6, duration: '12s', delay: '4s' },
  { left: '58%', top: '86%', size: 4, duration: '15s', delay: '1s' },
  { left: '73%', top: '74%', size: 5, duration: '13s', delay: '3s' },
  { left: '88%', top: '80%', size: 4, duration: '12s', delay: '5s' },
  { left: '33%', top: '66%', size: 3, duration: '16s', delay: '6s' },
  { left: '66%', top: '64%', size: 3, duration: '14s', delay: '2.5s' },
];

function PerfumeWall({ perfumes, activeId, active, hasSelection, zoomIndex, scrollProgress, onHover, onSelect }) {
  const zooming = zoomIndex >= 0;
  const scale = zooming ? 1.55 : 1 + scrollProgress * 0.16;
  const originX = zooming ? `${10 + zoomIndex * 20}%` : '50%';

  return (
    <div
      className="wall-stage sticky top-0 h-[100svh] overflow-hidden will-change-transform"
      style={{
        transform: `scale(${scale})`,
        transformOrigin: `${originX} 42%`,
        opacity: hasSelection ? 0 : 1,
        filter: zooming ? 'brightness(0.45)' : 'brightness(1)',
        transition:
          'transform 1.15s cubic-bezier(0.65,0,0.25,1), opacity 0.9s ease, filter 1.15s ease',
        pointerEvents: hasSelection || zooming ? 'none' : 'auto',
      }}
    >
      {/* Stone backdrop behind the gaps */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-obsidian"
        style={{
          backgroundImage: `url(${brand.stoneTexture})`,
          backgroundSize: '340px auto',
          backgroundRepeat: 'repeat',
          filter: 'brightness(0.8)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/50" />

      {/* Ambient accent light that follows the hovered perfume */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: active ? 1 : 0,
          background: active
            ? `radial-gradient(ellipse 42% 55% at ${10 + perfumes.findIndex((p) => p.id === active.id) * 20}% 38%, ${active.glow}30, transparent 70%)`
            : 'transparent',
        }}
      />

      {/* Niches */}
      <div className="absolute inset-x-4 bottom-[24%] top-[13%] flex flex-wrap content-start gap-3 sm:inset-x-8 sm:bottom-[22%] sm:top-[8%] sm:flex-nowrap sm:gap-5 lg:inset-x-14">
        {perfumes.map((perfume, i) => (
          <NicheCard
            key={perfume.id}
            perfume={perfume}
            index={i}
            isActive={activeId === perfume.id}
            dimmed={(activeId !== null && activeId !== perfume.id) || (zooming && zoomIndex !== i)}
            onHover={onHover}
            onSelect={onSelect}
          />
        ))}
      </div>

      {/* Reflections on the dark floor band (desktop / tablet) */}
      <div
        aria-hidden="true"
        className="reflection-mask pointer-events-none absolute inset-x-8 top-[78%] hidden h-[19%] gap-5 opacity-35 blur-[6px] sm:flex lg:inset-x-14"
      >
        {perfumes.map((perfume) => (
          <div key={perfume.id} className="relative min-w-0 flex-1 basis-0 overflow-hidden">
            <img
              src={perfume.image}
              alt=""
              draggable={false}
              className="absolute inset-0 h-full w-full -scale-y-100 object-cover object-[50%_38%]"
              style={{
                filter: `brightness(${activeId === perfume.id ? 0.75 : 0.42}) saturate(1.05)`,
                transition: 'filter 0.8s ease',
              }}
            />
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[78%] hidden h-px bg-gradient-to-r from-transparent via-bone/25 to-transparent sm:block"
      />

      {/* Floating dust in the light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {DUST.map((d, i) => (
          <span
            key={i}
            className="dust-particle"
            style={{
              left: d.left,
              top: d.top,
              width: d.size,
              height: d.size,
              animationDuration: d.duration,
              animationDelay: d.delay,
            }}
          />
        ))}
      </div>

      {/* Vertical side label */}
      <p
        aria-hidden="true"
        className="wall-line pointer-events-none absolute left-5 top-1/2 z-10 hidden -translate-y-1/2 text-[0.58rem] uppercase tracking-[0.5em] text-bone-dim/70 lg:block"
        style={{ writingMode: 'vertical-rl', transform: 'translateY(-50%) rotate(180deg)' }}
      >
        Collection N°1 — Five Extraits
      </p>

      {/* Headline */}
      <div
        className="pointer-events-none absolute bottom-7 left-6 z-10 md:bottom-11 md:left-12"
        style={{
          opacity: zooming ? 0 : 1 - scrollProgress * 1.4,
          transform: `translateY(${scrollProgress * -34}px)`,
          transition: 'opacity 0.7s ease',
        }}
      >
        <p className="wall-line eyebrow">{brand.tagline} · Collection N°1</p>
        <h1 className="wall-line mt-2.5 font-display text-4xl font-medium leading-[1.02] text-bone md:text-6xl">
          The{' '}
          <span className="italic transition-colors duration-700" style={{ color: active ? active.glow : '#c8a15a' }}>
            Obsidian
          </span>{' '}
          Hours
        </h1>
        <p className="wall-line mt-3 max-w-sm text-sm leading-relaxed text-bone-dim">{brand.collectionNote}</p>
        <p className="wall-line eyebrow mt-4 !text-bone-dim sm:hidden">Touch a niche to come closer</p>
      </div>

      {/* Bottom-right prompt + scroll hint */}
      <div
        className="pointer-events-none absolute bottom-7 right-6 z-10 hidden flex-col items-end gap-5 md:bottom-11 md:right-12 md:flex"
        style={{ opacity: zooming ? 0 : 1 - scrollProgress * 1.4, transition: 'opacity 0.7s ease' }}
      >
        <p className="wall-line text-right">
          {active ? (
            <span className="eyebrow !text-bone">
              <span
                className="mr-2 inline-block h-1.5 w-1.5 rounded-full align-middle transition-colors duration-700"
                style={{ background: active.glow }}
              />
              {active.name} — Come closer
            </span>
          ) : (
            <span className="eyebrow !text-bone-dim">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-gold align-middle" />
              Select a perfume
            </span>
          )}
        </p>
        <div className="wall-line flex flex-col items-center gap-2">
          <span className="text-[0.55rem] uppercase tracking-[0.42em] text-bone-dim/80">Scroll</span>
          <span className="scroll-line block h-10 w-px bg-gradient-to-b from-gold/80 to-transparent" />
        </div>
      </div>
    </div>
  );
}

export default memo(PerfumeWall);
