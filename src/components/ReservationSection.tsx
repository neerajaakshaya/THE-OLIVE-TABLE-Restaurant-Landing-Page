import { FormEvent, useMemo, useState } from 'react';

interface ReservationDetails {
  fullName: string;
  email: string;
  phone: string;
  guests: string;
  date: string;
  time: string;
  requests: string;
}

const INITIAL_FORM: ReservationDetails = {
  fullName: '',
  email: '',
  phone: '',
  guests: '',
  date: '',
  time: '',
  requests: '',
};

export function ReservationSection() {
  const [form, setForm] = useState<ReservationDetails>(INITIAL_FORM);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmedReservation, setConfirmedReservation] = useState<ReservationDetails | null>(null);

  const minDate = useMemo(() => new Date().toISOString().split('T')[0], []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = form.fullName.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || !phone || !form.guests || !form.date || !form.time) {
      setErrorMessage('Please complete all required reservation fields with valid details.');
      return;
    }

    setErrorMessage(null);
    setConfirmedReservation({
      ...form,
      fullName: name,
      email,
      phone,
      requests: form.requests.trim(),
    });
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrorMessage(null);
    setConfirmedReservation(null);
  };

  return (
    <section
      id="reservations"
      className="w-full bg-light-surface-container-low py-section-sm md:py-section-lg border-t border-light-outline-variant/50"
    >
      <div className="max-w-4xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-10 h-0.5 bg-accent" aria-hidden="true" />
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Reservations
            </span>
            <span className="w-10 h-0.5 bg-accent" aria-hidden="true" />
          </div>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-primary text-balance">
            Reserve Your Experience.
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Join us for an intimate dinner, family celebration, or evening tasting beneath the olive
            trees.
          </p>
        </div>

        <div className="rounded-md bg-light-surface border border-light-outline-variant/70 p-gutter-xl md:p-section-sm">
          {!confirmedReservation ? (
            <form
              id="reservation-form"
              noValidate
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="res-name" className="font-label text-label-lg text-light-primary">
                  Full Name
                </label>
                <input
                  id="res-name"
                  name="fullName"
                  type="text"
                  required
                  placeholder="Ananya Nair"
                  value={form.fullName}
                  onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="res-email" className="font-label text-label-lg text-light-primary">
                  Email Address
                </label>
                <input
                  id="res-email"
                  name="email"
                  type="email"
                  required
                  placeholder="ananya@example.in"
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="res-phone" className="font-label text-label-lg text-light-primary">
                  Phone Number
                </label>
                <input
                  id="res-phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+91 98450 12345"
                  value={form.phone}
                  onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="res-guests" className="font-label text-label-lg text-light-primary">
                  Number of Guests
                </label>
                <select
                  id="res-guests"
                  name="guests"
                  required
                  value={form.guests}
                  onChange={(e) => setForm((prev) => ({ ...prev, guests: e.target.value }))}
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                >
                  <option value="">Select party size</option>
                  <option value="1 Guest">1 Guest</option>
                  <option value="2 Guests">2 Guests</option>
                  <option value="3 Guests">3 Guests</option>
                  <option value="4 Guests">4 Guests</option>
                  <option value="5 Guests">5 Guests</option>
                  <option value="6+ Guests">6+ Guests</option>
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="res-date" className="font-label text-label-lg text-light-primary">
                  Reservation Date
                </label>
                <input
                  id="res-date"
                  name="date"
                  type="date"
                  min={minDate}
                  required
                  value={form.date}
                  onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="res-time" className="font-label text-label-lg text-light-primary">
                  Reservation Time
                </label>
                <select
                  id="res-time"
                  name="time"
                  required
                  value={form.time}
                  onChange={(e) => setForm((prev) => ({ ...prev, time: e.target.value }))}
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                >
                  <option value="">Select seating time</option>
                  <option value="12:30 PM">12:30 PM (Lunch)</option>
                  <option value="1:30 PM">1:30 PM (Lunch)</option>
                  <option value="6:30 PM">6:30 PM (Dinner)</option>
                  <option value="7:30 PM">7:30 PM (Dinner)</option>
                  <option value="8:30 PM">8:30 PM (Dinner)</option>
                  <option value="9:30 PM">9:30 PM (Dinner)</option>
                </select>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-gutter-xs">
                <label
                  htmlFor="res-requests"
                  className="font-label text-label-lg text-light-primary"
                >
                  Special Requests
                </label>
                <textarea
                  id="res-requests"
                  name="requests"
                  rows={3}
                  placeholder="Dietary preferences, anniversary celebration, or courtyard seating..."
                  value={form.requests}
                  onChange={(e) => setForm((prev) => ({ ...prev, requests: e.target.value }))}
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              {errorMessage ? (
                <div
                  role="alert"
                  className="sm:col-span-2 p-gutter-md rounded-sm bg-light-surface-container-low text-light-error border border-light-error font-body text-body-md"
                >
                  {errorMessage}
                </div>
              ) : null}

              <div className="sm:col-span-2 pt-gutter-xs">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm bg-accent text-on-accent font-label text-label-lg hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-[0.99] transition-colors transition-transform duration-state-change ease-state-change cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    event_available
                  </span>
                  <span>Confirm Reservation</span>
                </button>
              </div>
            </form>
          ) : (
            <div
              role="status"
              className="flex flex-col items-center text-center gap-gutter-md py-gutter-lg"
            >
              <div className="w-12 h-12 rounded-full bg-light-primary text-accent flex items-center justify-center">
                <span className="material-symbols-outlined" aria-hidden="true">
                  check_circle
                </span>
              </div>
              <h3 className="font-headline text-headline-lg text-light-primary">Table Reserved.</h3>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Thank you, {confirmedReservation.fullName}. Your table for{' '}
                {confirmedReservation.guests} on {confirmedReservation.date} at{' '}
                {confirmedReservation.time} is confirmed. A confirmation has been sent to{' '}
                {confirmedReservation.email}.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                Make Another Reservation
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
