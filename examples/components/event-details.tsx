// The facts block on an event page: when, where with a map link, cost,
// who it's for, organizer contact and an Add to calendar link.

import { formatApDay, formatApTimeRange } from "./ap-style";
import { icsHref } from "./add-to-calendar";

export type HubEvent = {
  title: string;
  date: string; // "2027-01-01"
  start: string; // "18:00", local time
  end: string; // "20:00"
  venue: string;
  address: string; // street address
  cost: string;
  forWhom: string;
  organizer: { name: string; email?: string; phone?: string };
  signUp?: { href: string; label: string }; // label is one to three words that name the action, such as "Save a spot"
  url: string; // the event's page on the Hub
};

export function EventDetails({ e }: { e: HubEvent }) {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.address)}`;
  return (
    <section aria-labelledby="event-details" className="rounded-surface border border-border bg-card p-5">
      <h2 id="event-details" className="text-cbe-section font-extrabold">
        When and where
      </h2>
      <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-[10rem_1fr]">
        <dt className="font-semibold">Date</dt>
        <dd>{formatApDay(e.date)}</dd>
        <dt className="font-semibold">Time</dt>
        <dd>{formatApTimeRange(e.start, e.end)}</dd>
        <dt className="font-semibold">Place</dt>
        <dd>
          {e.venue}
          <br />
          {e.address}{" "}
          <a href={map} className="text-primary underline underline-offset-4">
            Open in Maps
          </a>
        </dd>
        <dt className="font-semibold">Cost</dt>
        <dd>{e.cost}</dd>
        <dt className="font-semibold">Who it’s for</dt>
        <dd>{e.forWhom}</dd>
        <dt className="font-semibold">Organizer</dt>
        <dd className="flex flex-col">
          <span>{e.organizer.name}</span>
          {e.organizer.email ? (
            <a href={`mailto:${e.organizer.email}`} className="text-primary underline underline-offset-4">
              {e.organizer.email}
            </a>
          ) : null}
          {e.organizer.phone ? (
            <a href={`tel:${e.organizer.phone.replace(/[^\d+]/g, "")}`} className="text-primary underline underline-offset-4">
              {e.organizer.phone}
            </a>
          ) : null}
        </dd>
      </dl>
      <div className="mt-5 flex flex-wrap gap-3">
        {e.signUp ? (
          <a
            href={e.signUp.href}
            className="inline-flex min-h-11 items-center rounded-control bg-primary px-5 font-semibold text-primary-foreground"
          >
            {e.signUp.label}
          </a>
        ) : null}
        <a
          href={icsHref(e)}
          download={`${e.title}.ics`}
          className="inline-flex min-h-11 items-center rounded-control border border-input px-5 font-semibold text-foreground"
        >
          Add to calendar
        </a>
      </div>
    </section>
  );
}
