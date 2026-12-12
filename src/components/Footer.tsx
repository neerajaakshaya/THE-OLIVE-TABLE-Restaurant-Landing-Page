import { OliveBrandMark } from './Navbar';

export function Footer() {
  return (
    <footer className="w-full bg-light-primary text-light-on-primary border-t border-accent/30">
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-section-sm md:py-section-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-4 flex flex-col items-start gap-gutter-md">
          <a href="#home" className="inline-flex items-center gap-gutter-sm">
            <OliveBrandMark dark />
            <span className="font-headline text-headline-md tracking-wider text-cream uppercase">
              THE OLIVE TABLE
            </span>
          </a>
          <p className="font-body text-body-md text-beige text-pretty max-w-xs">
            Mediterranean-inspired fine dining crafted with seasonal harvests, wood-fired warmth,
            and unhurried hospitality.
          </p>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-gutter-md">
          <h3 className="font-label text-label-md uppercase tracking-widest text-accent-soft">
            Explore
          </h3>
          <nav className="flex flex-col gap-gutter-sm" aria-label="Footer navigation">
            <a
              href="#home"
              className="font-body text-body-md text-beige hover:text-accent transition-colors duration-state-change ease-state-change"
            >
              Home
            </a>
            <a
              href="#about"
              className="font-body text-body-md text-beige hover:text-accent transition-colors duration-state-change ease-state-change"
            >
              About
            </a>
            <a
              href="#menu"
              className="font-body text-body-md text-beige hover:text-accent transition-colors duration-state-change ease-state-change"
            >
              Menu
            </a>
            <a
              href="#gallery"
              className="font-body text-body-md text-beige hover:text-accent transition-colors duration-state-change ease-state-change"
            >
              Gallery
            </a>
            <a
              href="#reservations"
              className="font-body text-body-md text-beige hover:text-accent transition-colors duration-state-change ease-state-change"
            >
              Reservations
            </a>
            <a
              href="#contact"
              className="font-body text-body-md text-beige hover:text-accent transition-colors duration-state-change ease-state-change"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-gutter-md">
          <h3 className="font-label text-label-md uppercase tracking-widest text-accent-soft">
            Opening Hours
          </h3>
          <div className="flex flex-col gap-gutter-xs font-body text-body-md text-beige">
            <p>Tue – Sun: 12:00 PM – 11:00 PM</p>
            <p>Lunch Seating: 12:00 PM – 3:30 PM</p>
            <p>Dinner Seating: 6:30 PM – 11:00 PM</p>
            <p className="text-accent-soft">Monday: Closed</p>
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-gutter-md">
          <h3 className="font-label text-label-md uppercase tracking-widest text-accent-soft">
            Contact
          </h3>
          <div className="flex flex-col gap-gutter-xs font-body text-body-md text-beige">
            <p>14 Olive Grove Lane, Indiranagar</p>
            <p className="font-mono tabular-nums">+91 80 4123 7890</p>
            <p>reservations@theolivetable.in</p>
          </div>
          <div className="flex items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#contact"
              aria-label="Instagram"
              className="text-beige hover:text-accent transition-colors duration-state-change ease-state-change font-label text-label-md"
            >
              Instagram
            </a>
            <a
              href="#contact"
              aria-label="Facebook"
              className="text-beige hover:text-accent transition-colors duration-state-change ease-state-change font-label text-label-md"
            >
              Facebook
            </a>
            <a
              href="#contact"
              aria-label="YouTube"
              className="text-beige hover:text-accent transition-colors duration-state-change ease-state-change font-label text-label-md"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-light-on-primary/15">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-beige/80 font-label text-label-md">
          <p>© 2026 The Olive Table. All rights reserved.</p>
          <p>Crafted for memorable dining.</p>
        </div>
      </div>
    </footer>
  );
}
