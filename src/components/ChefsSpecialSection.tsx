import { CHEFS_SPECIAL_IMAGE } from '../data/oliveTableData';
import { ResilientImage } from './ResilientImage';

interface ChefsSpecialSectionProps {
  onDiscoverMore: () => void;
}

export function ChefsSpecialSection({ onDiscoverMore }: ChefsSpecialSectionProps) {
  return (
    <section
      id="chefs-special"
      className="w-full bg-light-primary text-light-on-primary py-section-sm md:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-center">
        <div className="lg:col-span-7">
          <div className="relative rounded-md overflow-hidden border border-accent/40 bg-light-primary-container">
            <ResilientImage
              src={CHEFS_SPECIAL_IMAGE.src}
              alt={CHEFS_SPECIAL_IMAGE.alt}
              fallbackLabel="Chef's Special of the Day"
              darkFallback
              className="w-full aspect-[4/3] object-cover object-center"
            />
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col items-start gap-gutter-lg">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-10 h-0.5 bg-accent" aria-hidden="true" />
            <span className="font-label text-label-md uppercase tracking-widest text-accent-soft">
              Chef&apos;s Selection
            </span>
          </div>

          <h2 className="font-display text-display-md-mobile md:text-display-md text-cream text-balance">
            Chef&apos;s Special of the Day.
          </h2>

          <p className="font-body text-body-lg text-beige text-pretty max-w-prose">
            A signature creation prepared with fresh ingredients and extraordinary flavours.
          </p>

          <div className="pt-gutter-sm">
            <button
              type="button"
              onClick={onDiscoverMore}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm bg-accent text-on-accent font-label text-label-lg hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-[0.98] transition-colors transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Discover More</span>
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
