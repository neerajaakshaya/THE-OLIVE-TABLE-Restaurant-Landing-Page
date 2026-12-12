import { TESTIMONIALS } from '../data/oliveTableData';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="w-full bg-light-surface-container-low py-section-sm md:py-section-lg border-t border-light-outline-variant/50"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl md:gap-section-sm">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-10 h-0.5 bg-accent" aria-hidden="true" />
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Guest Stories
            </span>
            <span className="w-10 h-0.5 bg-accent" aria-hidden="true" />
          </div>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-primary text-balance">
            What Our Guests Say.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="group h-full flex flex-col justify-between gap-gutter-lg p-gutter-xl rounded-md bg-light-surface border border-light-outline-variant/70 hover:border-accent hover:-translate-y-1 transition-colors transition-transform duration-state-change ease-state-change"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-xs text-accent" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      className="material-symbols-outlined text-title-md"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {item.quote}
                </p>
              </div>
              <div className="flex items-center gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/50">
                <div
                  className="w-11 h-11 rounded-full bg-light-primary text-accent font-headline text-title-md flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <div className="flex flex-col">
                  <span className="font-headline text-headline-md text-light-primary">{item.name}</span>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    {item.role}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
