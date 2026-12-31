import { FormEvent, useState } from 'react';
import { Check, Clock, Copy, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { FIRM_INFO } from '../data/firmData';

export function ContactUsPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, subject, message }),
      });
      const data = (await res.json()) as {
        inquiry?: { reference: string };
        error?: string;
      };

      if (!res.ok || !data.inquiry) {
        setError(data.error || 'Unable to submit your inquiry. Please verify your details.');
        return;
      }

      setConfirmationRef(data.inquiry.reference);
      setFullName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setError('Network error while sending your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyPhones() {
    try {
      await navigator.clipboard.writeText(FIRM_INFO.phones);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  }

  return (
    <div className="flex flex-col">
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10 lg:py-12 flex flex-col gap-4">
          <span className="type-label-sm text-light-primary">Chambers &amp; Inquiries</span>
          <h1 className="type-display-md text-light-on-surface text-balance">
            Contact our Lagos chambers
          </h1>
          <p className="type-body-lg text-light-on-surface-variant max-w-prose">
            Reach our client reception desk for general inquiries, press requests, or office directions.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto w-full px-4 lg:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-5">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-3">
            <div className="flex items-center gap-2.5 text-light-primary">
              <MapPin className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h2 className="type-headline-md text-light-on-surface">Lagos Head Chambers</h2>
            </div>
            <p className="type-body-md text-light-on-surface-variant leading-relaxed">
              {FIRM_INFO.lagosAddress}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-light-outline-variant/60">
              <div className="flex items-center gap-2 type-mono-sm text-light-on-surface tabular-nums">
                <Phone className="w-3.5 h-3.5 text-light-primary shrink-0" aria-hidden="true" />
                <span>{FIRM_INFO.phones}</span>
              </div>
              <button
                type="button"
                onClick={() => void handleCopyPhones()}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary hover:border-light-primary type-label-sm transition-colors"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-2.5">
            <div className="flex items-center gap-2.5 text-light-primary">
              <MapPin className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h2 className="type-headline-md text-light-on-surface">Abuja Chambers</h2>
            </div>
            <p className="type-body-md text-light-on-surface-variant leading-relaxed">
              {FIRM_INFO.abujaAddress}
            </p>
            <p className="type-body-sm text-light-on-surface-variant">
              Direct regulatory desk for CBN, SEC, NERC, and federal appellate matters.
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-2.5">
            <div className="flex items-center gap-2.5 text-light-primary">
              <Clock className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h2 className="type-headline-md text-light-on-surface">Opening Hours</h2>
            </div>
            <p className="type-body-md text-light-on-surface-variant">{FIRM_INFO.hours}</p>
            <p className="type-body-sm text-light-on-surface-variant">
              In-person and virtual consultations available by appointment.
            </p>
          </article>
        </div>

        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 lg:p-8 flex flex-col gap-5"
        >
          <h2 className="type-headline-md text-light-on-surface">Send an inquiry</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="type-label-lg text-light-on-surface">Full name</span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Adewale Ogunleye"
                className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline bg-light-surface-container-lowest text-light-on-surface type-body-md placeholder:text-light-on-surface-variant/75 focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="type-label-lg text-light-on-surface">Email address</span>
              <div className="relative flex items-center">
                <Mail
                  className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  required
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-sm border border-light-outline bg-light-surface-container-lowest text-light-on-surface type-body-md placeholder:text-light-on-surface-variant/75 focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                />
              </div>
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="type-label-lg text-light-on-surface">Subject</span>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., Corporate secretarial inquiry"
              className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline bg-light-surface-container-lowest text-light-on-surface type-body-md placeholder:text-light-on-surface-variant/75 focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="type-label-lg text-light-on-surface">Message</span>
            <textarea
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share a brief summary of how our team can assist you"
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
              className="p-3.5 rounded-sm bg-light-secondary-container text-light-on-secondary-container type-body-sm"
            >
              Thank you. Our reception desk has received your message (Ref:{' '}
              <span className="font-mono font-bold tabular-nums">{confirmationRef}</span>) and
              will respond within one business day.
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded bg-light-primary text-light-on-primary type-label-lg hover:bg-light-primary-container transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              <span>{submitting ? 'Sending…' : 'Send Inquiry'}</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
