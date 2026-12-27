import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { HashRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { perfumes } from './arrays/perfumes';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingFallback from './components/LoadingFallback';
import BagDrawer from './components/BagDrawer';
import Home from './pages/Home';

const Checkout = lazy(() => import('./pages/Checkout'));

function AppContent() {
  const navigate = useNavigate();
  const [cartEntries, setCartEntries] = useState([]);
  const [isBagOpen, setIsBagOpen] = useState(false);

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
    setIsBagOpen(true);
  }, []);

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
