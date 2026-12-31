import { useMemo, useState } from 'react';
import {
  PageRoute,
  REPRESENTATIVE_MANDATES,
  SECTOR_CARDS,
  SectorName,
} from '../data/firmData';
import { PracticeIcon } from '../components/PracticeIcon';

interface SectorsPageProps {
  onNavigate: (route: PageRoute, options?: { category?: string }) => void;
}

export function SectorsPage({ onNavigate }: SectorsPageProps) {
  const [activeSector, setActiveSector] = useState<'All' | SectorName>('All');

  const filteredMandates = useMemo(() => {
    if (activeSector === 'All') return REPRESENTATIVE_MANDATES;
    return REPRESENTATIVE_MANDATES.filter((m) => m.sector === activeSector);
  }, [activeSector]);

  return (
    <div className="flex flex-col">
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10 lg:py-12 flex flex-col gap-4">
          <span className="type-label-sm text-light-primary">
            Representative Mandates &amp; Industries
          </span>
          <h1 className="type-display-md text-light-on-surface text-balance max-w-3xl">
            Sectors &amp; representative transaction portfolio
          </h1>
          <p className="type-body-lg text-light-on-surface-variant max-w-prose">
            Selected mandates across financial services, energy, infrastructure, and technology where our counsel shaped commercial outcomes.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto w-full px-4 lg:px-6 py-10 lg:py-14 flex flex-col gap-10">
        {/* Sector Selector Cards */}
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {SECTOR_CARDS.map((sector) => {
              const isSelected = activeSector === sector.name;
              return (
                <button
                  key={sector.name}
                  type="button"
                  onClick={() =>
                    setActiveSector((prev) => (prev === sector.name ? 'All' : sector.name))
                  }
                  aria-pressed={isSelected}
                  className={`text-left border rounded-md p-4 flex items-center gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    isSelected
                      ? 'bg-light-primary border-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  <span className={isSelected ? 'text-light-on-primary shrink-0' : 'text-light-primary shrink-0'}>
                    <PracticeIcon name={sector.icon} className="w-5 h-5" />
                  </span>
                  <span className="type-title-md leading-tight">{sector.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant pb-3">
            <div className="flex items-center gap-2 type-body-sm text-light-on-surface-variant tabular-nums">
              <span>
                Showing {filteredMandates.length} representative{' '}
                {filteredMandates.length === 1 ? 'mandate' : 'mandates'}
              </span>
              {activeSector !== 'All' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-light-primary font-bold">{activeSector}</span>
                </>
              )}
            </div>
            {activeSector !== 'All' && (
              <button
                type="button"
                onClick={() => setActiveSector('All')}
                className="type-label-sm text-light-primary hover:underline whitespace-nowrap"
              >
                Show all sectors
              </button>
            )}
          </div>
        </div>

        {/* Representative Matters */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {filteredMandates.map((mandate) => (
            <article
              key={mandate.id}
              className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="type-label-sm text-light-primary">
                    {mandate.sector}
                  </span>
                  <span className="type-mono-sm text-light-on-surface-variant tabular-nums">
                    {mandate.year} · {mandate.metric}
                  </span>
                </div>
                <h2 className="type-headline-md text-light-on-surface leading-snug">
                  {mandate.title}
                </h2>
                <p className="type-body-md text-light-on-surface-variant">
                  {mandate.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-light-outline-variant">
                <span className="type-body-sm text-light-on-surface-variant">
                  Practice: <span className="font-bold text-light-primary">{mandate.practice}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('consult', { category: mandate.practice })}
                  className="type-label-sm text-light-primary hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Discuss similar matter →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
