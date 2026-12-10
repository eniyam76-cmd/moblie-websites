import ProductCard from './ProductCard';

export default function TrendingSmartphones({
  products,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onClearFilters,
  hasActiveFilters,
}) {
  const count = products.length;

  return (
    <section id="trending" className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section-sm">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm mb-gutter-lg">
        <div>
          <h2 className="font-headline text-headline-lg text-light-on-surface">
            Trending Smartphones
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Most-loved 5G flagships with instant bank discounts and exchange bonuses.
          </p>
        </div>
        <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
          Showing {count} smartphone{count === 1 ? '' : 's'}
        </span>
      </div>

      {count > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg items-stretch">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
          <span
            className="material-symbols-outlined text-display-md text-light-on-surface-variant"
            aria-hidden="true"
          >
            smartphone
          </span>
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-title-lg text-light-on-surface">
              No matching smartphones found
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Try clearing your search query or brand filter to explore all flagships.
            </p>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
            >
              Reset All Filters
            </button>
          )}
        </div>
      )}
    </section>
  );
}
