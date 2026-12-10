import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturedBrands from './components/FeaturedBrands';
import TrendingSmartphones from './components/TrendingSmartphones';
import DealsSection from './components/DealsSection';
import WhyChooseSection from './components/WhyChooseSection';
import ReviewsSection from './components/ReviewsSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import Toast from './components/Toast';
import { PRODUCTS } from './data/storeData';

const INITIAL_CART = [
  { product: PRODUCTS[0], finish: PRODUCTS[0].swatches[0].label, quantity: 1 },
  { product: PRODUCTS[4], finish: PRODUCTS[4].swatches[0].label, quantity: 1 },
];

const INITIAL_WISHLIST = [PRODUCTS[1].id];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBrand, setActiveBrand] = useState(null);
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [wishlistIds, setWishlistIds] = useState(INITIAL_WISHLIST);
  const [cartItems, setCartItems] = useState(INITIAL_CART);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const brandMatch = !activeBrand || product.brand === activeBrand;
      const wishlistMatch = !wishlistOnly || wishlistIds.includes(product.id);
      const queryMatch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.specs.toLowerCase().includes(query);
      return brandMatch && wishlistMatch && queryMatch;
    });
  }, [searchQuery, activeBrand, wishlistOnly, wishlistIds]);

  const handleSelectBrand = (brandName) => {
    setActiveBrand((prev) => (prev === brandName ? null : brandName));
    const trendingEl = document.getElementById('trending');
    if (trendingEl) {
      trendingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleWishlist = (productId) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const handleAddToCart = (product, finish) => {
    const chosenFinish = finish || product.swatches[0]?.label || 'Standard';
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.finish === chosenFinish
      );
      if (existingIdx !== -1) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, finish: chosenFinish, quantity: 1 }];
    });
    showToast(`${product.name} added to cart`);
  };

  const handleUpdateQuantity = (productId, finish, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.finish === finish
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId, finish) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.finish === finish))
    );
    showToast('Removed from bag');
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setActiveBrand(null);
    setWishlistOnly(false);
  };

  const handleToggleWishlistFilter = () => {
    setWishlistOnly((prev) => {
      const next = !prev;
      showToast(next ? 'Showing wishlisted smartphones' : 'Showing all smartphones');
      return next;
    });
    const trendingEl = document.getElementById('trending');
    if (trendingEl) {
      trendingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary selection:text-light-on-primary">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onToggleWishlistFilter={handleToggleWishlistFilter}
        wishlistFilterActive={wishlistOnly}
        onAccountClick={() => showToast('Signed in as MOBIX Member')}
      />

      <main id="top">
        <HeroSection />
        <FeaturedBrands
          activeBrand={activeBrand}
          onSelectBrand={handleSelectBrand}
          onResetBrand={() => setActiveBrand(null)}
        />
        <TrendingSmartphones
          products={filteredProducts}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onQuickView={(product, finish) => setQuickViewItem({ product, finish })}
          onClearFilters={handleClearFilters}
          hasActiveFilters={Boolean(searchQuery || activeBrand || wishlistOnly)}
        />
        <DealsSection />
        <WhyChooseSection />
        <ReviewsSection />
        <NewsletterSection />
      </main>

      <Footer />

      <QuickViewModal
        item={quickViewItem}
        onClose={() => setQuickViewItem(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setCartItems([]);
          showToast('Order placed! Confirmation sent to your email.');
        }}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
