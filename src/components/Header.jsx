import { memo } from 'react';
import { brand } from '../arrays/perfumes';

function Header({ bag, accentColor, onResetSelection, onOpenBag, preview = false }) {
  return (
    <header
      className={`fade-up pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start px-6 py-6 md:px-12 ${
        preview ? 'justify-end' : 'justify-between'
      }`}
    >
      {!preview && (
      <button
        type="button"
        onClick={onResetSelection}
        className="pointer-events-auto cursor-pointer text-left leading-none"
      >
        <span className="font-display text-2xl tracking-[0.32em] text-bone md:text-3xl">{brand.name}</span>
        <span className="mt-1.5 block text-[0.55rem] uppercase tracking-[0.42em] text-bone-dim">
          {brand.tagline}
        </span>
      </button>
      )}
      <nav
        className={`pointer-events-auto absolute top-6 hidden items-center gap-4 rounded-full border border-line bg-black/45 px-6 py-3 backdrop-blur-md sm:flex ${
          preview ? 'right-6 md:right-12' : 'left-1/2 -translate-x-1/2'
        }`}
      >
        {!preview && (
          <>
            <button
              type="button"
              onClick={onResetSelection}
              className="cursor-pointer text-sm text-bone transition-colors hover:text-gold"
            >
              Collection
            </button>
            <span className="h-1 w-1 rounded-full bg-bone-dim" />
          </>
        )}
        <button
          type="button"
          onClick={onOpenBag}
          aria-label={`Open bag (${bag} ${bag === 1 ? 'item' : 'items'})`}
          className="flex cursor-pointer items-center gap-2 text-sm text-bone transition-colors hover:text-gold"
        >
          Bag
          <span
            className="flex h-5 w-5 items-center justify-center rounded-full text-[0.65rem] font-medium text-black transition-colors duration-700"
            style={{ background: accentColor }}
          >
            {bag}
          </span>
        </button>
      </nav>
      <button
        type="button"
        onClick={onOpenBag}
        aria-label={`Open bag (${bag} ${bag === 1 ? 'item' : 'items'})`}
        className="pointer-events-auto flex cursor-pointer items-center gap-2 rounded-full border border-line bg-black/45 px-4 py-2 text-sm text-bone backdrop-blur-md transition-colors hover:border-gold sm:hidden"
      >
        Bag
        <span
          className="flex h-5 w-5 items-center justify-center rounded-full text-[0.65rem] font-medium text-black"
          style={{ background: accentColor }}
        >
          {bag}
        </span>
      </button>
    </header>
  );
}

export default memo(Header);
