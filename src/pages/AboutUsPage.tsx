import { useEffect, useState } from 'react';
import { Calendar, X } from 'lucide-react';
import {
  FIRM_IMAGES,
  FIRM_MILESTONES,
  PARTNERS,
  PageRoute,
  PartnerProfile,
} from '../data/firmData';
import { FirmFoundationSection } from '../components/FirmFoundationSection';
import { SafeImage } from '../components/SafeImage';

interface AboutUsPageProps {
  initialPartnerId?: string;
  onNavigate: (route: PageRoute, options?: { category?: string }) => void;
}

export function AboutUsPage({ initialPartnerId, onNavigate }: AboutUsPageProps) {
  const [selectedPartner, setSelectedPartner] = useState<PartnerProfile | null>(() => {
    if (!initialPartnerId) return null;
    return PARTNERS.find((p) => p.id === initialPartnerId) ?? null;
  });

  useEffect(() => {
    if (initialPartnerId) {
      const found = PARTNERS.find((p) => p.id === initialPartnerId);
      if (found) setSelectedPartner(found);
    }
  }, [initialPartnerId]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSelectedPartner(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="flex flex-col">
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-4">
            <span className="type-label-sm text-light-primary">
              Established 2004 · Lagos Chambers
            </span>
            <h1 className="type-display-md text-light-on-surface text-balance">
              A legacy of rigor, integrity, and commercial clarity
            </h1>
            <p className="type-body-lg text-light-on-surface-variant max-w-prose">
              Founded by Kolade Akinyele, SAN, our firm brings together seasoned advocates and transaction lawyers committed to clear, practical legal solutions.
            </p>
          </div>
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low min-h-[240px] lg:min-h-[300px]">
              <SafeImage
                src={FIRM_IMAGES.aboutBanner}
                alt="Lagos financial district skyline where Kolade Akinyele & Associates advises clients"
                fallbackLabel="Lagos Chambers"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="max-w-7xl mx-auto w-full px-4 lg:px-6 py-12 lg:py-16 flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="type-headline-lg text-light-on-surface">Partners &amp; Senior Counsel</h2>
          <p className="type-body-md text-light-on-surface-variant max-w-prose">
            Select a partner profile to review qualifications, bar admissions, and representative engagements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PARTNERS.map((partner) => (
            <article
              key={partner.id}
              className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col hover:border-light-primary transition-colors"
            >
              <div className="aspect-[4/3] sm:aspect-[3/4] max-h-80 w-full overflow-hidden bg-light-surface-container">
                <SafeImage
                  src={partner.image}
                  alt={partner.imageAlt}
                  fallbackLabel={partner.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 flex flex-col justify-between gap-4 flex-1">
                <div className="flex flex-col gap-2">
                  <h3 className="type-headline-md text-light-on-surface">{partner.name}</h3>
                  <p className="type-label-sm text-light-primary">{partner.role}</p>
                  <p className="type-body-md text-light-on-surface-variant">
                    {partner.aboutSummary}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => setSelectedPartner(partner)}
                    className="type-label-sm text-light-primary hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    View full profile
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('book', { category: partner.focusAreas[0] })
                    }
                    className="type-label-sm text-light-on-surface-variant hover:text-light-primary whitespace-nowrap"
                  >
                    Book briefing →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Mission, Vision, Objectives & Core Values */}
      <FirmFoundationSection surface="low" />

      {/* Firm History Timeline */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12 lg:py-16 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="type-headline-lg text-light-on-surface">Chambers Milestones</h2>
            <p className="type-body-md text-light-on-surface-variant max-w-prose">
              Over two decades of principled advocacy across Nigeria&apos;s commercial and regulatory landscape.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {FIRM_MILESTONES.map((milestone) => (
              <div
                key={milestone.year}
                className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex flex-col gap-2"
              >
                <span className="type-mono-sm text-light-primary font-bold tabular-nums">
                  {milestone.year}
                </span>
                <h3 className="type-title-md text-light-on-surface">{milestone.title}</h3>
                <p className="type-body-sm text-light-on-surface-variant leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Profile Modal */}
      {selectedPartner && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="partner-modal-title"
          onClick={() => setSelectedPartner(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-md shadow-xl animate-ka-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-6 border-b border-light-outline-variant">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-sm overflow-hidden border border-light-outline-variant shrink-0 bg-light-surface-container">
                  <SafeImage
                    src={selectedPartner.image}
                    alt={selectedPartner.imageAlt}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3 id="partner-modal-title" className="type-headline-md text-light-on-surface">
                    {selectedPartner.name}
                  </h3>
                  <p className="type-label-sm text-light-primary">{selectedPartner.role}</p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close partner profile"
                onClick={() => setSelectedPartner(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-5">
              <div>
                <h4 className="type-label-lg text-light-on-surface mb-1">Education</h4>
                <p className="type-body-md text-light-on-surface-variant">
                  {selectedPartner.education}
                </p>
              </div>

              <div>
                <h4 className="type-label-lg text-light-on-surface mb-1.5">
                  Admissions &amp; Memberships
                </h4>
                <p className="type-body-md text-light-on-surface-variant">
                  {selectedPartner.admissions.join(' · ')}
                </p>
              </div>

              <div>
                <h4 className="type-label-lg text-light-on-surface mb-2">Focus Areas</h4>
                <p className="type-body-md text-light-on-surface-variant">
                  {selectedPartner.focusAreas.join(' · ')}
                </p>
              </div>

              <div>
                <h4 className="type-label-lg text-light-on-surface mb-2">
                  Selected Mandate Highlights
                </h4>
                <ul className="space-y-2 list-disc pl-5 type-body-md text-light-on-surface-variant">
                  {selectedPartner.recentHighlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-light-outline-variant flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedPartner(null)}
                  className="px-4 py-2.5 rounded border border-light-outline-variant text-light-on-surface type-label-sm hover:bg-light-surface-container-low transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const focus = selectedPartner.focusAreas[0];
                    setSelectedPartner(null);
                    onNavigate('book', { category: focus });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary type-label-sm hover:bg-light-primary-container transition-colors"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Book Briefing</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
