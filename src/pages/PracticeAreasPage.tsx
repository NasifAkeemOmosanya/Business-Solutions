import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { FIRM_IMAGES, PRACTICE_AREAS, PageRoute } from '../data/firmData';
import { PracticeIcon } from '../components/PracticeIcon';
import { SafeImage } from '../components/SafeImage';

interface PracticeAreasPageProps {
  initialFilter?: string;
  onNavigate: (route: PageRoute, options?: { category?: string }) => void;
}

const FILTER_GROUPS = [
  'All',
  'Corporate',
  'Disputes',
  'Financial Services',
  'Energy & Power',
  'Real Estate',
  'Telecoms & Tech',
];

export function PracticeAreasPage({ initialFilter, onNavigate }: PracticeAreasPageProps) {
  const [selectedGroup, setSelectedGroup] = useState(
    initialFilter && FILTER_GROUPS.includes(initialFilter) ? initialFilter : 'All'
  );
  const [query, setQuery] = useState('');

  const filteredPractices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRACTICE_AREAS.filter((item) => {
      const matchesGroup = selectedGroup === 'All' || item.sectorGroup === selectedGroup;
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.lead.toLowerCase().includes(q) ||
        item.mandateScopes.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [selectedGroup, query]);

  return (
    <div className="flex flex-col">
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center gap-4">
            <span className="type-label-sm text-light-primary">Specialized Legal Disciplines</span>
            <h1 className="type-display-md text-light-on-surface text-balance">
              Eight specialized practices built on deep sector fluency
            </h1>
            <p className="type-body-lg text-light-on-surface-variant max-w-prose">
              Each practice group is led by a senior partner combining courtroom rigor with commercial transaction experience.
            </p>
          </div>
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low min-h-[220px] lg:min-h-[260px]">
              <SafeImage
                src={FIRM_IMAGES.practiceAreasBanner}
                alt="Black African senior advocate and associate walking through sunlit modern atrium"
                fallbackLabel="Specialized Practices"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto w-full px-4 lg:px-6 py-10 lg:py-14 flex flex-col gap-8">
        {/* Interactive filter bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-light-outline-variant">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter practice areas">
            {FILTER_GROUPS.map((group) => {
              const active = selectedGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSelectedGroup(group)}
                  className={`px-3 py-1.5 rounded-sm type-label-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-secondary-container hover:text-light-on-secondary-container'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="practice-search" className="sr-only">
              Search practice areas
            </label>
            <input
              id="practice-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search practice or partner..."
              className="w-full pl-9 pr-3.5 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface type-body-sm placeholder:text-light-on-surface-variant/80 focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            />
          </div>
        </div>

        {filteredPractices.length === 0 ? (
          <div className="py-16 text-center flex flex-col items-center gap-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-6">
            <p className="type-title-md text-light-on-surface">No matching practice areas</p>
            <p className="type-body-sm text-light-on-surface-variant max-w-md">
              Try clearing your search term or selecting All disciplines to view our full range of legal counsel.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedGroup('All');
                setQuery('');
              }}
              className="mt-1 px-4 py-2 rounded border border-light-primary text-light-primary type-label-sm hover:bg-light-secondary-container transition-colors"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {filteredPractices.map((practice) => (
              <article
                key={practice.id}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-5 hover:border-light-primary/70 transition-colors"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="type-headline-md text-light-on-surface leading-snug">
                      {practice.title}
                    </h2>
                    <span className="text-light-primary shrink-0 mt-1">
                      <PracticeIcon name={practice.icon} className="w-5 h-5" />
                    </span>
                  </div>
                  <p className="type-body-md text-light-on-surface-variant">
                    {practice.description}
                  </p>
                  <p className="type-body-sm text-light-secondary pt-1">
                    {practice.mandateScopes.join(' · ')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-light-outline-variant">
                  <span className="type-label-sm text-light-on-surface-variant">
                    Lead: {practice.lead}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('consult', { category: practice.consultCategory })
                    }
                    className="inline-flex items-center gap-1.5 type-label-sm text-light-primary hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    <span>Consult Practice Lead</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
