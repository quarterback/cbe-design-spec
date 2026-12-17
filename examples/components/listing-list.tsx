// Resources as rows on one surface, with a divider between rows.
// Each row shows the facts a family scans for. A photo appears only when the
// listing has one; there is no gradient or pattern in its place.

import Link from "next/link";

export type Listing = {
  href: string;
  name: string;
  organization: string;
  summary: string;
  ages: string; // "Ages 1 to 5" or "Grades 6 to 8"
  area: string; // "Northeast Portland" or "Online"
  cost: string; // "Free" or "$40 a month"
  image?: { src: string; alt: string };
};

export function ListingList({ listings, label }: { listings: Listing[]; label: string }) {
  return (
    <ul aria-label={label} className="divide-y divide-border rounded-surface border border-border bg-card">
      {listings.map((item) => (
        <li key={item.href}>
          <ListingRow item={item} />
        </li>
      ))}
    </ul>
  );
}

function ListingRow({ item }: { item: Listing }) {
  return (
    <article className="flex gap-4 p-4 sm:p-5">
      {item.image ? (
        <img
          src={item.image.src}
          alt={item.image.alt}
          className="h-20 w-28 shrink-0 rounded-control object-cover sm:h-24 sm:w-36"
        />
      ) : null}
      <div className="min-w-0">
        <h3 className="text-cbe-title font-bold">
          <Link href={item.href} className="text-primary underline-offset-4 hover:underline">
            {item.name}
          </Link>
        </h3>
        <p className="text-cbe-small text-muted-foreground">{item.organization}</p>
        <p className="mt-1 max-w-[68ch]">{item.summary}</p>
        <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-cbe-small">
          <div className="flex gap-1">
            <dt className="text-muted-foreground">For</dt>
            <dd>{item.ages}</dd>
          </div>
          <div className="flex gap-1">
            <dt className="text-muted-foreground">Where</dt>
            <dd>{item.area}</dd>
          </div>
          <div className="flex gap-1">
            <dt className="text-muted-foreground">Cost</dt>
            <dd>{item.cost}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
