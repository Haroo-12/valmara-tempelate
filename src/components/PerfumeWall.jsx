import { memo } from 'react';
import { brand } from '../arrays/perfumes';
import NicheCard from './NicheCard';

function PerfumeWall({ perfumes, activeId, active, hasSelection, onHover, onSelect }) {
  return (
    <div
      className={`sticky top-0 h-[100svh] transition-all duration-1000 ${
        hasSelection ? 'pointer-events-none scale-[1.04] opacity-0' : 'opacity-100'
      }`}
    >
      {/* Stone backdrop behind the gaps */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-obsidian"
        style={{
          backgroundImage: `url(${brand.stoneTexture})`,
          backgroundSize: '340px auto',
          backgroundRepeat: 'repeat',
          filter: 'brightness(0.85)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/45" />
      <div className="absolute inset-x-4 bottom-[24%] top-[13%] flex flex-wrap content-start gap-3 sm:inset-x-8 sm:bottom-[22%] sm:top-[5%] sm:flex-nowrap sm:gap-5 lg:inset-x-14">
        {perfumes.map((perfume, i) => (
          <NicheCard
            key={perfume.id}
            perfume={perfume}
            index={i}
            isActive={activeId === perfume.id}
            dimmed={activeId !== null && activeId !== perfume.id}
            onHover={onHover}
            onSelect={onSelect}
          />
        ))}
      </div>

      {/* Headline */}
      <div className="pointer-events-none absolute bottom-7 left-6 z-10 md:bottom-11 md:left-12">
        <p className="wall-line eyebrow">{brand.tagline} · Collection N°1</p>
        <h1 className="wall-line mt-2.5 font-display text-4xl font-medium leading-[1.05] text-bone md:text-[3.4rem]">
          The{' '}
          <span className="italic transition-colors duration-700" style={{ color: active ? active.glow : '#c8a15a' }}>
            Obsidian
          </span>{' '}
          Hours
        </h1>
        <p className="wall-line mt-2.5 max-w-sm text-sm text-bone-dim">{brand.collectionNote}</p>
        <p className="wall-line eyebrow mt-4 !text-bone-dim sm:hidden">Touch a niche to come closer</p>
      </div>

      <p className="wall-line pointer-events-none absolute bottom-7 right-6 z-10 hidden text-right md:bottom-11 md:right-12 md:block">
        {active ? (
          <span className="eyebrow !text-bone">{active.name} — Come closer</span>
        ) : (
          <span className="eyebrow !text-bone-dim">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-gold align-middle" />
            Select a perfume
          </span>
        )}
      </p>
    </div>
  );
}

export default memo(PerfumeWall);
