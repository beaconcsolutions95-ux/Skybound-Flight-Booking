
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import Icon from "./Icon";
import FieldLabel from "./FieldLabel";

// Fixed airport options for demonstration purposes.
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

export default function FlightBooking() {
  // Calculate today's date using the local time zone.
  const now = new Date();
  const today = `${now.getFullYear()}-${String(
    now.getMonth() + 1
  ).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  // Controlled flight search inputs.
  const [tripType, setTripType] = useState<"return" | "oneway">("return");
  const [from, setFrom] = useState("Sydney (SYD)");
  const [to, setTo] = useState("Melbourne (MEL)");
  const [depart, setDepart] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [flightSearch, setFlightSearch] = useState(false);
  const [flightError, setFlightError] = useState("");

  // Format the departure date for search results.
  const formattedDepart = useMemo(
    () =>
      depart
        ? new Date(`${depart}T12:00:00`).toLocaleDateString("en-AU", {
            day: "numeric",
            month: "short",
          })
        : "",
    [depart],
  );

  // Clear outdated results and validation errors.
  function resetFlightSearch() {
    setFlightSearch(false);
    setFlightError("");
  }

  // Exchange the departure and arrival airports.
  function swapRoute() {
    setFrom(to);
    setTo(from);
    resetFlightSearch();
  }

  // Validate user input before displaying simulated results.
  function searchFlights(e: FormEvent) {
    e.preventDefault();
    resetFlightSearch();

    if (from === to) {
      setFlightError(
        "Please select different departure and arrival airports."
      );
      return;
    }

    if (!depart || depart < today) {
      setFlightError("Please select a valid departure date.");
      return;
    }

    if (
      tripType === "return" &&
      (!returnDate || returnDate < depart)
    ) {
      setFlightError(
        "Return date must be on or after the departure date."
      );
      return;
    }

    if (
      from &&
      to &&
      depart &&
      (tripType === "oneway" || returnDate)
    ) {
      setFlightSearch(true);
    }
  }

  return (
    <section
      id="book"
      className="relative z-10 mx-auto -mt-28 max-w-[1320px] scroll-mt-8 px-4 lg:-mt-36 lg:px-6"
    >
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_25px_70px_rgba(23,34,52,.18)]">

        {/* Booking navigation */}
        <div className="flex flex-wrap border-b border-slate-200 px-5 lg:px-8">
          <button
            type="button"
            className="relative flex items-center gap-2 px-2 py-5 text-sm font-bold text-[#d91f2c] after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-[#d91f2c]"
          >
            <Icon name="plane" /> Book a flight
          </button>

          <a
            href="#manage"
            className="ml-4 px-2 py-5 text-sm font-semibold text-slate-600 sm:ml-8"
          >
            Manage booking
          </a>

          <a
            href="#status"
            className="ml-4 px-2 py-5 text-sm font-semibold text-slate-600 sm:ml-8"
          >
            Flight status
          </a>
        </div>

        <form
          id="flight-search-form"
          className="p-5 lg:p-8"
          onSubmit={searchFlights}
        >
          {/* Accessible radio button group */}
          <fieldset className="mb-6 flex gap-6">
            <legend className="sr-only">Trip type</legend>

            <label
              htmlFor="trip-return"
              className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold"
            >
              <input
                id="trip-return"
                name="tripType"
                type="radio"
                value="return"
                checked={tripType === "return"}
                onChange={() => {
                  setTripType("return");
                  resetFlightSearch();
                }}
                className="accent-[#d91f2c]"
              />
              Return
            </label>

            <label
              htmlFor="trip-oneway"
              className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold"
            >
              <input
                id="trip-oneway"
                name="tripType"
                type="radio"
                value="oneway"
                checked={tripType === "oneway"}
                onChange={() => {
                  setTripType("oneway");
                  resetFlightSearch();
                }}
                className="accent-[#d91f2c]"
              />
              One way
            </label>
          </fieldset>

          {/* Responsive booking form */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-[1.35fr_48px_1.35fr_1fr_1fr_.8fr_1.1fr] xl:items-end">

            <label htmlFor="flight-from" className="form-field min-w-0">
              <FieldLabel>From</FieldLabel>
              <span className="field-control">
                <Icon name="plane" className="size-5 text-slate-400" />

                <select
                  id="flight-from"
                  name="origin"
                  value={from}
                  onChange={(e) => {
                    setFrom(e.target.value);
                    resetFlightSearch();
                  }}
                >
                  {airports.map((airport) => (
                    <option key={airport}>{airport}</option>
                  ))}
                </select>
              </span>
            </label>

            <button
              type="button"
              onClick={swapRoute}
              className="mx-auto mb-1 grid size-12 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-red-300 hover:text-[#d91f2c] md:col-span-2 xl:col-span-1"
              aria-label="Swap origin and destination"
            >
              <Icon name="swap" />
            </button>

            <label htmlFor="flight-to" className="form-field min-w-0">
              <FieldLabel>To</FieldLabel>
              <span className="field-control">
                <Icon
                  name="plane"
                  className="size-5 rotate-90 text-slate-400"
                />

                <select
                  id="flight-to"
                  name="destination"
                  value={to}
                  onChange={(e) => {
                    setTo(e.target.value);
                    resetFlightSearch();
                  }}
                >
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
                  id="flight-depart"
                  name="departureDate"
                  type="date"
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

            <label
              htmlFor="flight-return"
              className={`form-field min-w-0 ${
                tripType === "oneway" ? "opacity-40" : ""
              }`}
            >
              <FieldLabel>Return</FieldLabel>
              <span className="field-control">
                <Icon name="calendar" className="size-5 text-slate-400" />

                <input
                  id="flight-return"
                  name="returnDate"
                  type="date"
                  min={depart || today}
                  value={returnDate}
                  onChange={(e) => {
                    setReturnDate(e.target.value);
                    resetFlightSearch();
                  }}
                  required={tripType === "return"}
                  disabled={tripType === "oneway"}
                />
              </span>
            </label>

            <label
              htmlFor="flight-passengers"
              className="form-field min-w-0"
            >
              <FieldLabel>Passengers</FieldLabel>
              <span className="field-control">
                <Icon name="users" className="size-5 text-slate-400" />

                <select
                  id="flight-passengers"
                  name="passengers"
                  value={passengers}
                  onChange={(e) => {
                    setPassengers(e.target.value);
                    resetFlightSearch();
                  }}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "adult" : "people"}
                    </option>
                  ))}
                </select>
              </span>
            </label>

            <button
              type="submit"
              className="h-[52px] rounded-lg bg-[#d91f2c] px-5 text-sm font-bold text-white transition hover:bg-[#bd1723] md:col-span-2 xl:col-span-1"
            >
              Search flights
            </button>
          </div>

          {/* Accessible validation feedback */}
          {flightError && (
            <p
              role="alert"
              className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700"
            >
              {flightError}
            </p>
          )}

          {/* Announce simulated search results */}
          <div aria-live="polite" aria-atomic="true">
            {flightSearch && (
              <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl bg-[#f4f7fa] p-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#d91f2c] shadow-sm">
                    <Icon name="plane" />
                  </span>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      {formattedDepart} · {passengers}{" "}
                      {passengers === "1" ? "traveller" : "travellers"}
                    </p>

                    <p className="mt-1 font-bold">
                      {from}{" "}
                      <span className="mx-2 text-slate-400">—</span>{" "}
                      {to}
                    </p>
                  </div>
                </div>

                <p className="text-sm font-semibold text-emerald-700">
                  12 available flights found (demo)
                </p>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
