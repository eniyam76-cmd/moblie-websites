import { useState } from 'react';

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
}) {
  const [selectedSwatchIndex, setSelectedSwatchIndex] = useState(0);
  const selectedFinish = product.swatches[selectedSwatchIndex]?.label;

  return (
    <article className="h-full p-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:shadow-lg transition-transform duration-card-hover ease-card-hover flex flex-col justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-sm">
        <div className="relative rounded-md bg-light-surface-container-low overflow-hidden">
          <img
            src={product.image}
            alt={product.alt}
            className="w-full h-44 sm:h-52 object-cover"
            loading="lazy"
          />
          <span className="absolute top-2.5 left-2.5 px-gutter-sm py-gutter-xs rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm tabular-nums">
            {product.discount}
          </span>
          <button
            type="button"
            aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${
              isWishlisted ? 'from' : 'to'
            } wishlist`}
            aria-pressed={isWishlisted}
            onClick={() => onToggleWishlist(product.id)}
            className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-light-surface-bright/90 border border-light-outline-variant hover:text-light-error flex items-center justify-center transition-colors duration-state-change ${
              isWishlisted ? 'text-light-error' : 'text-light-on-surface'
            }`}
          >
            <span
              className="material-symbols-outlined text-title-md"
              style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}
              aria-hidden="true"
            >
              favorite
            </span>
          </button>
        </div>

        <div className="flex items-center justify-between gap-gutter-xs">
          <span className="font-label text-label-md text-light-primary">{product.brand}</span>
          <div className="flex items-center gap-gutter-xs">
            <span
              className="material-symbols-outlined text-star text-title-md"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              star
            </span>
            <span className="font-label text-label-md text-light-on-surface tabular-nums">
              {product.rating}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              ({product.reviews})
            </span>
          </div>
        </div>

        <h3 className="font-headline text-title-lg text-balance text-light-on-surface">
          {product.name}
        </h3>

        {/* Color Options */}
        <div className="flex items-center gap-gutter-xs" aria-label="Available finishes">
          {product.swatches.map((swatch, idx) => {
            const active = idx === selectedSwatchIndex;
            return (
              <button
                key={swatch.label}
                type="button"
                title={swatch.label}
                aria-label={swatch.label}
                aria-pressed={active}
                onClick={() => setSelectedSwatchIndex(idx)}
                className={`w-4 h-4 rounded-full ${swatch.colorClass} ${
                  active
                    ? 'border-2 border-light-primary'
                    : 'border border-light-outline'
                }`}
              />
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-gutter-sm">
        <div className="flex items-baseline flex-wrap gap-gutter-xs">
          <span className="font-headline text-title-lg text-balance text-light-on-surface tabular-nums">
            {product.price}
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant line-through tabular-nums">
            {product.originalPrice}
          </span>
        </div>
        <footer className="flex items-center gap-gutter-xs">
          <button
            type="button"
            onClick={() => onAddToCart(product, selectedFinish)}
            className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-sm py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              shopping_bag
            </span>
            <span>Add to Cart</span>
          </button>
          <button
            type="button"
            aria-label={`Quick view ${product.name}`}
            onClick={() => onQuickView(product, selectedFinish)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              visibility
            </span>
          </button>
        </footer>
      </div>
    </article>
  );
}
