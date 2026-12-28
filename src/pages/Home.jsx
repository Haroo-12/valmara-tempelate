import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { perfumes } from '../arrays/perfumes';
import { gsap, EASE, motionDuration } from '../animations/gsapAnimations';
import Header from '../components/Header';
import PerfumeWall from '../components/PerfumeWall';
import Footer from '../components/Footer';
import ErrorBoundary from '../components/ErrorBoundary';

const loadPreview = () => import('../components/PerfumePreview');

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
  const [zoomId, setZoomId] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [PreviewPage, setPreviewPage] = useState(null);
  const root = useRef(null);
  const transitionTimer = useRef(null);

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
      // Gallery lights rising: exposure ramp first, copy follows.
      gsap
        .timeline({ defaults: { ease: EASE } })
        .fromTo(
          '.wall-stage',
          { filter: 'brightness(0.32) saturate(0.7)' },
          { filter: 'brightness(1) saturate(1)', duration: motionDuration(1.9), clearProps: 'filter' }
        )
        .fromTo(
          '.niche-panel',
          { opacity: 0, y: 44, clipPath: 'inset(12% 0% 0% 0%)' },
          { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: motionDuration(1.5), stagger: 0.13 },
          0.15
        )
        .fromTo('.wall-line', { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: motionDuration(1.1), stagger: 0.12 }, '-=1.0');
    }, root);
    return () => ctx.revert();
  }, []);

  // Preload the preview so clicking a niche goes straight to it,
  // with no loading indicator in between.
  const preloadPreview = useCallback(() => {
    loadPreview()
      .then((module) => setPreviewPage(() => module.default))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(preloadPreview, { timeout: 1500 });
      return () => window.cancelIdleCallback(idleId);
    }
    const timer = window.setTimeout(preloadPreview, 600);
    return () => window.clearTimeout(timer);
  }, [preloadPreview]);

  const handleHover = useCallback(
    (id) => {
      setActiveId(id);
      if (id) preloadPreview();
    },
    [preloadPreview]
  );

  const handleSelect = useCallback((id) => {
    // Camera move: zoom toward the chosen niche, then open the preview.
    setActiveId(id);
    setZoomId(id);
    if (transitionTimer.current) clearTimeout(transitionTimer.current);
    const zoomMs = window.innerWidth < 640 ? 620 : 980;
    // Wait for both the zoom and the preview code, then open directly.
    Promise.all([
      new Promise((resolve) => {
        transitionTimer.current = setTimeout(resolve, zoomMs);
      }),
      loadPreview().then((module) => setPreviewPage(() => module.default)),
    ])
      .then(() => {
        setSelectedId(id);
        setZoomId(null);
      })
      .catch(() => setZoomId(null));
  }, []);

  const handleResetSelection = useCallback(() => {
    if (transitionTimer.current) clearTimeout(transitionTimer.current);
    setZoomId(null);
    setSelectedId((current) => {
      if (!current) {
        setActiveId(null);
        return current;
      }
      // Reverse move: preview dissolves, the wall brightens back.
      setIsClosing(true);
      transitionTimer.current = setTimeout(() => {
        setSelectedId(null);
        setActiveId(null);
        setIsClosing(false);
      }, 620);
      return current;
    });
  }, []);

  const handleSelectIndex = useCallback((index) => {
    const perfume = perfumes[index];
    if (perfume) setSelectedId(perfume.id);
  }, []);

  const handleScroll = useCallback((e) => {
    const el = e.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    setScrollProgress(max > 0 ? Math.min(1, el.scrollTop / max) : 0);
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
      onScroll={handleScroll}
      className={`grain relative h-[100svh] min-h-[540px] bg-obsidian ${
        selected ? 'overflow-hidden' : 'overflow-x-hidden overflow-y-auto'
      }`}
    >
      <PerfumeWall
        perfumes={perfumes}
        activeId={activeId}
        active={active}
        hasSelection={Boolean(selected)}
        zoomIndex={perfumes.findIndex((p) => p.id === zoomId)}
        scrollProgress={scrollProgress}
        onHover={handleHover}
        onSelect={handleSelect}
      />

      {!selected && <Footer />}

      {selected && PreviewPage && (
        <ErrorBoundary fullScreen title="Unable to open preview" onReset={handleResetSelection}>
            <PreviewPage
              selected={selected}
              selectedIndex={selectedIndex}
              totalCount={perfumes.length}
              isClosing={isClosing}
              onBack={handleResetSelection}
              onNavigate={handleNavigate}
              onSelectIndex={handleSelectIndex}
              onAddToBag={onAddToBag}
            />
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
