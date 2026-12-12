import { useEffect, useState } from 'react';
import { GALLERY_ITEMS, GalleryItem } from '../data/oliveTableData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="gallery"
      className="w-full bg-light-surface py-section-sm md:py-section-lg border-t border-light-outline-variant/50"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl md:gap-section-sm">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-10 h-0.5 bg-accent" aria-hidden="true" />
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Visual Journal
            </span>
            <span className="w-10 h-0.5 bg-accent" aria-hidden="true" />
          </div>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-primary text-balance">
            A Glimpse Into Our World.
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            From morning prep in our open kitchen to candlelit evenings beneath the olive trees.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              className="group relative rounded-md overflow-hidden border border-light-outline-variant/60 bg-light-surface-container-high aspect-[4/3]"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                aria-label={`View ${item.title} in full screen`}
                className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  fallbackLabel={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-surface-enter ease-surface-enter"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-gutter-lg bg-gradient-to-t from-light-scrim/85 via-light-scrim/40 to-transparent">
                  <span className="font-headline text-headline-md text-cream">{item.title}</span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {selectedItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-light-scrim/80 flex items-center justify-center p-gutter-lg"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-md overflow-hidden bg-light-primary border border-accent/40"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-scrim/70 text-cream hover:bg-light-scrim focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <ResilientImage
              src={selectedItem.image}
              alt={selectedItem.alt}
              fallbackLabel={selectedItem.title}
              darkFallback
              className="w-full max-h-[75vh] object-cover object-center"
            />
            <div className="px-gutter-xl py-gutter-md bg-light-primary text-cream flex items-center justify-between gap-gutter-md">
              <span className="font-headline text-headline-md">{selectedItem.title}</span>
              <span className="font-body text-body-md text-beige hidden sm:inline">
                The Olive Table
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
