const PAYMENT_METHODS = ['UPI', 'VISA', 'RuPay', 'NetBanking'];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-light-surface-bright border-t border-light-outline-variant mt-gutter-xl"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-8 h-8 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="6" y="2" width="12" height="20" rx="3" stroke="currentColor" strokeWidth="2" />
                <path d="M10 18H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
            <span className="font-display text-headline-md text-light-on-surface">MOBIX</span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            India&apos;s flagship smartphone destination for authorized Apple, Samsung, Google,
            OnePlus, Xiaomi, Nothing, Vivo, and Oppo devices.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-light-on-surface">Quick Links</h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
            <li>
              <a href="#top" className="hover:text-light-primary">
                Home
              </a>
            </li>
            <li>
              <a href="#trending" className="hover:text-light-primary">
                Smartphones
              </a>
            </li>
            <li>
              <a href="#brands" className="hover:text-light-primary">
                Brands
              </a>
            </li>
            <li>
              <a href="#deals" className="hover:text-light-primary">
                Exclusive Deals
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-light-on-surface">Support &amp; Policies</h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
            <li>
              <a href="#why-mobix" className="hover:text-light-primary">
                Customer Support
              </a>
            </li>
            <li>
              <a href="#why-mobix" className="hover:text-light-primary">
                Return &amp; Refund Policy
              </a>
            </li>
            <li>
              <a href="#footer" className="hover:text-light-primary">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#footer" className="hover:text-light-primary">
                Terms &amp; Conditions
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-title-md text-light-on-surface">Payments &amp; Social</h3>
          <div className="flex flex-wrap items-center gap-gutter-xs">
            {PAYMENT_METHODS.map((method) => (
              <span
                key={method}
                className="px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface"
              >
                {method}
              </span>
            ))}
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant pt-gutter-xs">
            Follow @mobix.india on Instagram, X, and YouTube.
          </p>
        </div>
      </div>

      <div className="border-t border-light-outline-variant py-gutter-md">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-light-on-surface-variant font-body text-body-sm">
          <p>© 2026 MOBIX Technologies Pvt. Ltd. All rights reserved.</p>
          <p>All prices inclusive of GST in Indian Rupees (₹).</p>
        </div>
      </div>
    </footer>
  );
}
