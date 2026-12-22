import { useState, useEffect } from 'react';
import { ArrowUpRight, Instagram, Menu, X } from 'lucide-react';
import { NAV_ITEMS, STUDIO_CONTACT, STUDIO_MEDIA } from '../data/siteContent';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-8 px-6 md:h-[76px]">
        {/* Zone 1: Official logo + single-line wordmark */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-obsidian focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
          aria-label="TANTRAX home"
        >
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-obsidian">
            <img
              src={STUDIO_MEDIA.logo}
              alt="TANTRAX logo"
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.28] object-cover object-center mix-blend-lighten"
            />
          </span>
          <span className="font-display text-[17px] font-extrabold tracking-[-0.045em]">
            TANTRA<span className="text-cobalt">X</span>
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap text-[13px] font-medium text-ink/80 transition-colors duration-150 hover:text-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Instagram icon + primary action */}
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={STUDIO_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TANTRAX on Instagram"
            title="Instagram — @tantrax_pvt_ltd"
            className="hidden h-10 w-10 items-center justify-center text-ink/80 transition-colors duration-150 hover:bg-surface hover:text-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt md:inline-flex"
          >
            <Instagram className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap bg-obsidian px-4 py-2.5 text-[12px] font-semibold text-white transition-colors duration-150 hover:bg-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt md:inline-flex"
          >
            Start a Project
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center text-obsidian transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-cobalt md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-line bg-canvas px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-line/60 text-[15px] font-medium text-ink transition-colors hover:text-cobalt"
              >
                {item.label}
              </a>
            ))}
            <a
              href={STUDIO_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center gap-2 border-b border-line/60 text-[15px] font-medium text-ink transition-colors hover:text-ember"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              Instagram ({STUDIO_CONTACT.instagramHandle})
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex min-h-[46px] items-center justify-between bg-obsidian px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-cobalt"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
