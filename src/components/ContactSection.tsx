export function ContactSection() {
  return (
    <section
      id="contact"
      className="w-full bg-light-surface py-section-sm md:py-section-lg border-t border-light-outline-variant/50"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between gap-gutter-xl">
          <div className="flex flex-col items-start gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-10 h-0.5 bg-accent" aria-hidden="true" />
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Visit Us
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-primary text-balance">
              Contact &amp; Hours.
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-lg">
            <div className="flex items-start gap-gutter-md">
              <span
                className="material-symbols-outlined text-accent shrink-0 mt-0.5"
                aria-hidden="true"
              >
                location_on
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase tracking-wider text-light-secondary">
                  Address
                </span>
                <p className="font-body text-body-md text-light-on-surface">
                  14 Olive Grove Lane, Indiranagar, Bengaluru 560038
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <span
                className="material-symbols-outlined text-accent shrink-0 mt-0.5"
                aria-hidden="true"
              >
                call
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase tracking-wider text-light-secondary">
                  Phone
                </span>
                <a
                  href="tel:+918041237890"
                  className="font-mono text-body-md tabular-nums text-light-on-surface hover:text-light-primary transition-colors"
                >
                  +91 80 4123 7890
                </a>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <span
                className="material-symbols-outlined text-accent shrink-0 mt-0.5"
                aria-hidden="true"
              >
                mail
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase tracking-wider text-light-secondary">
                  Email
                </span>
                <a
                  href="mailto:reservations@theolivetable.in"
                  className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
                >
                  reservations@theolivetable.in
                </a>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <span
                className="material-symbols-outlined text-accent shrink-0 mt-0.5"
                aria-hidden="true"
              >
                schedule
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase tracking-wider text-light-secondary">
                  Opening Hours
                </span>
                <p className="font-body text-body-md text-light-on-surface">
                  Tuesday – Sunday: 12:00 PM – 11:00 PM
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Monday: Closed for Culinary Prep
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-gutter-md pt-gutter-sm">
            <a
              href="#contact"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-primary hover:border-accent hover:bg-accent hover:text-on-accent flex items-center justify-center transition-colors duration-state-change ease-state-change"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="#contact"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-primary hover:border-accent hover:bg-accent hover:text-on-accent flex items-center justify-center transition-colors duration-state-change ease-state-change"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="#contact"
              aria-label="YouTube"
              className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-primary hover:border-accent hover:bg-accent hover:text-on-accent flex items-center justify-center transition-colors duration-state-change ease-state-change"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
              </svg>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative h-full min-h-[360px] rounded-md overflow-hidden border border-light-outline-variant/70 bg-light-surface-container flex items-center justify-center">
            <svg
              className="absolute inset-0 w-full h-full text-light-outline-variant/50"
              viewBox="0 0 800 500"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <rect width="800" height="500" fill="none" />
              <path
                d="M0 110 L800 155 M0 250 L800 220 M0 385 L800 410"
                stroke="currentColor"
                strokeWidth="10"
              />
              <path
                d="M160 0 L130 500 M395 0 L420 500 M630 0 L590 500"
                stroke="currentColor"
                strokeWidth="8"
              />
              <path
                d="M0 190 L800 175 M270 0 L285 500 M515 0 L495 500"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="6 6"
              />
              <circle
                cx="408"
                cy="235"
                r="90"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>

            <div className="relative z-10 flex flex-col items-center gap-gutter-sm px-gutter-lg text-center">
              <div className="w-14 h-14 rounded-full bg-light-primary text-accent flex items-center justify-center border-2 border-accent">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  restaurant
                </span>
              </div>
              <div className="px-gutter-lg py-gutter-md rounded-md bg-light-surface border border-light-outline-variant">
                <p className="font-headline text-headline-md text-light-primary">
                  THE OLIVE TABLE
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  14 Olive Grove Lane, Indiranagar · Valet Parking Available
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
