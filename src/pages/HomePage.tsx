import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import {
  FIRM_INFO,
  HOME_BANNER_SLIDES,
  PARTNERS,
  PRACTICE_AREAS,
  PageRoute,
} from '../data/firmData';
import { FirmFoundationSection } from '../components/FirmFoundationSection';
import { PracticeIcon } from '../components/PracticeIcon';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (route: PageRoute, options?: { category?: string; partnerId?: string }) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredPractices = PRACTICE_AREAS.filter((p) => p.featuredOnHome);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = HOME_BANNER_SLIDES.length;

  useEffect(() => {
    if (isPaused || slideCount <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideCount);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slideCount);
  };

  const currentSlide = HOME_BANNER_SLIDES[activeSlide];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-6">
            <div className="inline-flex items-center gap-2 self-start text-light-primary type-label-sm">
              <ShieldCheck className="w-4 h-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
              <span>Nigerian Bar &amp; International Advisory</span>
            </div>

            <h1 className="type-display-lg text-light-on-surface text-balance">
              Principled counsel for complex commercial mandates
            </h1>

            <p className="type-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Kolade Akinyele &amp; Associates advises corporate boards, financial institutions, and private clients on transactions, regulatory compliance, and high-stakes dispute resolution.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('consult')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded bg-light-primary text-light-on-primary type-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Request Consultation</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded border border-light-primary bg-light-surface-container-lowest text-light-primary type-label-lg hover:bg-light-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors whitespace-nowrap"
              >
                <span>Book Appointment</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-light-outline-variant">
              {FIRM_INFO.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="font-headline text-2xl sm:text-3xl font-semibold text-light-primary tabular-nums leading-none">
                    {stat.value}
                  </span>
                  <span className="type-body-sm text-light-on-surface-variant hidden sm:inline">
                    {stat.label}
                  </span>
                  <span className="type-body-sm text-light-on-surface-variant sm:hidden">
                    {stat.shortLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div
              className="relative w-full rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low min-h-[290px] lg:min-h-[430px] group"
              role="region"
              aria-roledescription="carousel"
              aria-label="Firm highlights"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
            >
              {HOME_BANNER_SLIDES.map((slide, index) => {
                const isActive = index === activeSlide;
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <SafeImage
                      src={slide.image}
                      alt={slide.alt}
                      fallbackLabel={slide.label}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                );
              })}

              {/* Scrim + Caption & Controls */}
              <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/80 via-black/35 to-transparent pt-16 pb-4 px-4 sm:px-5 flex flex-col gap-3">
                <div className="flex items-end justify-between gap-4">
                  <div className="min-w-0 flex flex-col gap-1">
                    <span className="type-mono-sm text-white/90 uppercase tracking-wider">
                      {String(activeSlide + 1).padStart(2, '0')} / {String(slideCount).padStart(2, '0')} · {currentSlide.label}
                    </span>
                    <p className="type-body-sm text-white leading-snug max-w-md">
                      {currentSlide.caption}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous banner slide"
                      className="inline-flex items-center justify-center w-9 h-9 rounded border border-white/40 bg-black/35 text-white hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next banner slide"
                      className="inline-flex items-center justify-center w-9 h-9 rounded border border-white/40 bg-black/35 text-white hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Slide indicator bars */}
                <div className="flex items-center gap-2" role="tablist" aria-label="Select banner slide">
                  {HOME_BANNER_SLIDES.map((slide, index) => {
                    const isActive = index === activeSlide;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show slide ${index + 1}: ${slide.label}`}
                        onClick={() => setActiveSlide(index)}
                        className={`h-1 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                          isActive ? 'flex-[2] bg-white' : 'flex-1 bg-white/45 hover:bg-white/75'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Practice Areas Preview */}
      <section className="max-w-7xl mx-auto w-full px-4 lg:px-6 py-12 lg:py-16 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="type-headline-lg text-light-on-surface">Core Practice Areas</h2>
            <p className="type-body-md text-light-on-surface-variant max-w-prose">
              Focused legal expertise tailored to Nigeria&apos;s commercial, regulatory, and cross-border landscape.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('practice-areas')}
            className="inline-flex items-center gap-2 type-label-lg text-light-primary hover:underline underline-offset-4 self-start md:self-auto whitespace-nowrap"
          >
            <span>Explore Practice Areas</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
          {featuredPractices.map((practice) => (
            <button
              key={practice.id}
              type="button"
              onClick={() => onNavigate('practice-areas', { category: practice.sectorGroup })}
              className="group text-left h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-5 hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors"
            >
              <div className="flex flex-col gap-3">
                <span className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <PracticeIcon name={practice.icon} />
                </span>
                <h3 className="type-title-md text-light-on-surface">{practice.shortTitle}</h3>
                <p className="type-body-md text-light-on-surface-variant">
                  {practice.shortDescription}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 type-label-sm text-light-primary group-hover:underline underline-offset-4">
                <span>View practice</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Mission, Vision, Objectives & Core Values */}
      <FirmFoundationSection surface="low" />

      {/* Leadership Spotlight */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12 lg:py-16 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="type-headline-lg text-light-on-surface">Leadership &amp; Counsel</h2>
              <p className="type-body-md text-light-on-surface-variant max-w-prose">
                Seasoned advocates and transaction specialists dedicated to decisive, commercial outcomes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 type-label-lg text-light-primary hover:underline underline-offset-4 self-start md:self-auto whitespace-nowrap"
            >
              <span>Meet the Firm</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PARTNERS.map((partner) => (
              <article
                key={partner.id}
                onClick={() => onNavigate('about', { partnerId: partner.id })}
                className="group cursor-pointer h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col hover:border-light-primary transition-colors"
              >
                <div className="aspect-[4/3] sm:aspect-[3/4] max-h-80 w-full overflow-hidden bg-light-surface-container">
                  <SafeImage
                    src={partner.image}
                    alt={partner.imageAlt}
                    fallbackLabel={partner.name}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2 flex-1">
                  <h3 className="type-headline-md text-light-on-surface group-hover:text-light-primary transition-colors">
                    {partner.name}
                  </h3>
                  <p className="type-label-sm text-light-primary">{partner.role}</p>
                  <p className="type-body-md text-light-on-surface-variant">
                    {partner.homeSummary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Callout */}
      <section className="max-w-7xl mx-auto w-full px-4 lg:px-6 py-12 lg:py-16">
        <div className="bg-light-primary text-light-on-primary rounded-md p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <h2 className="type-headline-lg text-light-on-primary text-balance">
              Need timely legal counsel for an upcoming transaction or dispute?
            </h2>
            <p className="type-body-lg text-light-on-primary/90 max-w-prose">
              Schedule an in-person or virtual appointment with a partner, or submit a confidential consultation brief directly to our intake desk.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded bg-light-surface-container-lowest text-light-primary type-label-lg hover:bg-light-secondary-container transition-colors whitespace-nowrap"
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Book Appointment</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('consult')}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded border border-light-on-primary/70 text-light-on-primary type-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              <span>Start Consultation</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
