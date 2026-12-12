import { HERO_IMAGE } from '../data/oliveTableData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onReserveTable: () => void;
}

export function HeroSection({ onExploreMenu, onReserveTable }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative w-full min-h-[680px] md:min-h-[760px] flex items-center overflow-hidden bg-light-primary"
    >
      <ResilientImage
        src={HERO_IMAGE.src}
        alt={HERO_IMAGE.alt}
        darkFallback
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-light-scrim/85 via-light-scrim/60 to-light-scrim/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-light-scrim/70 via-transparent to-light-scrim/30"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg">
        <div className="max-w-2xl flex flex-col items-start gap-gutter-lg">
          <div className="w-16 h-0.5 bg-accent animate-hero-1" aria-hidden="true" />

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-cream text-balance animate-hero-1">
            A Taste Worth Remembering.
          </h1>

          <p className="font-body text-body-lg text-beige text-pretty max-w-prose animate-hero-2">
            Experience exceptional flavours, fresh ingredients, and unforgettable dining.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm animate-hero-3">
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm bg-light-primary text-light-on-primary border border-accent/60 font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 active:scale-[0.98] transition-colors transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore Our Menu
            </button>

            <button
              type="button"
              onClick={onReserveTable}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm bg-accent text-on-accent font-label text-label-lg hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-[0.98] transition-colors transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                restaurant
              </span>
              <span>Reserve a Table</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
