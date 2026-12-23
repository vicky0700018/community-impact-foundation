import { createFileRoute } from "@tanstack/react-router";

import { DemoBadge, PageHero, Paragraphs, Reveal, SafeImage, SectionHeading } from "@/components/site/primitives";
import {
  CtaBand,
  GalleryGrid,
  ImageNote,
  ProgressBars,
  StatsBand,
  TestimonialCards,
} from "@/components/site/sections";
import { pageHead } from "@/lib/site-head";
import { useSeo, useSite, visible } from "@/lib/site-store";

export const Route = createFileRoute("/impact")({
  head: () => pageHead("impact"),
  component: ImpactPage,
});

function ImpactPage() {
  useSeo("impact");
  const { content } = useSite();
  const sections = visible(content.impactSections);
  const gallery = visible(content.gallery).slice(0, 6);
  const hasProgress = visible(content.progress).length > 0;
  const hasTestimonials = visible(content.testimonials).length > 0;

  return (
    <>
      <PageHero
        eyebrow="Our Impact"
        title="Working Towards Lasting, Shared Progress"
        intro={content.impact.intro}
        image="/images/community-volunteering.jpg"
      />

      <section className="py-20 sm:py-24">
        <div className="container-site space-y-16 sm:space-y-24">
          {sections.map((section, index) => (
            <div key={section.id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={`min-w-0 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="overflow-hidden rounded-[2rem] shadow-elegant">
                  <SafeImage
                    src={section.image}
                    alt={section.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </Reveal>
              <Reveal delay={120} className="min-w-0">
                <span className="font-display text-5xl font-semibold text-gold/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-2 text-3xl leading-tight font-semibold text-forest sm:text-4xl">
                  {section.title}
                </h2>
                <Paragraphs text={section.body} className="mt-4 text-muted-foreground" />
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-24" style={{ backgroundImage: "var(--gradient-soft)" }}>
        <div className="container-site">
          <SectionHeading
            eyebrow="By the Numbers"
            title="How We Plan to Measure Progress"
            intro="We will publish real figures once our programmes are under way."
          />
          <div className="mt-12">
            <StatsBand />
          </div>
          {hasProgress ? (
            <div className="card-soft mx-auto mt-12 max-w-3xl p-7 sm:p-10">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-semibold text-forest">Getting Started: Progress Indicators</h3>
                <DemoBadge>Sample values</DemoBadge>
              </div>
              <ProgressBars />
            </div>
          ) : null}
        </div>
      </section>

      {hasTestimonials ? (
        <section className="py-20 sm:py-24">
          <div className="container-site">
            <SectionHeading eyebrow="Voices" title="What People May Say" />
            <div className="mt-12">
              <TestimonialCards />
            </div>
          </div>
        </section>
      ) : null}

      {gallery.length > 0 ? (
        <section className="pb-4">
          <div className="container-site">
            <SectionHeading eyebrow="Impact Gallery" title="The Themes Behind Our Work" />
            <div className="mt-12">
              <GalleryGrid items={gallery} />
            </div>
            <ImageNote />
          </div>
        </section>
      ) : null}

      <CtaBand />
    </>
  );
}
