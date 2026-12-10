import { useEffect, useState } from 'react';
import { DEAL_BUNDLE_IMAGE } from '../data/storeData';

const INITIAL_SECONDS = 8 * 3600 + 42 * 60 + 19;

export default function DealsSection() {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section id="deals" className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section-sm">
      <div className="rounded-xl overflow-hidden bg-light-inverse-surface text-light-inverse-on-surface grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 p-gutter-lg md:p-gutter-xl flex flex-col items-start gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">
              FLASH DEAL · SAVE ₹25,000
            </span>
            <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-bright/10 border border-light-outline font-mono text-mono-md tabular-nums">
              {hours}h : {minutes}m : {seconds}s
            </span>
          </div>

          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-inverse-on-surface text-balance">
            Flagship Bundle + Free Buds Pro
          </h2>

          <p className="font-body text-body-lg text-light-surface-variant max-w-prose text-pretty">
            Upgrade to the Galaxy S26 Ultra or iPhone 17 Pro Max today and get up to ₹18,000 instant
            bank discount plus ₹7,000 exchange bonus.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#trending"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg hover:bg-light-primary active:scale-95 transition-transform duration-state-change"
            >
              <span>Shop Now</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 h-full">
          <img
            src={DEAL_BUNDLE_IMAGE}
            alt="Flagship smartphones and wireless earbuds bundle offer"
            className="w-full h-64 lg:h-96 object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
