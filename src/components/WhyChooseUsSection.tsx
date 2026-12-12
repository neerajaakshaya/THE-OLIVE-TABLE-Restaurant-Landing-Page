import { WHY_CHOOSE_US_FEATURES } from '../data/oliveTableData';

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="w-full bg-light-surface-container-low py-section-sm md:py-section-lg border-t border-light-outline-variant/50"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl md:gap-section-sm">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-md">
          <div className="w-12 h-0.5 bg-accent" aria-hidden="true" />
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-primary text-balance">
            Why Choose Us
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Every detail—from our morning market deliveries to the final pour at your table—is
            guided by care and craft.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {WHY_CHOOSE_US_FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="group h-full flex flex-col items-start gap-gutter-md p-gutter-xl rounded-md bg-light-surface border border-light-outline-variant/70 hover:border-accent hover:-translate-y-1 transition-colors transition-transform duration-state-change ease-state-change"
            >
              <div className="w-12 h-12 rounded-sm bg-light-primary text-accent flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined" aria-hidden="true">
                  {feature.icon}
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-primary">{feature.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
