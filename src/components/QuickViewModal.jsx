import { useEffect } from 'react';

export default function QuickViewModal({ item, onClose, onAddToCart }) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const { product, finish } = item;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/50 backdrop-blur-sm flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qv-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-xl p-gutter-lg flex flex-col gap-gutter-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-md text-light-primary">{product.brand}</span>
            <h3 id="qv-title" className="font-headline text-headline-md text-light-on-surface">
              {product.name}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close quick view"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center hover:bg-light-surface-container"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-gutter-md items-center">
          <img
            src={product.image}
            alt={product.alt}
            className="w-40 h-40 rounded-lg object-cover bg-light-surface-container-low"
          />
          <div className="flex flex-col gap-gutter-sm">
            <p className="font-body text-body-md text-light-on-surface-variant">{product.specs}</p>
            {finish && (
              <p className="font-label text-label-md text-light-on-surface">
                Finish: <span className="text-light-primary">{finish}</span>
              </p>
            )}
            <div className="flex items-baseline gap-gutter-xs">
              <p className="font-headline text-headline-md text-light-on-surface tabular-nums">
                {product.price}
              </p>
              <span className="font-body text-body-sm text-light-on-surface-variant line-through tabular-nums">
                {product.originalPrice}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-lg hover:bg-light-surface-container"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onAddToCart(product, finish);
              onClose();
            }}
            className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
