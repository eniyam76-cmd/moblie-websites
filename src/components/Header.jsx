import { useState } from 'react';
import { NAV_LINKS } from '../data/storeData';

export default function Header({
  searchQuery,
  onSearchChange,
  cartCount,
  wishlistCount,
  onOpenCart,
  onToggleWishlistFilter,
  wishlistFilterActive,
  onAccountClick,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-light-surface-bright/85 backdrop-blur-md border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
        {/* Left: Mobile Menu + Brand Logo */}
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>

          <a href="#top" className="flex items-center gap-gutter-sm group">
            <span className="w-9 h-9 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="6" y="2" width="12" height="20" rx="3" stroke="currentColor" strokeWidth="2" />
                <path d="M10 18H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <circle cx="12" cy="7" r="1.5" fill="currentColor" />
              </svg>
            </span>
            <span className="font-display text-headline-md tracking-tight text-light-on-surface">
              MOBIX
            </span>
          </a>
        </div>

        {/* Center: Primary Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`font-label text-label-lg transition-colors duration-state-change ${
                link.active
                  ? 'text-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Search + Utility Icons */}
        <div className="flex items-center gap-gutter-sm">
          <label className="hidden md:flex items-center relative w-64">
            <span className="sr-only font-label text-label-md">Search smartphones</span>
            <span
              className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search iPhone, Galaxy, Pixel..."
              className="w-full pl-10 pr-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:bg-light-surface-container-lowest focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
            />
          </label>

          <button
            type="button"
            aria-label="User account"
            onClick={onAccountClick}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low hover:text-light-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              person
            </span>
          </button>

          <button
            type="button"
            aria-label="Wishlist"
            aria-pressed={wishlistFilterActive}
            onClick={onToggleWishlistFilter}
            className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-state-change ${
              wishlistFilterActive
                ? 'bg-light-secondary-container border-light-primary text-light-primary'
                : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low hover:text-light-primary'
            }`}
          >
            <span
              className="material-symbols-outlined text-title-lg"
              style={wishlistFilterActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              aria-hidden="true"
            >
              favorite
            </span>
            <span
              role="status"
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-gutter-xs rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm tabular-nums"
            >
              {wishlistCount}
            </span>
          </button>

          <button
            type="button"
            aria-label="Shopping cart"
            onClick={onOpenCart}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low hover:text-light-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              shopping_bag
            </span>
            <span
              role="status"
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums"
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-light-outline-variant bg-light-surface-bright px-gutter-md py-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search iPhone, Galaxy, Pixel..."
              className="w-full px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
            />
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-low font-label text-label-lg ${
                    link.active ? 'text-light-primary' : 'text-light-on-surface'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
