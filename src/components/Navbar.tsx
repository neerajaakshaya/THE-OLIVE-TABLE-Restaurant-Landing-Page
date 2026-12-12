import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from '../data/oliveTableData';

interface NavbarProps {
  activeSection: string;
  onBookTable: () => void;
}

export function OliveBrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <svg
      className={`w-8 h-8 shrink-0 ${dark ? 'text-accent' : 'text-light-primary'}`}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="18"
        cy="18"
        r="16.5"
        stroke="currentColor"
        strokeWidth="1.25"
        className="text-accent"
      />
      <path
        d="M11 24C14.5 21.5 19.5 16.5 24.5 11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse
        cx="15"
        cy="15.5"
        rx="2.4"
        ry="4"
        transform="rotate(-35 15 15.5)"
        fill="currentColor"
        className={dark ? 'text-cream' : 'text-light-primary'}
      />
      <ellipse
        cx="21"
        cy="20"
        rx="2.2"
        ry="3.8"
        transform="rotate(20 21 20)"
        fill="currentColor"
        className={dark ? 'text-accent-soft' : 'text-light-primary-container'}
      />
      <circle cx="19.5" cy="14" r="2.1" fill="currentColor" className="text-accent" />
    </svg>
  );
}

export function Navbar({ activeSection, onBookTable }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (drawerOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  const handleClose = () => setDrawerOpen(false);

  const handleDrawerBookClick = () => {
    setDrawerOpen(false);
    onBookTable();
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl h-20 flex items-center justify-between gap-gutter-lg">
          <a
            href="#home"
            className="inline-flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm whitespace-nowrap shrink-0"
          >
            <OliveBrandMark />
            <span className="font-headline text-headline-md tracking-wider text-light-primary uppercase whitespace-nowrap">
              THE OLIVE TABLE
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-gutter-xl" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative py-gutter-xs font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change ${
                    isActive
                      ? 'text-light-primary after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-accent'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={onBookTable}
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-accent text-on-accent font-label text-label-lg hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-[0.98] transition-colors transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book a Table
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-controls="mobile-nav-drawer"
              aria-expanded={drawerOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-light-on-surface hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-labelledby="drawer-left-01-title"
        onCancel={(e) => {
          e.preventDefault();
          handleClose();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            handleClose();
          }
        }}
        className="m-0 h-full max-h-full w-80 max-w-[85vw] bg-light-surface text-light-on-surface border-r border-light-outline-variant p-0 backdrop:bg-light-scrim/60"
      >
        <div className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-light-outline-variant">
          <h2
            id="drawer-left-01-title"
            className="font-headline text-headline-md text-light-primary tracking-wide uppercase"
          >
            THE OLIVE TABLE
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close navigation"
            className="inline-flex items-center justify-center w-11 h-11 rounded-sm text-light-on-surface hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="p-gutter-lg flex flex-col justify-between gap-gutter-xl">
          <nav className="flex flex-col gap-gutter-sm" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleClose}
                  className={`px-gutter-sm py-gutter-sm rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                    isActive
                      ? 'bg-light-surface-container-low text-light-primary'
                      : 'text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="pt-gutter-md border-t border-light-outline-variant">
            <button
              type="button"
              onClick={handleDrawerBookClick}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm bg-accent text-on-accent font-label text-label-lg hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              Book a Table
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
