import { ArrowRight } from 'lucide-react';
import { FIRM_IMAGES, PageRoute, SERVICES } from '../data/firmData';
import { PracticeIcon } from '../components/PracticeIcon';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, options?: { category?: string }) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="flex flex-col">
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center gap-4">
            <span className="type-label-sm text-light-primary">Legal &amp; Advisory Services</span>
            <h1 className="type-display-md text-light-on-surface text-balance">
              Structured legal services built for business certainty
            </h1>
            <p className="type-body-lg text-light-on-surface-variant max-w-prose">
              From ongoing retainer counsel to specialized transaction execution, our services are structured to protect enterprise value and accelerate decisions.
            </p>
          </div>
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low min-h-[220px] lg:min-h-[260px]">
              <SafeImage
                src={FIRM_IMAGES.servicesBanner}
                alt="Black African senior legal partner reviewing documents with corporate executives"
                fallbackLabel="Client Advisory"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto w-full px-4 lg:px-6 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {SERVICES.map((service) => (
          <article
            key={service.id}
            className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-6 hover:border-light-primary/70 transition-colors"
          >
            <div className="flex flex-col gap-3.5">
              <header className="flex items-start gap-3">
                <span className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <PracticeIcon name={service.icon} />
                </span>
                <div className="min-w-0">
                  <h2 className="type-title-md text-light-on-surface leading-snug">
                    {service.title}
                  </h2>
                  <p className="type-body-sm text-light-on-surface-variant mt-0.5">
                    {service.subtitle}
                  </p>
                </div>
              </header>
              <p className="type-body-md text-light-on-surface-variant">
                {service.description}
              </p>
            </div>

            <footer className="pt-4 border-t border-light-outline-variant/60">
              <button
                type="button"
                onClick={() =>
                  onNavigate(service.targetRoute, { category: service.presetCategory })
                }
                className="inline-flex items-center gap-2 type-label-lg text-light-primary hover:underline underline-offset-4 whitespace-nowrap"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </footer>
          </article>
        ))}
      </section>
    </div>
  );
}
