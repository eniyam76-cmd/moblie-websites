import { useEffect } from 'react';
import { formatINR } from '../data/storeData';

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.priceNumeric * item.quantity,
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/50 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-light-surface-container-lowest border-l border-light-outline-variant shadow-2xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-gutter-lg border-b border-light-outline-variant flex items-center justify-between">
          <div>
            <h2 id="cart-drawer-title" className="font-headline text-headline-md text-light-on-surface">
              Your Bag
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Free insured express delivery included
            </p>
          </div>
          <button
            type="button"
            aria-label="Close shopping cart"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center hover:bg-light-surface-container"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-gutter-sm py-section-sm">
              <span
                className="material-symbols-outlined text-display-md text-light-on-surface-variant"
                aria-hidden="true"
              >
                shopping_bag
              </span>
              <p className="font-headline text-title-md text-light-on-surface">Your bag is empty</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Add a flagship smartphone to unlock bank discounts and free delivery.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.id}-${item.finish}`}
                className="p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant flex gap-gutter-md items-center"
              >
                <img
                  src={item.product.image}
                  alt={item.product.alt}
                  className="w-16 h-16 rounded-md object-cover bg-light-surface-bright shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-label text-label-sm text-light-primary">{item.product.brand}</p>
                  <p className="font-headline text-title-md text-light-on-surface truncate">
                    {item.product.name}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {item.finish}
                  </p>
                  <p className="font-headline text-label-lg text-light-on-surface tabular-nums mt-gutter-xs">
                    {formatINR(item.product.priceNumeric * item.quantity)}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-gutter-xs">
                  <button
                    type="button"
                    aria-label={`Remove ${item.product.name}`}
                    onClick={() => onRemoveItem(item.product.id, item.finish)}
                    className="text-light-on-surface-variant hover:text-light-error"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      delete
                    </span>
                  </button>
                  <div className="flex items-center gap-gutter-xs bg-light-surface-bright rounded-full border border-light-outline-variant px-gutter-xs py-0.5">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => onUpdateQuantity(item.product.id, item.finish, -1)}
                      className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-light-surface-container-low text-light-on-surface"
                    >
                      -
                    </button>
                    <span className="font-label text-label-md tabular-nums w-5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => onUpdateQuantity(item.product.id, item.finish, 1)}
                      className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-light-surface-container-low text-light-on-surface"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-gutter-lg border-t border-light-outline-variant bg-light-surface-bright flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Subtotal (incl. GST)
              </span>
              <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                {formatINR(subtotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={onCheckout}
              className="w-full py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
