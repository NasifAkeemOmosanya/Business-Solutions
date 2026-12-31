import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Mail, Phone } from 'lucide-react';
import {
  CONSULT_CATEGORIES,
  FIRM_IMAGES,
  FIRM_INFO,
  PageRoute,
} from '../data/firmData';
import { SafeImage } from '../components/SafeImage';

interface ConsultPageProps {
  initialCategory?: string;
  onNavigate: (route: PageRoute) => void;
}

const URGENCY_LEVELS: ('Standard' | 'Priority' | 'Urgent')[] = [
  'Standard',
  'Priority',
  'Urgent',
];

export function ConsultPage({ initialCategory, onNavigate }: ConsultPageProps) {
  const matchedInitial =
    initialCategory &&
    CONSULT_CATEGORIES.find((c) =>
      c.toLowerCase().includes(initialCategory.toLowerCase().split(' ')[0])
    );

  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(matchedInitial || CONSULT_CATEGORIES[0]);
  const [urgency, setUrgency] = useState<'Standard' | 'Priority' | 'Urgent'>('Standard');
  const [summary, setSummary] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialCategory) {
      const match = CONSULT_CATEGORIES.find((c) =>
        c.toLowerCase().includes(initialCategory.toLowerCase().split(' ')[0])
      );
      if (match) setCategory(match);
    }
  }, [initialCategory]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          organization,
          email,
          category,
          urgency,
          summary,
        }),
      });
      const data = (await res.json()) as {
        consultation?: { reference: string };
        error?: string;
      };

      if (!res.ok || !data.consultation) {
        setError(data.error || 'Unable to log consultation brief. Please review your entries.');
        return;
      }

      setConfirmationRef(data.consultation.reference);
      setFullName('');
      setOrganization('');
      setEmail('');
      setSummary('');
      setUrgency('Standard');
    } catch {
      setError('Network error while submitting your brief. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col">
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center gap-4">
            <span className="type-label-sm text-light-primary">Confidential Legal Intake</span>
            <h1 className="type-display-md text-light-on-surface text-balance">
              Request a legal consultation
            </h1>
            <p className="type-body-lg text-light-on-surface-variant max-w-prose">
              Submit your matter brief for partner review. We respond to urgent commercial and regulatory requests within 4 business hours.
            </p>
          </div>
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low min-h-[220px] lg:min-h-[240px]">
              <SafeImage
                src={FIRM_IMAGES.consultBanner}
                alt="Black African senior lawyer consulting privately with a business client"
                fallbackLabel="Confidential Legal Intake"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto w-full px-4 lg:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 lg:p-8 flex flex-col gap-5"
        >
          <h2 className="type-headline-md text-light-on-surface">Matter Intake Brief</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="type-label-lg text-light-on-surface">Your name</span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Bamidele Adebayo"
                className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline bg-light-surface-container-lowest text-light-on-surface type-body-md placeholder:text-light-on-surface-variant/75 focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="type-label-lg text-light-on-surface">
                Organization <span className="font-normal text-light-on-surface-variant">(optional)</span>
              </span>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="e.g., Meridian Energy Ltd"
                className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline bg-light-surface-container-lowest text-light-on-surface type-body-md placeholder:text-light-on-surface-variant/75 focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="type-label-lg text-light-on-surface">Work email</span>
              <div className="relative flex items-center">
                <Mail
                  className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-sm border border-light-outline bg-light-surface-container-lowest text-light-on-surface type-body-md placeholder:text-light-on-surface-variant/75 focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="type-label-lg text-light-on-surface">Matter Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline bg-light-surface-container-lowest text-light-on-surface type-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
              >
                {CONSULT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="type-label-lg text-light-on-surface">Response Priority</span>
            <div className="grid grid-cols-3 gap-2.5" role="group" aria-label="Response priority">
              {URGENCY_LEVELS.map((level) => {
                const active = urgency === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setUrgency(level)}
                    className={`py-2 px-3 rounded-sm border type-label-sm transition-colors whitespace-nowrap ${
                      active
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary hover:text-light-primary'
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="type-label-lg text-light-on-surface">Summary of legal matter</span>
            <textarea
              rows={5}
              required
              minLength={15}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Describe the parties, jurisdiction, timeline, and key questions for counsel"
              className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline bg-light-surface-container-lowest text-light-on-surface type-body-md placeholder:text-light-on-surface-variant/75 focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
            />
          </label>

          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-sm bg-light-error-container text-light-on-error-container type-body-sm"
            >
              {error}
            </div>
          )}

          {confirmationRef && (
            <div
              role="status"
              className="p-4 rounded-sm bg-light-secondary-container text-light-on-secondary-container flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
              <span className="type-body-sm">
                Consultation brief logged (Ref:{' '}
                <span className="font-mono font-bold tabular-nums">{confirmationRef}</span>). A
                partner from the relevant practice group will reach out shortly.
              </span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded bg-light-primary text-light-on-primary type-label-lg hover:bg-light-primary-container transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              <span>{submitting ? 'Submitting Brief…' : 'Request Consultation'}</span>
            </button>
          </div>
        </form>

        <aside className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-3">
            <h3 className="type-headline-md text-light-on-surface">Urgent Commercial Desk</h3>
            <p className="type-body-md text-light-on-surface-variant">
              For time-sensitive injunctions, regulatory raids, or closing deadlines, call our partner duty line directly.
            </p>
            <div className="flex items-center gap-2 type-mono-sm text-light-primary tabular-nums pt-1">
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{FIRM_INFO.urgentDeskPhone}</span>
            </div>
          </div>

          <div className="bg-light-secondary-container text-light-on-secondary-container rounded-md p-6 flex flex-col gap-2">
            <span className="type-label-lg">Prefer a live calendar slot?</span>
            <p className="type-body-sm">
              Book a 60-minute video or in-person session directly with a partner.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="self-start type-label-lg text-light-primary hover:underline underline-offset-4 pt-1 whitespace-nowrap"
            >
              Go to Book Appointments →
            </button>
          </div>
        </aside>
      </section>
    </div>
  );
}
