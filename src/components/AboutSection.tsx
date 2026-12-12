import { ABOUT_HIGHLIGHTS, ABOUT_IMAGE } from '../data/oliveTableData';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onDiscoverStory: () => void;
}

export function AboutSection({ onDiscoverStory }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="w-full bg-light-surface py-section-sm md:py-section-lg border-t border-light-outline-variant/50"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-center">
        <div className="lg:col-span-6">
          <div className="relative rounded-md overflow-hidden border border-light-outline-variant/60 bg-light-surface-container-high">
            <ResilientImage
              src={ABOUT_IMAGE.src}
              alt={ABOUT_IMAGE.alt}
              fallbackLabel="Our Story"
              className="w-full aspect-[4/3] object-cover object-center"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-10 h-0.5 bg-accent" aria-hidden="true" />
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Our Story
            </span>
          </div>

          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-primary text-balance">
            More Than Just a Meal.
          </h2>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            At The Olive Table, every evening begins with sun-ripened Mediterranean harvests,
            time-honoured recipes, and an unhurried table shared with the people who matter most.
            From wood-fired coastal dishes to warm, attentive service, we craft moments meant to
            linger long after the last course.
          </p>

          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-xs">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-gutter-sm p-gutter-md rounded-sm bg-light-surface-container-low border border-light-outline-variant/60"
              >
                <span className="material-symbols-outlined text-accent shrink-0" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="font-title text-title-md text-light-primary">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="pt-gutter-sm">
            <button
              type="button"
              onClick={onDiscoverStory}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:scale-[0.98] transition-colors transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Discover Our Story</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
