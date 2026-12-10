import { BRANDS } from '../data/storeData';

export default function FeaturedBrands({ activeBrand, onSelectBrand, onResetBrand }) {
  return (
    <section id="brands" className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section-sm">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm mb-gutter-lg">
        <div>
          <h2 className="font-headline text-headline-lg text-light-on-surface">Featured Brands</h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Authorized flagship collections from the world&apos;s leading smartphone makers.
          </p>
        </div>
        {activeBrand && (
          <button
            type="button"
            onClick={onResetBrand}
            className="self-start sm:self-auto font-label text-label-lg text-light-primary hover:underline"
          >
            Show all brands
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md items-stretch">
        {BRANDS.map((brand) => {
          const isSelected = activeBrand === brand.name;
          return (
            <button
              key={brand.name}
              type="button"
              onClick={() => onSelectBrand(brand.name)}
              aria-pressed={isSelected}
              className={`h-full p-gutter-md rounded-lg bg-light-surface-container-lowest border transition-colors duration-state-change flex flex-col items-center justify-center text-center gap-gutter-xs hover:border-light-primary hover:shadow-md ${
                isSelected ? 'border-light-primary ring-2 ring-light-primary/15' : 'border-light-outline-variant'
              }`}
            >
              <span className="font-headline text-title-lg text-light-on-surface">{brand.name}</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {brand.series}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
