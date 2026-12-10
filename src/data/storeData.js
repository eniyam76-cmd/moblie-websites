export const BRANDS = [
  { name: 'Apple', series: 'iPhone 17 Series' },
  { name: 'Samsung', series: 'Galaxy S26 & Z' },
  { name: 'Google', series: 'Pixel 10 Pro' },
  { name: 'OnePlus', series: 'OnePlus 15 Flagship' },
  { name: 'Xiaomi', series: 'Xiaomi 17 Ultra' },
  { name: 'Nothing', series: 'Phone (3) Glyph' },
];

export const PRODUCTS = [
  {
    id: 'iphone-17-pro-max',
    brand: 'Apple',
    name: 'iPhone 17 Pro Max',
    price: '₹1,39,900',
    priceNumeric: 139900,
    originalPrice: '₹1,59,900',
    discount: '-13%',
    rating: '4.9',
    reviews: '1,420',
    specs: '6.9-inch Super Retina XDR · A19 Pro · 256GB · 48MP Fusion',
    image: '/images/iphone-17-pro-max.jpg',
    alt: 'Apple iPhone 17 Pro Max in Desert Titanium',
    swatches: [
      { label: 'Desert Titanium', colorClass: 'bg-light-tertiary' },
      { label: 'Natural Titanium', colorClass: 'bg-light-outline-variant' },
      { label: 'Black Titanium', colorClass: 'bg-light-inverse-surface' },
    ],
  },
  {
    id: 'galaxy-s26-ultra',
    brand: 'Samsung',
    name: 'Samsung Galaxy S26 Ultra',
    price: '₹1,19,999',
    priceNumeric: 119999,
    originalPrice: '₹1,34,999',
    discount: '-11%',
    rating: '4.8',
    reviews: '980',
    specs: '6.8-inch Dynamic AMOLED 2X · Snapdragon 8 Elite · 256GB · 200MP Quad',
    image: '/images/galaxy-s26-ultra.jpg',
    alt: 'Samsung Galaxy S26 Ultra in Titanium Black',
    swatches: [
      { label: 'Titanium Black', colorClass: 'bg-light-inverse-surface' },
      { label: 'Titanium Blue', colorClass: 'bg-light-primary' },
      { label: 'Titanium Silver', colorClass: 'bg-light-outline-variant' },
    ],
  },
  {
    id: 'pixel-10-pro',
    brand: 'Google',
    name: 'Google Pixel 10 Pro',
    price: '₹94,999',
    priceNumeric: 94999,
    originalPrice: '₹1,09,999',
    discount: '-14%',
    rating: '4.8',
    reviews: '640',
    specs: '6.3-inch Super Actua LTPO · Tensor G5 · 256GB · 50MP Triple Pro',
    image: '/images/pixel-10-pro.svg',
    alt: 'Google Pixel 10 Pro in Porcelain White',
    swatches: [
      { label: 'Porcelain', colorClass: 'bg-light-surface-bright' },
      { label: 'Obsidian', colorClass: 'bg-light-inverse-surface' },
      { label: 'Hazel', colorClass: 'bg-light-secondary' },
    ],
  },
  {
    id: 'oneplus-15',
    brand: 'OnePlus',
    name: 'OnePlus 15',
    price: '₹64,999',
    priceNumeric: 64999,
    originalPrice: '₹74,999',
    discount: '-13%',
    rating: '4.7',
    reviews: '1,105',
    specs: '6.82-inch ProXDR 120Hz · 6000mAh · 100W SuperVOOC · 256GB',
    image: '/images/oneplus-15.svg',
    alt: 'OnePlus 15 in Glacial Silver',
    swatches: [
      { label: 'Glacial Silver', colorClass: 'bg-light-outline-variant' },
      { label: 'Midnight Ocean', colorClass: 'bg-light-primary' },
      { label: 'Obsidian Eclipse', colorClass: 'bg-light-inverse-surface' },
    ],
  },
  {
    id: 'nothing-phone-3',
    brand: 'Nothing',
    name: 'Nothing Phone (3)',
    price: '₹44,999',
    priceNumeric: 44999,
    originalPrice: '₹54,999',
    discount: '-18%',
    rating: '4.7',
    reviews: '890',
    specs: '6.7-inch LTPO OLED · Glyph Interface 2.0 · 256GB · 50MP Dual',
    image: '/images/nothing-phone-3.jpg',
    alt: 'Nothing Phone (3) with Glyph Interface',
    swatches: [
      { label: 'Transparent White', colorClass: 'bg-light-surface-bright' },
      { label: 'Dark Grey', colorClass: 'bg-light-inverse-surface' },
    ],
  },
  {
    id: 'xiaomi-17-pro',
    brand: 'Xiaomi',
    name: 'Xiaomi 17 Pro',
    price: '₹69,999',
    priceNumeric: 69999,
    originalPrice: '₹79,999',
    discount: '-13%',
    rating: '4.6',
    reviews: '512',
    specs: '6.73-inch AMOLED · Leica Summilux Optics · 512GB · 90W HyperCharge',
    image: '/images/xiaomi-17-pro.jpg',
    alt: 'Xiaomi 17 Pro in Ceramic Black',
    swatches: [
      { label: 'Ceramic Black', colorClass: 'bg-light-inverse-surface' },
      { label: 'Pearl White', colorClass: 'bg-light-surface-bright' },
    ],
  },
  {
    id: 'vivo-x200-pro',
    brand: 'Vivo',
    name: 'Vivo X200 Pro',
    price: '₹84,999',
    priceNumeric: 84999,
    originalPrice: '₹94,999',
    discount: '-11%',
    rating: '4.8',
    reviews: '430',
    specs: '6.78-inch ZEISS Master Color · 200MP Telephoto · 512GB · 6000mAh',
    image: '/images/vivo-x200-pro.svg',
    alt: 'Vivo X200 Pro in Midnight Sapphire',
    swatches: [
      { label: 'Midnight Sapphire', colorClass: 'bg-light-primary' },
      { label: 'Titanium Grey', colorClass: 'bg-light-outline-variant' },
    ],
  },
  {
    id: 'oppo-find-x8-pro',
    brand: 'Oppo',
    name: 'Oppo Find X8 Pro',
    price: '₹89,999',
    priceNumeric: 89999,
    originalPrice: '₹99,999',
    discount: '-10%',
    rating: '4.7',
    reviews: '385',
    specs: '6.78-inch Micro-Quad Curved · Dual Periscope · 512GB · 5910mAh',
    image: '/images/oppo-find-x8-pro.svg',
    alt: 'Oppo Find X8 Pro in Pearl Silver',
    swatches: [
      { label: 'Pearl White', colorClass: 'bg-light-surface-bright' },
      { label: 'Space Black', colorClass: 'bg-light-inverse-surface' },
    ],
  },
];

