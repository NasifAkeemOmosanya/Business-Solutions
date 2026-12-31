import { FIRM_INFO, PageRoute, ROUTE_PATHS } from '../data/firmData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

const FOOTER_LINKS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'services', label: 'Our Services' },
  { route: 'practice-areas', label: 'Practice Areas' },
  { route: 'sectors', label: 'Sectors' },
  { route: 'about', label: 'About Us' },
  { route: 'contact', label: 'Contact Us' },
  { route: 'book', label: 'Book Appointments' },
  { route: 'consult', label: 'Consult' },
];

export function Footer({ onNavigate }: FooterProps) {
  function handleClick(e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) {
    e.preventDefault();
    onNavigate(route);
  }

  return (
    <footer className="bg-light-primary text-light-on-primary border-t border-light-primary-container">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 pt-12 pb-16 lg:pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col gap-3">
          <a
            href={ROUTE_PATHS.home}
            onClick={(e) => handleClick(e, 'home')}
            className="flex items-center gap-3 w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint rounded-sm"
          >
            <BrandMark variant="dark" size="sm" />
            <span className="font-headline type-title-md text-light-on-primary leading-tight">
              {FIRM_INFO.name}
            </span>
          </a>
          <p className="type-body-sm text-light-on-primary/85 max-w-xs leading-relaxed">
            {FIRM_INFO.summary}
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="type-label-lg text-light-on-primary">Navigation</h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2">
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.route}
                href={ROUTE_PATHS[item.route]}
                onClick={(e) => handleClick(e, item.route)}
                className="type-body-sm text-light-on-primary/85 hover:text-light-on-primary hover:underline underline-offset-4 transition-colors w-fit"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="type-label-lg text-light-on-primary">Lagos Chambers</h3>
          <p className="type-body-sm text-light-on-primary/85 leading-relaxed">
            {FIRM_INFO.lagosAddress}
          </p>
          <p className="type-mono-sm text-light-on-primary/90 tabular-nums">
            {FIRM_INFO.phones}
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="type-label-lg text-light-on-primary">Opening Hours</h3>
          <p className="type-body-sm text-light-on-primary/85">{FIRM_INFO.hours}</p>
          <p className="type-body-sm text-light-on-primary/75">
            Abuja Office: Maitama, Abuja FCT
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 lg:px-6 pb-20 sm:pb-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span className="type-body-sm text-light-on-primary/75">
            © 2026 {FIRM_INFO.name}. All rights reserved.
          </span>
          <span className="type-body-sm text-light-on-primary/75">
            Attorney Advertising &amp; Confidentiality Notice
          </span>
        </div>
      </div>
    </footer>
  );
}
