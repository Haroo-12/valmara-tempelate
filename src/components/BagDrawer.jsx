import { memo, useEffect, useRef, useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';

function BagDrawer({
  isOpen,
  items,
  subtotal,
  totalCount,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const resetTimerRef = useRef(null);

  // Reset the button whenever the bag is reopened.
  useEffect(() => {
    if (isOpen) setIsCheckingOut(false);
  }, [isOpen]);

  useEffect(
    () => () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    },
    []
  );

  const handleCheckoutClick = () => {
    if (isCheckingOut) return;
    setIsCheckingOut(true);
    // Let the "Checkout..." feedback paint before navigating.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        try {
          onCheckout();
        } catch {
          setIsCheckingOut(false);
          return;
        }
        // Safety reset if navigation somehow does not happen.
        resetTimerRef.current = window.setTimeout(() => setIsCheckingOut(false), 4000);
      });
    });
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-line bg-[#0d0c0a] shadow-2xl transition-transform duration-500 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-6 py-5 md:px-7">
          <div>
            <p className="font-display text-2xl font-normal tracking-wide text-bone">
              Your Bag
            </p>
            <p className="mt-0.5 text-[0.58rem] uppercase tracking-[0.32em] text-bone-dim">
              {totalCount === 0
                ? 'Empty'
                : `${totalCount} ${totalCount === 1 ? 'extrait' : 'extraits'}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line text-bone-dim transition-colors hover:border-gold hover:text-gold"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 md:px-7">
          {items.length === 0 ? (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-line text-gold/80">
                <ShoppingBag size={20} strokeWidth={1.5} />
              </div>
              <p className="font-display text-2xl font-light italic text-bone">
                Your bag is empty
              </p>
              <p className="mt-2 max-w-[240px] text-xs leading-relaxed text-bone-dim">
                Select a perfume from the Obsidian Hours collection to begin.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 cursor-pointer border-b border-gold pb-1 text-[0.63rem] uppercase tracking-[0.32em] text-bone transition-colors hover:text-gold"
              >
                Explore collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-5 first:pt-1 last:pb-1">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden border border-line bg-stone-deep">
                    <img
                      src={item.image}
                      alt={item.name}
                      decoding="async"
                      className="h-full w-full object-cover object-[50%_38%]"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p
                          className="truncate font-display text-xl font-light leading-tight text-bone"
                        >
                          {item.name}
                        </p>
                        <p className="mt-1 text-[0.58rem] uppercase tracking-[0.26em] text-bone-dim">
                          {item.concentration} · {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="shrink-0 cursor-pointer p-1 text-bone-dim transition-colors hover:text-gold"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="flex items-center border border-line">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-bone-dim transition-colors hover:bg-stone-soft hover:text-bone"
                        >
                          <Minus size={12} />
                        </button>
                        <span
                          className="min-w-[2rem] text-center text-xs tabular-nums text-bone"
                          aria-label={`Quantity ${item.quantity}`}
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-bone-dim transition-colors hover:bg-stone-soft hover:text-bone"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-display text-xl font-light text-bone">
                          ${item.lineTotal}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-[0.58rem] text-bone-dim">
                            ${item.price} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-line bg-obsidian/95 px-6 py-5 md:px-7">
            <div className="flex items-baseline justify-between">
              <span className="text-[0.62rem] uppercase tracking-[0.32em] text-bone-dim">
                Subtotal
              </span>
              <span className="font-display text-2xl font-light text-bone">
                ${subtotal}
              </span>
            </div>
            <p className="mt-1.5 text-[0.68rem] text-bone-dim">
              Complimentary insured delivery on all extraits.
            </p>
            <button
              type="button"
              onClick={handleCheckoutClick}
              disabled={isCheckingOut}
              aria-busy={isCheckingOut}
              className="btn-shine group mt-5 flex w-full cursor-pointer items-center justify-center gap-3 bg-gold px-6 py-3.5 text-[0.68rem] font-medium uppercase tracking-[0.32em] text-obsidian transition-colors hover:bg-gold-soft disabled:cursor-wait disabled:opacity-70"
            >
              {isCheckingOut ? 'Checkout...' : 'Checkout'}
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default memo(BagDrawer);
