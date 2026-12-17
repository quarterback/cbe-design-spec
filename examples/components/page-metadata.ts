// Next.js metadata for a Hub page: its own title, a description, a canonical
// link and sharing tags, so a link sent by text shows a title and picture.
//
// export async function generateMetadata() {
//   return pageMetadata({ title: "Little Readers Story Time", description: "...", path: "/en/resources/little-readers", image: "/og/little-readers.jpg" });
// }

import type { Metadata } from "next";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://centerblackexcellence.org"; // set to the Hub's live address
const DEFAULT_IMAGE = "/og/cbe-hub.jpg"; // 1200 by 630 px

export function pageMetadata(p: {
  title: string;
  description: string; // 120 to 160 characters
  path: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  const url = new URL(p.path, SITE).toString();
  const image = new URL(p.image ?? DEFAULT_IMAGE, SITE).toString();
  return {
    title: `${p.title} | CBE Hub`,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      title: p.title,
      description: p.description,
      url,
      siteName: "CBE Hub",
      images: [{ url: image, width: 1200, height: 630, alt: p.imageAlt ?? "" }],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [image] },
  };
}
