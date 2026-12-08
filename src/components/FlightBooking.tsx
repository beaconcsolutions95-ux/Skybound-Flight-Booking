import { useState } from "react";
import type { FormEvent } from "react";
import Icon from "./Icon";
import FieldLabel from "./FieldLabel";

// Fixed airport options for the demonstration, not a live airline database.
const airports = [
  "Sydney (SYD)",
  "Melbourne (MEL)",
  "Brisbane (BNE)",
  "Perth (PER)",
  "Auckland (AKL)",
  "Singapore (SIN)",
  "London (LHR)",
  "Los Angeles (LAX)",
];

const sampleFlightOptions = [
  {
    outbound: { departureTime: "07:20", departureGate: "A4", arrivalTime: "09:05", arrivalGate: "B8" },
    inbound: { departureTime: "08:10", departureGate: "B6", arrivalTime: "09:55", arrivalGate: "A3" },
  },
  {
    outbound: { departureTime: "12:45", departureGate: "A9", arrivalTime: "14:30", arrivalGate: "B12" },
    inbound: { departureTime: "14:00", departureGate: "B10", arrivalTime: "15:45", arrivalGate: "A7" },
  },
  {
    outbound: { departureTime: "17:30", departureGate: "A14", arrivalTime: "19:15", arrivalGate: "B16" },
    inbound: { departureTime: "19:30", departureGate: "B14", arrivalTime: "21:15", arrivalGate: "A11" },
  },
];

function formatFlightDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-AU", { day: "numeric", month: "short" });
}

