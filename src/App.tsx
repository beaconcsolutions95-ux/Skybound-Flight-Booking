import { useState } from "react";
import type { FormEvent } from "react";
import Header from "./components/Header";
import Icon from "./components/Icon";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import FlightBooking from "./components/FlightBooking";
import FieldLabel from "./components/FieldLabel";

export default function App() {
  // Booking lookup inputs and success/error feedback.
  const [bookingRef, setBookingRef] = useState("");
  const [surname, setSurname] = useState("");
  const [bookingResult, setBookingResult] = useState<"success" | "error" | null>(null);
  // Flight-status inputs and simulated result state.
  const [flightNumber, setFlightNumber] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [statusResult, setStatusResult] = useState<"success" | "error" | null>(null);
  // Contact form values, field-specific errors and confirmation state.
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  // Normalise case and whitespace before matching the single demonstration booking.
  // No real booking database is queried.
  function retrieveBooking(e: FormEvent) {
    e.preventDefault();
    setBookingResult(
      bookingRef.trim().toUpperCase() === "SKY123" && surname.trim().toUpperCase() === "HART"
        ? "success"
        : "error",
    );
  }

  // Check that a flight number and date exist; the displayed status is mock data.
  function checkStatus(e: FormEvent) {
    e.preventDefault();
    setStatusResult(flightNumber.trim() && travelDate ? "success" : "error");
  }

  // Validate name length, email format and message length on the client.
  // Store errors for inline feedback; success does not send a real email.
  function submitContact(e: FormEvent) {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (contact.name.trim().length < 2) errors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email))
      errors.email = "Enter a valid email address.";
    if (contact.message.trim().length < 15)
      errors.message = "Tell us a little more (at least 15 characters).";
    setContactErrors(errors);
    if (!Object.keys(errors).length) setSent(true);
  }

  return (
    <div className="min-h-screen bg-[#f4f5f6] text-[#172234]">
      <Header />

      {/* Main travel tasks are arranged as sections of a single page. */}
      <main>
        <Hero />

        <FlightBooking />

        <section className="mx-auto max-w-[1200px] px-5 py-24 lg:py-32">
          <div className="mb-12 text-center">
            <p className="eyebrow">Your journey, made simple</p>
            <h2 className="section-title">Everything you need, all in one place.</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <article id="manage" className="service-card scroll-mt-24">
              <div className="mb-8 flex items-start justify-between">
                <div>
                  <p className="eyebrow">Upcoming travel</p>
                  <h3 className="card-title">Manage booking</h3>
                </div>
                <span className="icon-badge">
                  <Icon name="user" />
                </span>
              </div>
              <p className="mb-7 max-w-md text-sm leading-6 text-slate-500">
                View your itinerary, choose seats or make a change. Try <b>SKY123</b> and surname{" "}
                <b>HART</b>.
              </p>
              <form onSubmit={retrieveBooking} className="space-y-4">
                <label className="form-field">
                  <FieldLabel>Booking reference (required)</FieldLabel>
                  <span className="field-control">
                    <input
                      id="booking-reference" name="bookingReference"
                          placeholder="e.g. SKY123"
                      value={bookingRef}
                      onChange={(e) => {
                        setBookingRef(e.target.value);
                        setBookingResult(null);
                      }}
                      required
                    />
                  </span>
                </label>
                <label className="form-field">
                  <FieldLabel>Passenger surname (required)</FieldLabel>
                  <span className="field-control">
                    <input
                      id="passenger-surname" name="surname" autoComplete="family-name"
                          placeholder="As shown on your booking"
                      value={surname}
                      onChange={(e) => {
                        setSurname(e.target.value);
                        setBookingResult(null);
                      }}
                      required
                    />
                  </span>
                </label>
                <button className="secondary-button">
                  Retrieve booking <Icon name="arrow" />
                </button>
              </form>
              {bookingResult === "error" && (
                <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">
                  We couldn’t find that booking. Check the reference and surname, then try again.
                </p>
              )}
              {bookingResult === "success" && (
                <div role="status" className="result-card">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Booking confirmed
                      </p>
                      <p className="mt-1 font-bold">Sydney to Melbourne</p>
                    </div>
                    <span className="status-pill">Confirmed</span>
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-4 border-t border-slate-200 pt-4 text-sm">
                    <div>
                      <span className="result-label">Flight</span>
                      <b>SY 218</b>
                    </div>
                    <div>
                      <span className="result-label">Date</span>
                      <b>18 Oct</b>
                    </div>
                    <div>
                      <span className="result-label">Passenger</span>
                      <b>Alex Hart</b>
                    </div>
                  </div>
                </div>
              )}
            </article>

            <article id="status" className="service-card scroll-mt-24">
              <div className="mb-8 flex items-start justify-between">
                <div>
                  <p className="eyebrow">Live updates</p>
                  <h3 className="card-title">Flight status</h3>
                </div>
                <span className="icon-badge">
                  <Icon name="clock" />
                </span>
              </div>
              <p className="mb-7 max-w-md text-sm leading-6 text-slate-500">
                Check the latest departure and arrival information for your Skybound flight.
              </p>
              <form onSubmit={checkStatus} className="space-y-4">
                <label className="form-field">
                  <FieldLabel>Flight number (required)</FieldLabel>
                  <span className="field-control">
                    <input
                      id="flight-number" name="flightNumber" aria-required="true"
                          placeholder="e.g. SY218"
                      value={flightNumber}
                      onChange={(e) => {
                        setFlightNumber(e.target.value);
                        setStatusResult(null);
                      }}
                    />
                  </span>
                </label>
                <label className="form-field">
                  <FieldLabel>Travel date (required)</FieldLabel>
                  <span className="field-control">
                    <Icon name="calendar" className="size-5 text-slate-400" />
                    <input
                      type="date"
                      id="travel-date" name="travelDate" aria-required="true"
                      value={travelDate}
                      onChange={(e) => {
                        setTravelDate(e.target.value);
                        setStatusResult(null);
                      }}
                    />
                  </span>
                </label>
                <button className="secondary-button">
                  Check flight status <Icon name="arrow" />
                </button>
              </form>
              {statusResult === "error" && (
                <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">
                  Enter a flight number and travel date to continue.
                </p>
              )}
              {statusResult === "success" && (
                <div role="status" className="result-card">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {flightNumber.toUpperCase()}
                      </p>
                      <p className="mt-1 font-bold">
                        Sydney <span className="mx-2 text-slate-300">→</span> Melbourne
                      </p>
                    </div>
                    <span className="status-pill">
                      <span className="size-1.5 rounded-full bg-emerald-600" /> On time
                    </span>
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-4 border-t border-slate-200 pt-4 text-sm">
                    <div>
                      <span className="result-label">Departure</span>
                      <b>09:35</b>
                    </div>
                    <div>
                      <span className="result-label">Gate</span>
                      <b>12</b>
                    </div>
                    <div>
                      <span className="result-label">Arrival</span>
                      <b>11:10</b>
                    </div>
                  </div>
                </div>
              )}
            </article>
          </div>
        </section>

        <section id="contact" className="bg-[#172234] px-5 py-24 text-white lg:py-28">
          <div className="mx-auto grid max-w-[1200px] gap-16 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-[#ff777d]">
                We’re here to help
              </p>
              <h2 className="font-display text-4xl leading-tight tracking-tight lg:text-5xl">
                Tell us how we can help.
              </h2>
              <p className="mt-6 max-w-sm leading-7 text-white/80">
                Our Australian support team is available every day. Send us a note and we’ll be in
                touch shortly.
              </p>
              <div className="mt-10 flex items-center gap-4 text-sm text-white/80">
                <span className="grid size-11 place-items-center rounded-full bg-white/10">
                  <Icon name="mail" />
                </span>
                <div>
                  <p className="text-xs text-white/80">Email support</p>
                  <p className="font-semibold">hello@skybound.com.au</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl bg-white p-6 text-[#172234] shadow-2xl lg:p-9">
              {sent ? (
                <div className="grid min-h-[390px] place-items-center text-center">
                  <div>
                    <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-700">
                      <Icon name="check" className="size-8" />
                    </span>
                    <h3 role="status" className="card-title mt-6">Message received</h3>
                    <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
                      Thanks, {contact.name}. Your enquiry passed validation in this prototype.
                      No actual email has been sent.
                    </p>
                    <button
                      onClick={() => {
                        setSent(false);
                        setContact({ name: "", email: "", message: "" });
                      }}
                      className="mt-6 text-sm font-bold text-[#d91f2c]"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submitContact} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="form-field">
                      <FieldLabel>Customer name (required)</FieldLabel>
                      <span className={`field-control ${contactErrors.name ? "field-error" : ""}`}>
                        <input
                          id="contact-name" name="name" autoComplete="name" required aria-invalid={!!contactErrors.name} aria-describedby={contactErrors.name ? "contact-name-error" : undefined}
                          placeholder="Your full name"
                          value={contact.name}
                          onChange={(e) => setContact({ ...contact, name: e.target.value })}
                        />
                      </span>
                      {contactErrors.name && (
                        <span id="contact-name-error" role="alert" className="error-message">{contactErrors.name}</span>
                      )}
                    </label>
                    <label className="form-field">
                      <FieldLabel>Email address (required)</FieldLabel>
                      <span className={`field-control ${contactErrors.email ? "field-error" : ""}`}>
                        <input
                          type="email"
                          id="contact-email" name="email" autoComplete="email" required aria-invalid={!!contactErrors.email} aria-describedby={contactErrors.email ? "contact-email-error" : undefined}
                          placeholder="you@example.com"
                          value={contact.email}
                          onChange={(e) => setContact({ ...contact, email: e.target.value })}
                        />
                      </span>
                      {contactErrors.email && (
                        <span id="contact-email-error" role="alert" className="error-message">{contactErrors.email}</span>
                      )}
                    </label>
                  </div>
                  <label className="form-field mt-5">
                    <FieldLabel>Enquiry message (required)</FieldLabel>
                    <span className={`field-control ${contactErrors.message ? "field-error" : ""}`}>
                      <textarea
                        rows={6}
                        id="contact-message" name="message"  required aria-invalid={!!contactErrors.message} aria-describedby={contactErrors.message ? "contact-message-error" : undefined}
                          placeholder="How can we help with your journey?"
                        value={contact.message}
                        onChange={(e) => setContact({ ...contact, message: e.target.value })}
                      />
                    </span>
                    {contactErrors.message && (
                      <span id="contact-message-error" role="alert" className="error-message">{contactErrors.message}</span>
                    )}
                  </label>
                  <div className="mt-6 flex flex-col-reverse items-start justify-between gap-5 sm:flex-row sm:items-center">
                    <p className="max-w-xs text-xs leading-5 text-slate-600">
                      By submitting, you agree to our privacy policy and terms of use.
                    </p>
                    <button className="h-12 rounded-lg bg-[#d91f2c] px-7 text-sm font-bold text-white transition hover:bg-[#bd1723]">
                      Send enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
