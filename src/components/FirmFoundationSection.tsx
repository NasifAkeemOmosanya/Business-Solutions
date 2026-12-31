import { Compass, Eye, ShieldCheck, Target } from 'lucide-react';
import { FIRM_FOUNDATION } from '../data/firmData';

interface FirmFoundationSectionProps {
  surface?: 'white' | 'low';
}

export function FirmFoundationSection({ surface = 'low' }: FirmFoundationSectionProps) {
  const sectionBg =
    surface === 'low'
      ? 'bg-light-surface-container-low border-y border-light-outline-variant'
      : 'bg-light-surface-container-lowest border-y border-light-outline-variant';

  const cardBg =
    surface === 'low'
      ? 'bg-light-surface-container-lowest'
      : 'bg-light-surface-container-low';

  return (
    <section className={sectionBg}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12 lg:py-16 flex flex-col gap-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="type-label-sm text-light-primary">Our Foundation</span>
          <h2 className="type-headline-lg text-light-on-surface text-balance">
            Mission, vision, objectives &amp; core values
          </h2>
          <p className="type-body-md text-light-on-surface-variant">
            The guiding principles that shape our counsel, courtroom standards, and long-term stewardship of client mandates.
          </p>
        </div>

        {/* Mission & Vision Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <article
            className={`${cardBg} border border-light-outline-variant rounded-md p-6 lg:p-8 flex flex-col gap-4`}
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                <Target className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="type-headline-md text-light-on-surface">Our Mission</h3>
            </div>
            <p className="type-body-lg text-light-on-surface-variant leading-relaxed text-pretty">
              {FIRM_FOUNDATION.mission}
            </p>
          </article>

          <article
            className={`${cardBg} border border-light-outline-variant rounded-md p-6 lg:p-8 flex flex-col gap-4`}
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                <Eye className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="type-headline-md text-light-on-surface">Our Vision</h3>
            </div>
            <p className="type-body-lg text-light-on-surface-variant leading-relaxed text-pretty">
              {FIRM_FOUNDATION.vision}
            </p>
          </article>
        </div>

        {/* Objectives & Core Values */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-2">
          {/* Strategic Objectives */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-light-outline-variant">
              <Compass className="w-4 h-4 text-light-primary shrink-0" strokeWidth={1.9} aria-hidden="true" />
              <h3 className="type-title-md text-light-on-surface">Strategic Objectives</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
              {FIRM_FOUNDATION.objectives.map((objective) => (
                <div
                  key={objective.index}
                  className={`${cardBg} border border-light-outline-variant rounded-md p-5 flex flex-col gap-2`}
                >
                  <span className="type-mono-sm text-light-primary font-bold tabular-nums">
                    {objective.index}.
                  </span>
                  <h4 className="type-title-md text-light-on-surface leading-snug">
                    {objective.title}
                  </h4>
                  <p className="type-body-sm text-light-on-surface-variant leading-relaxed">
                    {objective.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Values */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-light-outline-variant">
              <ShieldCheck className="w-4 h-4 text-light-primary shrink-0" strokeWidth={1.9} aria-hidden="true" />
              <h3 className="type-title-md text-light-on-surface">Core Values</h3>
            </div>
            <div
              className={`${cardBg} border border-light-outline-variant rounded-md divide-y divide-light-outline-variant`}
            >
              {FIRM_FOUNDATION.coreValues.map((value) => (
                <div key={value.title} className="p-5 flex flex-col gap-1.5">
                  <h4 className="type-title-md text-light-on-surface leading-snug">
                    {value.title}
                  </h4>
                  <p className="type-body-sm text-light-on-surface-variant leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
