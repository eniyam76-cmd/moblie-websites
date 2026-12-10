import { useState } from 'react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatusMessage(`Subscribed ${email.trim()} to MOBIX launch alerts.`);
    setEmail('');
  };

  return (
    <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section-sm">
      <div className="p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs max-w-xl">
          <h2 className="font-headline text-headline-lg text-light-on-surface">
            Stay Ahead of Technology.
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Get exclusive offers, new launches, and the latest smartphone updates.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm w-full lg:w-auto"
        >
          <div className="relative flex items-center flex-1 sm:w-80">
            <span
              className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md pointer-events-none"
              aria-hidden="true"
            >
              mail
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full pl-10 pr-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-95 transition-transform duration-state-change"
          >
            <span>Subscribe</span>
          </button>
        </form>
      </div>
      {statusMessage && (
        <p className="mt-gutter-sm font-label text-label-md text-success" role="status">
          {statusMessage}
        </p>
      )}
    </section>
  );
}
