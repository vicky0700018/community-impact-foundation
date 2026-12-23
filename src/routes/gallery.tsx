import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { PageHero } from "@/components/site/primitives";
import { CtaBand, GalleryGrid, ImageNote } from "@/components/site/sections";
import { GALLERY_CATEGORIES } from "@/lib/site-defaults";
import { pageHead } from "@/lib/site-head";
import { useSeo, useSite, visible } from "@/lib/site-store";

export const Route = createFileRoute("/gallery")({
  validateSearch: z.object({ category: z.string().optional() }),
  head: () => pageHead("gallery"),
  component: GalleryPage,
});

function GalleryPage() {
  useSeo("gallery");
  const { content } = useSite();
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const all = visible(content.gallery);
  const categories = Array.from(
    new Set<string>([...(content.galleryCategories ?? GALLERY_CATEGORIES), ...all.map((item) => item.category)]),
  );
  const active = category && categories.includes(category) ? category : "All";
  const items = active === "All" ? all : all.filter((item) => item.category === active);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A Visual Look at Our Themes"
        intro="Browse images by theme. Select any image to view it larger."
        image="/images/women-empowerment.jpg"
      />
      <section className="py-16 sm:py-20">
        <div className="container-site">
          <div className="flex flex-wrap justify-center gap-2.5" role="group" aria-label="Filter gallery by category">
            {["All", ...categories].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={active === name}
                onClick={() =>
                  void navigate({
                    search: name === "All" ? {} : { category: name },
                    replace: true,
                    resetScroll: false,
                  })
                }
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                  active === name
                    ? "border-transparent bg-forest text-primary-foreground shadow-soft"
                    : "bg-card text-foreground/75 hover:border-primary hover:text-forest"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
          <div key={active} className="fade-in mt-10">
            <GalleryGrid items={items} />
          </div>
          <ImageNote />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