function FlightLeg({
  title,
  date,
  from,
  to,
  flight,
}: {
  title: string;
  date: string;
  from: string;
  to: string;
  flight: (typeof sampleFlightOptions)[number]["outbound"];
}) {
  return (
    <div className="border-t border-slate-200 pt-3">
      <p className="text-sm font-semibold text-slate-700">{title} · {formatFlightDate(date)}</p>
      <dl className="mt-2 grid grid-cols-2 gap-3 text-sm">
        {[
          { label: "Departure", airport: from, time: flight.departureTime, gate: flight.departureGate },
          { label: "Arrival", airport: to, time: flight.arrivalTime, gate: flight.arrivalGate },
        ].map(({ label, airport, time, gate }) => (
          <div key={label}>
            <dt className="font-semibold text-slate-700">{label}</dt>
            <dd>
              <time className="block text-lg font-bold tabular-nums" dateTime={time}>
                {time}
              </time>
              <span className="block text-slate-700">{airport}</span>
              <span className="block font-medium text-slate-700">Gate {gate}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function FlightBooking() {
  // Calculate the minimum departure date using an ISO date string.
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
  // Controlled flight-search inputs and result visibility.
  const [tripType, setTripType] = useState<"return" | "oneway">("return");
  const [from, setFrom] = useState("Sydney (SYD)");
  const [to, setTo] = useState("Melbourne (MEL)");
  const [depart, setDepart] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [flightSearch, setFlightSearch] = useState(false);
  const [flightError, setFlightError] = useState("");

  // Clear stale results and errors whenever a search input changes.
  function resetFlightSearch() {
    setFlightSearch(false);
    setFlightError("");
  }

  // Exchange the selected airports using their current state values.
  function swapRoute() {
    setFrom(to);
    setTo(from);
    resetFlightSearch();
  }

  // Prevent page reload and show a simulated result when required inputs exist.
  // A return date is required only for return trips.
  function searchFlights(e: FormEvent) {
    e.preventDefault();
    resetFlightSearch();
    // Reject identical airports before displaying simulated availability.
    if (from === to) {
      setFlightError("Please select different departure and arrival airports.");
      return;
    }
    if (!depart || depart < today) { setFlightError("Please select a valid departure date."); return; }
    if (tripType === "return" && (!returnDate || returnDate < depart)) { setFlightError("Return date must be on or after the departure date."); return; }
    if (from && to && depart && (tripType === "oneway" || returnDate)) setFlightSearch(true);
  }

  return (
    <section
      id="book"
      className="relative z-10 mx-auto -mt-28 max-w-[1320px] scroll-mt-8 px-4 lg:-mt-36 lg:px-6"
    >
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_25px_70px_rgba(23,34,52,.18)]">
        <div className="flex flex-wrap border-b border-slate-200 px-5 lg:px-8">
          <button className="relative flex items-center gap-2 px-2 py-5 text-sm font-bold text-[#d91f2c] after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-[#d91f2c]">
            <Icon name="plane" /> Book a flight
          </button>
          <a href="#manage" className="ml-4 px-2 py-5 text-sm font-semibold text-slate-600 sm:ml-8">
            Manage booking
          </a>
          <a
            href="#status"
            className="ml-4 px-2 py-5 text-sm font-semibold text-slate-600 sm:ml-8"
          >
            Flight status
          </a>
        </div>
        <form id="flight-search-form" className="p-5 lg:p-8" onSubmit={searchFlights}>
          <fieldset className="mb-6 flex gap-6"><legend className="sr-only">Trip type</legend>
            <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold">
              <input
                id="trip-return" name="tripType" value="return"
                type="radio"
                checked={tripType === "return"}
                onChange={() => { setTripType("return"); resetFlightSearch(); }}
                className="accent-[#d91f2c]"
              />{" "}
              Return
            </label>
            <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold">
              <input
                id="trip-oneway" name="tripType" value="oneway"
                type="radio"
                checked={tripType === "oneway"}
                onChange={() => { setTripType("oneway"); resetFlightSearch(); }}
                className="accent-[#d91f2c]"
              />{" "}
              One way
            </label>
          </fieldset>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-[1.35fr_48px_1.35fr_1fr_1fr_.8fr_1.1fr] xl:items-end">
            <label htmlFor="flight-from" className="form-field min-w-0">
              <FieldLabel>From</FieldLabel>
              <span className="field-control">
                <Icon name="plane" className="size-5 text-slate-400" />
                <select id="flight-from" name="origin" value={from} onChange={(e) => { setFrom(e.target.value); resetFlightSearch(); }}>
                  {airports.map((airport) => (
                    <option key={airport}>{airport}</option>
                  ))}
                </select>
              </span>
            </label>
            <button
              type="button"
              onClick={swapRoute}
              className="mx-auto mb-1 grid size-12 place-items-center rounded-full border border-slate-200 text-slate-500 transition hover:border-red-300 hover:text-[#d91f2c] md:col-span-2 xl:col-span-1"
              aria-label="Swap origin and destination"
            >
              <Icon name="swap" />
            </button>
            <label htmlFor="flight-to" className="form-field min-w-0">
              <FieldLabel>To</FieldLabel>
              <span className="field-control">
                <Icon name="plane" className="size-5 rotate-90 text-slate-400" />
                <select id="flight-to" name="destination" value={to} onChange={(e) => { setTo(e.target.value); resetFlightSearch(); }}>
                  {airports.map((airport) => (
                    <option key={airport}>{airport}</option>
                  ))}
                </select>
              </span>
            </label>
            <label htmlFor="flight-depart" className="form-field min-w-0">
              <FieldLabel>Depart</FieldLabel>
              <span className="field-control">
                <Icon name="calendar" className="size-5 text-slate-400" />
                <input
                  id="flight-depart" name="departureDate" type="date"
                  min={today}
                  value={depart}
                  onChange={(e) => {
                    setDepart(e.target.value);
                    resetFlightSearch();
                  }}
                  required
                />
              </span>
            </label>
            <label htmlFor="flight-return" className={`form-field min-w-0 ${tripType === "oneway" ? "opacity-40" : ""}`}>
              <FieldLabel>Return</FieldLabel>
              <span className="field-control">
                <Icon name="calendar" className="size-5 text-slate-400" />
                <input
                  id="flight-return" name="returnDate" type="date"
                  min={depart || today}
                  value={returnDate}
                  onChange={(e) => { setReturnDate(e.target.value); resetFlightSearch(); }}
                  required={tripType === "return"}
                  disabled={tripType === "oneway"}
                />
              </span>
            </label>
            <label htmlFor="flight-passengers" className="form-field min-w-0">
              <FieldLabel>Passengers</FieldLabel>
              <span className="field-control">
                <Icon name="users" className="size-5 text-slate-400" />
                <select id="flight-passengers" name="passengers" value={passengers} onChange={(e) => { setPassengers(e.target.value); resetFlightSearch(); }}>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "adult" : "people"}
                    </option>
                  ))}
                </select>
              </span>
            </label>
            <button type="submit" className="md:col-span-2 xl:col-span-1 h-[52px] rounded-lg bg-[#d91f2c] px-5 text-sm font-bold text-white transition hover:bg-[#bd1723]">
              Search flights
            </button>
          </div>
          {/* Announce route validation feedback to assistive technologies. */}
          {flightError && (
            <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">
              {flightError}
            </p>
          )}
              <div role="status" className="sr-only">
                {flightSearch
                  ? `${sampleFlightOptions.length} sample flight options shown for ${from} to ${to}.`
                  : ""}
              </div>
              {flightSearch && (
                <section aria-labelledby="flight-results-heading" className="mt-6 rounded-xl bg-[#f4f7fa] p-4">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#d91f2c] shadow-sm">
                        <Icon name="plane" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-700">
                          {formatFlightDate(depart)} · {passengers}{" "}
                          {passengers === "1" ? "traveller" : "travellers"}
                        </p>
                        <p className="mt-1 font-bold">
                          {from} <span className="mx-2 text-slate-300">—</span> {to}
                        </p>
                      </div>
                    </div>
                    <h2 id="flight-results-heading" className="text-sm font-semibold text-emerald-700">
                      {sampleFlightOptions.length} sample flight options
                    </h2>
                  </div>
                  <p className="mt-3 text-sm text-slate-700">
                    Times and gates are illustrative, not live schedule information.
                  </p>
                  <ul className="mt-4 grid gap-3 md:grid-cols-3">
                    {sampleFlightOptions.map(({ outbound, inbound }, index) => (
                      <li key={outbound.departureTime} className="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
                        <h3 className="font-bold">Option {index + 1}</h3>
                        <FlightLeg title="Outbound" date={depart} from={from} to={to} flight={outbound} />
                        {tripType === "return" && (
                          <FlightLeg title="Return" date={returnDate} from={to} to={from} flight={inbound} />
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
        </form>
      </div>
    </section>
  );
}
