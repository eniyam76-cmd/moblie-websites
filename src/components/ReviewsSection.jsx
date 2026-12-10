import { CUSTOMER_REVIEWS } from '../data/storeData';

export default function ReviewsSection() {
  return (
    <section className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section-sm">
      <div className="mb-gutter-lg">
        <h2 className="font-headline text-headline-lg text-light-on-surface">Customer Reviews</h2>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Rated 4.9/5 across 24,000+ verified flagship deliveries in India.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
        {CUSTOMER_REVIEWS.map((review) => (
          <article
            key={review.id}
            className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-xs text-star" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((starIdx) => (
                  <span
                    key={starIdx}
                    className="material-symbols-outlined text-title-md"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="font-body text-body-md text-light-on-surface">{review.quote}</p>
            </div>
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <img
                src={review.avatar}
                alt={review.name}
                className="w-10 h-10 rounded-full object-cover"
                loading="lazy"
              />
              <div>
                <p className="font-label text-label-lg text-light-on-surface">{review.name}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {review.location}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
