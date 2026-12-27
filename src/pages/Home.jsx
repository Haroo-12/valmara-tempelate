import { lazy, Suspense, useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { perfumes } from '../arrays/perfumes';
import { gsap, EASE, motionDuration } from '../animations/gsapAnimations';
import Header from '../components/Header';
import PerfumeWall from '../components/PerfumeWall';
import Footer from '../components/Footer';
import LoadingFallback from '../components/LoadingFallback';
import ErrorBoundary from '../components/ErrorBoundary';

const PerfumePreview = lazy(() => import('../components/PerfumePreview'));

// Play the entrance animation on first load only, so returning
// from Checkout (Back to Collection) is instant instead of replaying it.
let homeEntrancePlayed = false;

/**
 * VELMARA — Home page.
 * Wall: five separate perfume niches. Hover = light slightly brighter.
 * Click: preview opens on the same page, bottle monumental on the right.
 */
export default function Home({ bagCount, onAddToBag, onOpenBag }) {
  const [activeId, setActiveId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const root = useRef(null);

  const active = useMemo(
    () => perfumes.find((p) => p.id === activeId) ?? null,
    [activeId]
  );

  const selectedIndex = useMemo(
    () => perfumes.findIndex((p) => p.id === selectedId),
    [selectedId]
  );

  const selected = selectedIndex >= 0 ? perfumes[selectedIndex] : null;
  const accentColor = selected ? selected.glow : '#c8a15a';

  useLayoutEffect(() => {
    if (homeEntrancePlayed) {
      gsap.set('.niche-panel, .wall-line', { opacity: 1, y: 0 });
      return undefined;
    }
    homeEntrancePlayed = true;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: EASE } })
        .fromTo('.niche-panel', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: motionDuration(1.4), stagger: 0.12 })
        .fromTo('.wall-line', { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: motionDuration(1.1), stagger: 0.12 }, '-=0.9');
    }, root);
    return () => ctx.revert();
  }, []);

  const handleHover = useCallback((id) => {
    setActiveId(id);
  }, []);

  const handleSelect = useCallback((id) => {
    setSelectedId(id);
  }, []);

  const handleResetSelection = useCallback(() => {
    setSelectedId(null);
    setActiveId(null);
  }, []);

  const handleNavigate = useCallback(
    (dir) => {
      setSelectedId((currentId) => {
        const currentIndex = perfumes.findIndex((p) => p.id === currentId);
        if (currentIndex < 0) return currentId;
        const next = perfumes[(currentIndex + dir + perfumes.length) % perfumes.length];
        return next.id;
      });
    },
    []
  );

  return (
    <div
      ref={root}
      className={`grain relative h-[100svh] min-h-[540px] bg-obsidian ${
        selected ? 'overflow-hidden' : 'overflow-y-auto'
      }`}
    >
      <PerfumeWall
        perfumes={perfumes}
        activeId={activeId}
        active={active}
        hasSelection={Boolean(selected)}
        onHover={handleHover}
        onSelect={handleSelect}
      />

      {!selected && <Footer />}

      {selected && (
        <ErrorBoundary fullScreen title="Unable to open preview" onReset={handleResetSelection}>
          <Suspense fallback={<LoadingFallback fullScreen label="Opening extrait" />}>
            <PerfumePreview
              selected={selected}
              selectedIndex={selectedIndex}
              totalCount={perfumes.length}
              onBack={handleResetSelection}
              onNavigate={handleNavigate}
              onAddToBag={onAddToBag}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      <Header
        bag={bagCount}
        accentColor={accentColor}
        onResetSelection={handleResetSelection}
        onOpenBag={onOpenBag}
        preview={Boolean(selected)}
      />
    </div>
  );
}
