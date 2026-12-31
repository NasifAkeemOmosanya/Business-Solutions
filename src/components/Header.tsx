import { useEffect, useState } from 'react';
import { Menu, Moon, X } from 'lucide-react';
import { FIRM_INFO, PageRoute, ROUTE_PATHS } from '../data/firmData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'services', label: 'Services' },
  { route: 'practice-areas', label: 'Practice Areas' },
  { route: 'sectors', label: 'Sectors' },
  { route: 'about', label: 'About Us' },
  { route: 'contact', label: 'Contact Us' },
];

export function Header({ activeRoute, onNavigate, theme, onToggleTheme }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    setMobileOpen(false);
  }, [activeRoute]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) {
    e.preventDefault();
    onNavigate(route);
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest/98 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 h-16 lg:h-20 flex items-center justify-between gap-6">
        <a
          href={ROUTE_PATHS.home}
          onClick={(e) => handleClick(e, 'home')}
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 rounded-sm"
        >
          <BrandMark size="md" />
          <span className="font-headline text-[14px] sm:text-base font-bold text-light-primary tracking-tight whitespace-nowrap truncate">
            {FIRM_INFO.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 shrink-0">
          {NAV_LINKS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <a
                key={item.route}
                href={ROUTE_PATHS[item.route]}
                onClick={(e) => handleClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`type-label-sm py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 border-b-2 ${
                  isActive
                    ? 'text-light-primary border-light-primary'
                    : 'text-light-on-surface-variant border-transparent hover:text-light-primary hover:border-light-outline-variant'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={isDark}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className={`inline-flex items-center justify-center w-10 h-10 rounded border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 shrink-0 ${
              isDark
                ? 'border-light-primary bg-light-secondary-container text-light-primary hover:bg-light-surface-container-high'
                : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary'
            }`}
          >
            <Moon
              className={`w-[18px] h-[18px] transition-transform duration-200 ${isDark ? 'fill-current -rotate-12' : 'fill-none'}`}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </button>
          <a
            href={ROUTE_PATHS.book}
            onClick={(e) => handleClick(e, 'book')}
            aria-current={activeRoute === 'book' ? 'page' : undefined}
            className={`inline-flex items-center justify-center px-3.5 py-2 rounded border type-label-sm whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
              activeRoute === 'book'
                ? 'border-light-primary bg-light-secondary-container text-light-on-secondary-container'
                : 'border-light-primary bg-light-surface-container-lowest text-light-primary hover:bg-light-secondary-container'
            }`}
          >
            Book Appointments
          </a>
          <a
            href={ROUTE_PATHS.consult}
            onClick={(e) => handleClick(e, 'consult')}
            aria-current={activeRoute === 'consult' ? 'page' : undefined}
            className={`inline-flex items-center justify-center px-4 py-2 rounded type-label-sm whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
              activeRoute === 'consult'
                ? 'bg-light-primary-container text-light-on-primary-container'
                : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
            }`}
          >
            Consult
          </a>
        </div>

        <div className="lg:hidden flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={isDark}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className={`inline-flex items-center justify-center w-11 h-11 rounded border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary shrink-0 ${
              isDark
                ? 'border-light-primary bg-light-secondary-container text-light-primary'
                : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary'
            }`}
          >
            <Moon
              className={`w-5 h-5 transition-transform duration-200 ${isDark ? 'fill-current -rotate-12' : 'fill-none'}`}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary shrink-0"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-4 animate-ka-enter"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={ROUTE_PATHS[item.route]}
                  onClick={(e) => handleClick(e, item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`type-label-lg py-2.5 px-2 rounded-sm transition-colors ${
                    isActive
                      ? 'text-light-primary bg-light-secondary-container/50'
                      : 'text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 mt-2 border-t border-light-outline-variant">
              <a
                href={ROUTE_PATHS.book}
                onClick={(e) => handleClick(e, 'book')}
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded border border-light-primary bg-light-surface-container-lowest text-light-primary type-label-lg hover:bg-light-secondary-container transition-colors whitespace-nowrap"
              >
                Book Appointments
              </a>
              <a
                href={ROUTE_PATHS.consult}
                onClick={(e) => handleClick(e, 'consult')}
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded bg-light-primary text-light-on-primary type-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
              >
                Consult
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
