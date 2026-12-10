import { WHY_CHOOSE_ITEMS } from '../data/storeData';

export default function WhyChooseSection() {
  return (
    <section id="why-mobix" className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section-sm">
      <div className="mb-gutter-lg">
        <h2 className="font-headline text-headline-lg text-light-on-surface">Why Choose MOBIX?</h2>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Built for flagship buyers who expect authenticity, speed, and zero-hassle support.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
        {WHY_CHOOSE_ITEMS.map((item) => (
          <article
            key={item.title}
            className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-sm"
          >
            <div className="w-11 h-11 rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined" aria-hidden="true">
                {item.icon}
              </span>
            </div>
            <h3 className="font-headline text-title-md text-light-on-surface">{item.title}</h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
