import { useState } from 'react';
import { MENU_CATEGORIES, MENU_DISHES, MenuCategory } from '../data/oliveTableData';
import { ResilientImage } from './ResilientImage';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');

  const filteredDishes =
    activeCategory === 'all'
      ? MENU_DISHES
      : MENU_DISHES.filter((dish) => dish.category === activeCategory);

  return (
    <section
      id="menu"
      className="w-full bg-light-surface py-section-sm md:py-section-lg border-t border-light-outline-variant/50"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl md:gap-section-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="max-w-xl flex flex-col items-start gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-10 h-0.5 bg-accent" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Culinary Selection
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-primary text-balance">
              Explore Our Delicious Menu.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Carefully crafted dishes made with fresh ingredients.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="tablist"
            aria-label="Menu categories"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-gutter-md py-gutter-sm rounded-full font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/70 hover:border-accent'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredDishes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredDishes.map((dish) => (
              <article
                key={dish.id}
                className="group h-full flex flex-col rounded-md overflow-hidden bg-light-surface-container-low border border-light-outline-variant/70 hover:border-accent hover:-translate-y-1 transition-colors transition-transform duration-state-change ease-state-change"
              >
                <div className="overflow-hidden aspect-[4/3] bg-light-surface-container-high">
                  <ResilientImage
                    src={dish.image}
                    alt={dish.alt}
                    fallbackLabel={dish.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-surface-enter ease-surface-enter"
                  />
                </div>
                <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-baseline justify-between gap-gutter-md">
                      <h3 className="font-headline text-headline-md text-light-primary">
                        {dish.name}
                      </h3>
                      <span className="font-mono text-title-md tabular-nums text-light-secondary shrink-0">
                        ₹{dish.price}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {dish.description}
                    </p>
                  </div>
                  <span className="font-label text-label-md uppercase tracking-wider text-light-secondary">
                    {dish.categoryLabel}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="p-gutter-xl rounded-md bg-light-surface-container-low border border-light-outline-variant/70 text-center">
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Our artisanal mocktails, cold-pressed infusions, and curated wine pairings are
              presented tableside.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
