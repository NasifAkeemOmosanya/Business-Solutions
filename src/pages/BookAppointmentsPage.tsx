import { FormEvent, useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Loader2, Mail } from 'lucide-react';
import {
  APPOINTMENT_LOCATIONS,
  APPOINTMENT_SLOTS,
  FIRM_IMAGES,
  PRACTICE_AREAS,
} from '../data/firmData';
import { SafeImage } from '../components/SafeImage';

interface AppointmentSummary {
  id: string;
  reference: string;
  practiceArea: string;
  location: string;
  date: string;
  slot: string;
  fullName: string;
}

interface BookAppointmentsPageProps {
  initialCategory?: string;
}

function getNextWeekdayISO(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (d.getDay() === 0 || d.getDay() === 6) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().slice(0, 10);
}

export function BookAppointmentsPage({ initialCategory }: BookAppointmentsPageProps) {
  const practiceOptions = PRACTICE_AREAS.map((p) => p.title);
  const resolvedInitial =
    initialCategory && practiceOptions.some((o) => o === initialCategory)
      ? initialCategory
      : practiceOptions[0];

  const [practiceArea, setPracticeArea] = useState(resolvedInitial);
  const [location, setLocation] = useState(APPOINTMENT_LOCATIONS[0]);
  const [date, setDate] = useState(getNextWeekdayISO());
  const [slot, setSlot] = useState(APPOINTMENT_SLOTS[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<AppointmentSummary | null>(null);
  const [recentAppointments, setRecentAppointments] = useState<AppointmentSummary[]>([]);

  useEffect(() => {
    if (initialCategory && practiceOptions.includes(initialCategory as typeof practiceOptions[number])) {
      setPracticeArea(initialCategory);
    }
  }, [initialCategory]);

  useEffect(() => {
    fetch('/api/appointments')
      .then((res) => (res.ok ? res.json() : { appointments: [] }))
      .then((data: { appointments?: AppointmentSummary[] }) => {
        if (Array.isArray(data.appointments)) {
          setRecentAppointments(data.appointments);
        }
      })
      .catch(() => {
        // Leave list empty if request fails silently
      });
  }, []);

  const reservedSlotsForSelection = new Set(
    recentAppointments
      .filter((a) => a.date === date && a.location === location)
      .map((a) => a.slot)
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          practiceArea,
          location,
          date,
          slot,
          fullName,
          email,
          notes,
        }),
      });
      const data = (await res.json()) as {
        appointment?: AppointmentSummary;
        error?: string;
      };

      if (!res.ok || !data.appointment) {
        setError(data.error || 'Could not confirm your appointment. Please check your selection.');
        return;
      }

      setConfirmation(data.appointment);
      setRecentAppointments((prev) => [data.appointment as AppointmentSummary, ...prev]);
      setFullName('');
      setEmail('');
      setNotes('');
    } catch {
      setError('Network error while booking your appointment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col">
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10 lg:py-12 flex flex-col gap-4">
          <span className="type-label-sm text-light-primary">
            Partner &amp; Chambers Scheduling
          </span>
          <h1 className="type-display-md text-light-on-surface text-balance">
            Book an appointment with counsel
          </h1>
          <p className="type-body-lg text-light-on-surface-variant max-w-prose">
            Select your preferred practice group, meeting format, and time slot for a scheduled legal briefing.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto w-full px-4 lg:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <form
            onSubmit={(e) => void handleSubmit(e)}
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 lg:p-8 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-3">
              <h2 className="type-headline-md text-light-on-surface">
                1. Meeting Format &amp; Counsel
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="type-label-lg text-light-on-surface">Practice Area</span>
                  <select
                    value={practiceArea}
                    onChange={(e) => setPracticeArea(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline bg-light-surface-container-lowest text-light-on-surface type-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                  >
                    {practiceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="type-label-lg text-light-on-surface">Location / Format</span>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline bg-light-surface-container-lowest text-light-on-surface type-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                  >
                    {APPOINTMENT_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="type-headline-md text-light-on-surface">
                2. Date &amp; Time Slot (WAT)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                <label className="flex flex-col gap-1.5">
                  <span className="type-label-lg text-light-on-surface">Preferred Date</span>
                  <input
                    type="date"
                    required
                    min={getNextWeekdayISO()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline bg-light-surface-container-lowest text-light-on-surface type-mono-sm focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                  />
                  <span className="type-body-sm text-light-on-surface-variant">
                    Monday – Friday chambers hours
                  </span>
                </label>

                <div className="flex flex-col gap-1.5">
                  <span className="type-label-lg text-light-on-surface">Available Slot</span>
                  <div className="grid grid-cols-2 gap-2" role="group" aria-label="Time slots">
                    {APPOINTMENT_SLOTS.map((s) => {
                      const reserved = reservedSlotsForSelection.has(s);
                      const active = slot === s && !reserved;
                      return (
                        <button
                          key={s}
                          type="button"
                          disabled={reserved}
                          onClick={() => setSlot(s)}
                          className={`px-2.5 py-2.5 rounded-sm border type-mono-sm text-center transition-colors whitespace-nowrap ${
                            reserved
                              ? 'border-light-outline-variant bg-light-surface-container text-light-on-surface-variant/60 line-through cursor-not-allowed'
                              : active
                                ? 'border-light-primary bg-light-primary text-light-on-primary'
                                : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                          }`}
                        >
                          {s.replace(' WAT', '')}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="type-headline-md text-light-on-surface">3. Client Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="type-label-lg text-light-on-surface">Full name</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Chinedu Okafor"
                    className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline bg-light-surface-container-lowest text-light-on-surface type-body-md placeholder:text-light-on-surface-variant/75 focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                  />
                </label>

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
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="type-label-lg text-light-on-surface">
                  Brief agenda <span className="font-normal text-light-on-surface-variant">(optional)</span>
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share any context to help the partner prepare for your briefing"
                  className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline bg-light-surface-container-lowest text-light-on-surface type-body-md placeholder:text-light-on-surface-variant/75 focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                />
              </label>
            </div>

            {error && (
              <div
                role="alert"
                className="p-3.5 rounded-sm bg-light-error-container text-light-on-error-container type-body-sm"
              >
                {error}
              </div>
            )}

            {confirmation && (
              <div
                role="status"
                className="p-4 rounded-sm bg-light-secondary-container text-light-on-secondary-container flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="type-body-sm flex flex-col gap-1">
                  <span className="font-bold">
                    Appointment confirmed — Ref:{' '}
                    <span className="font-mono tabular-nums">{confirmation.reference}</span>
                  </span>
                  <span>
                    {confirmation.practiceArea} · {confirmation.date} · {confirmation.slot} ·{' '}
                    {confirmation.location}
                  </span>
                  <span>
                    A calendar invitation and conflict-check confirmation have been queued for your email.
                  </span>
                </div>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting || reservedSlotsForSelection.has(slot)}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded bg-light-primary text-light-on-primary type-label-lg hover:bg-light-primary-container transition-colors disabled:opacity-60 whitespace-nowrap"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{submitting ? 'Confirming…' : 'Confirm Appointment'}</span>
              </button>
            </div>
          </form>

          {recentAppointments.length > 0 && (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-3">
              <h3 className="type-title-md text-light-on-surface">
                Recently scheduled chamber briefings
              </h3>
              <div className="divide-y divide-light-outline-variant/60">
                {recentAppointments.slice(0, 5).map((appt) => (
                  <div
                    key={appt.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 type-body-sm"
                  >
                    <div className="flex flex-col">
                      <span className="font-bold text-light-on-surface">
                        {appt.practiceArea}
                      </span>
                      <span className="text-light-on-surface-variant">{appt.location}</span>
                    </div>
                    <div className="type-mono-sm text-light-primary tabular-nums whitespace-nowrap">
                      {appt.date} · {appt.slot} · {appt.reference}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
          <div className="aspect-[4/3] sm:aspect-[4/3] w-full rounded-sm overflow-hidden bg-light-surface-container">
            <SafeImage
              src={FIRM_IMAGES.partnerFemale}
              alt="Folake Adeyemi, Partner"
              fallbackLabel="Folake Adeyemi, Partner"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <h3 className="type-headline-md text-light-on-surface">What to expect</h3>
          <p className="type-body-md text-light-on-surface-variant">
            All scheduled appointments include a mandatory conflict-of-interest check prior to partner briefing.
          </p>
          <div className="flex flex-col gap-2 pt-3 border-t border-light-outline-variant">
            <span className="type-label-sm text-light-primary">Duration: 60 minutes</span>
            <span className="type-label-sm text-light-on-surface-variant">
              Confidentiality: Protected by Legal Privilege
            </span>
          </div>
        </aside>
      </section>
    </div>
  );
}
