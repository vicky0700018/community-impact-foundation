import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { Icon } from "@/components/site/icons";
import { DemoBadge, Modal, PageHero, Paragraphs, Reveal, SafeImage } from "@/components/site/primitives";
import { CtaBand } from "@/components/site/sections";
import { pageHead } from "@/lib/site-head";
import { useSeo, useSite, visible } from "@/lib/site-store";
import type { Initiative } from "@/lib/site-types";

export const Route = createFileRoute("/initiatives")({
  head: () => pageHead("initiatives"),
  component: InitiativesPage,
});

function InitiativesPage() {
  useSeo("initiatives");
  const { content } = useSite();
  const initiatives = visible(content.initiatives);
  const [active, setActive] = useState<Initiative | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Our Initiatives"
        title="Proposed Initiatives for Social Development"
        intro="The initiative categories the Foundation proposes to take up. They describe our intended direction and are not a record of programmes already conducted."
        image="/images/education-awareness.jpg"
      />

      <section className="py-20 sm:py-24">
        <div className="container-site">
          <div className="mb-10 flex justify-center">
            <DemoBadge>Proposed initiative categories, illustrative content</DemoBadge>
          </div>
          {initiatives.length === 0 ? (
            <p className="rounded-3xl border border-dashed p-10 text-center text-muted-foreground">
              Initiatives will be published here soon.
            </p>
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {initiatives.map((item, index) => (
                <Reveal key={item.id} delay={(index % 3) * 90}>
                  <article className="card-soft card-lift group flex h-full flex-col overflow-hidden">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <span className="absolute top-4 left-4 grid h-11 w-11 place-items-center rounded-xl bg-card text-primary shadow-soft">
                        <Icon name={item.icon} />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="text-xl font-semibold text-forest">{item.title}</h2>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActive(item)}
                        aria-label={`Learn more about ${item.title}`}
                        className="mt-5 inline-flex items-center gap-2 self-start text-sm font-semibold text-primary transition-all hover:gap-3 hover:text-forest"
                      >
                        Learn More
                        <Icon name="arrowRight" className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand />

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        title={active?.title ?? "Initiative"}
        size="lg"
        footer={
          <Link to="/contact" className="btn btn-primary btn-sm">
            Ask About This Initiative
          </Link>
        }
      >
        {active ? (
          <div>
            <SafeImage
              src={active.image}
              alt={active.title}
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
            <div className="mt-5">
              <DemoBadge>Proposed initiative</DemoBadge>
            </div>
            <p className="mt-4 font-medium text-forest">{active.description}</p>
            <Paragraphs text={active.details} className="mt-3 text-sm text-muted-foreground" />
          </div>
        ) : null}
      </Modal>
    </>
  );
}
