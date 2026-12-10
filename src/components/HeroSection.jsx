export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-light-surface-bright border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Copy */}
        <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              bolt
            </span>
            <span>UP TO 40% OFF – LIMITED TIME OFFER</span>
          </span>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Discover Your Next Generation.
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Experience innovation, performance, and style. Find the perfect smartphone that matches
            your lifestyle.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#trending"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container shadow-sm active:scale-95 transition-transform duration-state-change ease-state-change"
            >
              <span>Explore Smartphones</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>

            <a
              href="#deals"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low active:scale-95 transition-transform duration-state-change ease-state-change"
            >
              <span>Shop Latest Deals</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-sm text-light-on-surface-variant">
            <div className="flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-light-primary text-title-md"
                aria-hidden="true"
              >
                verified
              </span>
              <span className="font-body text-body-sm">Official Brand Warranty</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-light-primary text-title-md"
                aria-hidden="true"
              >
                local_shipping
              </span>
              <span className="font-body text-body-sm">Free Express Delivery</span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <span
                className="material-symbols-outlined text-light-primary text-title-md"
                aria-hidden="true"
              >
                currency_rupee
              </span>
              <span className="font-body text-body-sm">No-Cost EMI Available</span>
            </div>
          </div>
        </div>

        {/* Right 3D Product Showcase */}
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-xl overflow-hidden bg-light-surface-container-low border border-light-outline-variant shadow-md">
            <img
              src="/images/hero-phone.png"
              alt="Next-generation flagship 5G smartphone floating with cinematic studio lighting"
              className="w-full h-80 md:h-[460px] object-cover"
            />
            {/* Floating Glassmorphic Spec Card */}
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-72 p-gutter-md rounded-lg bg-light-surface-bright/85 backdrop-blur-md border border-light-outline-variant shadow-lg flex items-center justify-between gap-gutter-md">
              <div>
                <p className="font-label text-label-md text-light-primary">2026 Flagship Lineup</p>
                <p className="font-headline text-title-md text-light-on-surface">
                  Starting at ₹44,999
                </p>
              </div>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md tabular-nums">
                5G AI
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
