import { DEFAULT_CONTENT } from "./site-defaults";
import type { PageKey } from "./site-types";

/** Head metadata for a public page, from the default SEO text. */
export function pageHead(page: PageKey) {
  const { title, description } = DEFAULT_CONTENT.seo[page];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
