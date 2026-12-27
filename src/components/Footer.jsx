import { memo } from 'react';
import { ArrowRight } from 'lucide-react';
import { brand } from '../arrays/perfumes';

function Footer() {
  return (
    <footer className="relative z-30 -mt-6 overflow-hidden rounded-t-[2rem] border-t border-white/15 bg-black/40 px-6 pb-10 pt-10 shadow-[0_-18px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl md:px-12">
      {/* Slow marquee */}
      <div aria-hidden="true" className="pointer-events-none mb-10 overflow-hidden border-b border-line pb-6">
        <div className="marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex items-center">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i} className="flex items-center">
                  <span className="font-display text-3xl font-light italic text-bone/85">{brand.collection}</span>
                  <span className="mx-8 h-1.5 w-1.5 rounded-full bg-gold" />
                  <span className="text-[0.62rem] uppercase tracking-[0.42em] text-bone-dim">Five extraits · Small batch</span>
                  <span className="mx-8 h-1.5 w-1.5 rounded-full bg-gold" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3 md:items-start">
        <div>
          <p className="font-display text-3xl tracking-[0.3em] text-bone">{brand.name}</p>
          <p className="mt-2 text-[0.58rem] uppercase tracking-[0.42em] text-bone-dim">{brand.tagline}</p>
        </div>
        <div>
          <p className="font-display text-xl font-light italic text-bone">Letters from the house</p>
          <p className="mt-2 text-sm leading-relaxed text-bone-dim">
            New extraits, small batches, first access — once a season, never more.
          </p>
          <div className="mt-4 flex max-w-xs items-center gap-3 border-b border-line pb-2">
            <input
              type="email"
              placeholder="Your email"
              aria-label="Email for letters from the house"
              className="w-full bg-transparent text-sm text-bone outline-none placeholder:text-bone-dim"
            />
            <ArrowRight size={16} className="shrink-0 text-gold" />
          </div>
        </div>
        <nav className="flex flex-col gap-3 text-[0.65rem] uppercase tracking-[0.32em] text-bone-dim md:items-end">
          <span className="cursor-pointer transition-colors hover:text-gold">Shipping</span>
          <span className="cursor-pointer transition-colors hover:text-gold">Returns</span>
          <span className="cursor-pointer transition-colors hover:text-gold">Contact</span>
          <span className="cursor-pointer transition-colors hover:text-gold">Instagram</span>
        </nav>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-[0.6rem] uppercase tracking-[0.28em] text-bone-dim">
        <span>© 2026 {brand.name} · {brand.collection}</span>
        <span>Five extraits · Small batch only</span>
      </div>
    </footer>
  );
}

export default memo(Footer);
