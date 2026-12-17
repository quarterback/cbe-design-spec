// The facts block on a resource page, in the order AGENTS.md sets.
// Labeled facts, one per line, so screen readers announce each label.

import { formatApDate } from "./ap-style";

export type Resource = {
  forWhom: string;
  schedule?: string; // "Saturdays, 10 a.m. to noon"
  address?: string; // street address, or leave empty for online
  online?: boolean;
  cost: string;
  languages: string[];
  organization: string; // shown in the line under the Sign up button
  signUpHref: string; // the organization's own sign up page
  phone?: string;
  email?: string;
  checkedOn: string; // ISO date the Resource Navigator last checked the listing
};

export function ResourceDetails({ r }: { r: Resource }) {
  const where = r.online
    ? "Online"
    : r.address ?? "Address to be confirmed";
  const mapHref = r.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.address)}`
    : undefined;

  return (
    <section aria-labelledby="details" className="rounded-surface border border-border bg-card p-5">
      <h2 id="details" className="text-cbe-section font-extrabold">
        Details
      </h2>
      <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-[10rem_1fr]">
        <dt className="font-semibold">Who it’s for</dt>
        <dd>{r.forWhom}</dd>
        <dt className="font-semibold">When</dt>
        <dd>{r.schedule ?? "Dates to be confirmed"}</dd>
        <dt className="font-semibold">Where</dt>
        <dd>
          {where}
          {mapHref ? (
            <>
              {" "}
              <a href={mapHref} className="text-primary underline underline-offset-4">
                Open in Maps
              </a>
            </>
          ) : null}
        </dd>
        <dt className="font-semibold">Cost</dt>
        <dd>{r.cost}</dd>
        <dt className="font-semibold">Languages</dt>
        <dd>{r.languages.join(", ")}</dd>
        {r.phone || r.email ? (
          <>
            <dt className="font-semibold">Contact</dt>
            <dd className="flex flex-col">
              {r.phone ? (
                <a href={`tel:${r.phone.replace(/[^\d+]/g, "")}`} className="text-primary underline underline-offset-4">
                  {r.phone}
                </a>
              ) : null}
              {r.email ? (
                <a href={`mailto:${r.email}`} className="text-primary underline underline-offset-4">
                  {r.email}
                </a>
              ) : null}
            </dd>
          </>
        ) : null}
      </dl>
      <a
        href={r.signUpHref}
        className="mt-5 inline-flex min-h-11 items-center rounded-control bg-primary px-5 font-semibold text-primary-foreground"
      >
        Sign up
      </a>
      <p className="mt-2 text-cbe-small text-muted-foreground">
        You’ll finish signing up on {r.organization}’s website.
      </p>
      <p className="mt-4 text-cbe-small text-muted-foreground">
        CBE checked this listing on {formatApDate(r.checkedOn)}.
      </p>
    </section>
  );
}