export const DEAL_BUNDLE_IMAGE = '/images/deal-bundle.jpg';

export const WHY_CHOOSE_ITEMS = [
  {
    icon: 'verified',
    title: '100% Genuine Products',
    description:
      'Factory-sealed devices sourced directly from official brand partners with full Indian warranty.',
  },
  {
    icon: 'local_shipping',
    title: 'Free & Fast Delivery',
    description:
      'Insured same-day or next-day express shipping across 18,000+ Indian PIN codes.',
  },
  {
    icon: 'lock',
    title: 'Secure Online Payments',
    description:
      '256-bit encrypted UPI, RuPay, credit/debit cards, net banking, and no-cost EMI options.',
  },
  {
    icon: 'autorenew',
    title: 'Easy 7-Day Returns',
    description:
      'Hassle-free doorstep pickup and instant refund if your device arrives damaged or mismatched.',
  },
];

export const CUSTOMER_REVIEWS = [
  {
    id: 'rohan',
    name: 'Rohan Kulkarni',
    location: 'Verified Buyer · Bengaluru',
    quote:
      '"Ordered my iPhone 17 Pro Max at 11 AM in Bengaluru and it arrived sealed by 6 PM. Saved ₹12,000 with the instant HDFC card offer."',
    avatar: '/images/avatar-rohan.jpg',
  },
  {
    id: 'ananya',
    name: 'Ananya Verma',
    location: 'Verified Buyer · Mumbai',
    quote:
      '"Comparing specs between the Pixel 10 Pro and Galaxy S26 Ultra was super clean. Zero clutter, transparent pricing, and authentic packaging."',
    avatar: '/images/avatar-ananya.svg',
  },
  {
    id: 'vikram',
    name: 'Vikram Nair',
    location: 'Verified Buyer · New Delhi',
    quote:
      '"Picked up the Nothing Phone (3) during the flash sale. UPI checkout took ten seconds and the GST invoice was ready immediately."',
    avatar: '/images/avatar-vikram.svg',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#top', active: true },
  { label: 'Smartphones', href: '#trending' },
  { label: 'Brands', href: '#brands' },
  { label: 'Deals', href: '#deals' },
  { label: 'Accessories', href: '#why-mobix' },
  { label: 'About Us', href: '#footer' },
];

export function formatINR(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}
