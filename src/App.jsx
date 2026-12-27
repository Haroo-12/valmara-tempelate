import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { HashRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { perfumes } from './arrays/perfumes';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingFallback from './components/LoadingFallback';
import BagDrawer from './components/BagDrawer';
import Home from './pages/Home';

const loadCheckout = () => import('./pages/Checkout');
const Checkout = lazy(loadCheckout);

function AppContent() {
  const navigate = useNavigate();
  const [cartEntries, setCartEntries] = useState([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [CheckoutPage, setCheckoutPage] = useState(null);

  // Resolve the checkout component ahead of time so clicking Checkout
  // does not suspend (React holds a Suspense fallback for ~300ms even
  // when the chunk is already downloaded). If it is not ready yet, the
  // existing Suspense loading indicator below still shows.
  const preloadCheckout = useCallback(() => {
    loadCheckout()
      .then((module) => setCheckoutPage(() => module.default))
      .catch(() => {});
  }, []);

  const cartItems = useMemo(() => {
    return cartEntries
      .map((entry) => {
        const perfume = perfumes.find((p) => p.id === entry.id);
        if (!perfume) return null;
        return {
          ...perfume,
          quantity: entry.quantity,
          lineTotal: perfume.price * entry.quantity,
        };
      })
      .filter(Boolean);
  }, [cartEntries]);

  const bagCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems]
  );

  const handleAddToBag = useCallback((perfume) => {
    if (!perfume?.id) return;
    setCartEntries((prev) => {
      const existing = prev.find((entry) => entry.id === perfume.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === perfume.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { id: perfume.id, quantity: 1 }];
    });
  }, []);

  const handleUpdateQuantity = useCallback((id, delta) => {
    setCartEntries((prev) =>
      prev
        .map((entry) =>
          entry.id === id ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((id) => {
    setCartEntries((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const handleClearBag = useCallback(() => {
    setCartEntries([]);
  }, []);

  const handleOpenBag = useCallback(() => {
    // Preload the checkout chunk while the bag is open so the
    // Checkout button navigates immediately when clicked.
    preloadCheckout();
    setIsBagOpen(true);
  }, [preloadCheckout]);

  // Also preload checkout once the browser is idle after first load,
  // without delaying the initial page.
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(preloadCheckout, { timeout: 2000 });
      return () => window.cancelIdleCallback(idleId);
    }
    const timer = window.setTimeout(preloadCheckout, 1000);
    return () => window.clearTimeout(timer);
  }, [preloadCheckout]);

  const handleCloseBag = useCallback(() => {
    setIsBagOpen(false);
  }, []);

  const handleCheckout = useCallback(() => {
    setIsBagOpen(false);
    navigate('/checkout');
  }, [navigate]);

  const handleBackToHome = useCallback(() => {
    navigate('/');
  }, [navigate]);

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              bagCount={bagCount}
              onAddToBag={handleAddToBag}
              onOpenBag={handleOpenBag}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <ErrorBoundary fullScreen title="Unable to load checkout" onReset={handleBackToHome}>
              {CheckoutPage ? (
                <CheckoutPage
                  items={cartItems}
                  subtotal={subtotal}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveItem={handleRemoveItem}
                  onClearBag={handleClearBag}
                  onBack={handleBackToHome}
                  onOpenBag={handleOpenBag}
                />
              ) : (
                <Suspense fallback={<LoadingFallback fullScreen label="Preparing checkout" />}>
                  <Checkout
                    items={cartItems}
                    subtotal={subtotal}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemoveItem={handleRemoveItem}
                    onClearBag={handleClearBag}
                    onBack={handleBackToHome}
                    onOpenBag={handleOpenBag}
                  />
                </Suspense>
              )}
            </ErrorBoundary>
          }
        />
      </Routes>

      <BagDrawer
        isOpen={isBagOpen}
        items={cartItems}
        subtotal={subtotal}
        totalCount={bagCount}
        onClose={handleCloseBag}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary fullScreen title="Unable to load VELMARA">
      <HashRouter>
        <AppContent />
      </HashRouter>
    </ErrorBoundary>
  );
}
