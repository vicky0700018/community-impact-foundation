import { createFileRoute } from "@tanstack/react-router";

import { Icon } from "@/components/site/icons";
import { PageHero, Paragraphs, Reveal, SafeImage, SectionHeading } from "@/components/site/primitives";
import { ApproachSteps, CtaBand, MissionVision } from "@/components/site/sections";
import { LEGAL_DETAILS } from "@/lib/site-defaults";
import { pageHead } from "@/lib/site-head";
import { useSeo, useSite, visible } from "@/lib/site-store";

export const Route = createFileRoute("/about")({
  head: () => pageHead("about"),
  component: AboutPage,
});

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase())
    .filter((_, index, all) => index === 0 || index === all.length - 1)
    .join("");
}

function AboutPage() {
  useSeo("about");
  const { content } = useSite();
  const { about } = content;
  const values = visible(content.values);
  const directors = visible(content.directors);

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A Foundation Built on Trust and Community"
        intro={about.overview}
        image="/images/community-engagement.jpg"
      />

      <section className="py-20 sm:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="min-w-0">
            <span className="eyebrow">Who We Are</span>
            <h2 className="mt-3 text-3xl leading-tight font-semibold text-forest sm:text-4xl">
              Rooted in Rural Maharashtra
            </h2>
            <Paragraphs text={about.whoWeAre} className="mt-5 text-muted-foreground" />
            <div className="mt-8 rounded-3xl border-l-4 border-gold bg-secondary p-6">
              <h3 className="text-lg font-semibold text-forest">Our Purpose</h3>
              <Paragraphs text={about.purpose} className="mt-2 text-sm text-muted-foreground" />
            </div>
          </Reveal>
          <Reveal delay={120} className="min-w-0">
            <div className="overflow-hidden rounded-[2rem] shadow-elegant">
              <SafeImage
                src={about.image}
                alt="A community gathering in a village courtyard"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <MissionVision />

      {values.length > 0 ? (
        <section className="py-20 sm:py-24">
          <div className="container-site">
            <SectionHeading
              eyebrow="Our Values"
              title="The Principles We Hold Ourselves To"
              intro="These values shape how we plan, decide and work with communities."
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((value, index) => (
                <Reveal key={value.id} delay={(index % 3) * 90}>
                  <article className="card-soft card-lift h-full p-7">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary">
                      <Icon name={value.icon} />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-forest">{value.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ApproachSteps intro={about.approachIntro} />

      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            align="left"
            eyebrow="Legal Registration"
            title="Registered and Accountable"
            intro="Global Social Development Foundation is incorporated under the Companies Act as a Section 8 company. Its corporate details are set out here for transparency."
          />
          <Reveal delay={120} className="min-w-0">
            <dl className="card-soft overflow-hidden">
              {LEGAL_DETAILS.map((row, index) => (
                <div
                  key={row.label}
                  className={`grid gap-1 px-6 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6 ${index % 2 === 1 ? "bg-muted/70" : ""}`}
                >
                  <dt className="text-xs font-bold tracking-wider text-teal uppercase">{row.label}</dt>
                  <dd className="text-sm font-semibold break-words text-forest">{row.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {directors.length > 0 ? (
        <section className="py-20 sm:py-24" style={{ backgroundImage: "var(--gradient-soft)" }}>
          <div className="container-site">
            <SectionHeading eyebrow="Leadership" title="Board of Directors" />
            <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
              {directors.map((director, index) => (
                <Reveal key={director.id} delay={index * 120}>
                  <article className="card-soft card-lift h-full overflow-hidden text-center">
                    <div
                      className="grid aspect-[4/3] place-items-center"
                      style={{ backgroundImage: "var(--gradient-forest)" }}
                    >
                      {director.image ? (
                        <SafeImage
                          src={director.image}
                          alt={director.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="text-primary-foreground">
                          <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border-2 border-gold/70 bg-primary-foreground/10 font-display text-3xl font-semibold">
                            {initials(director.name)}
                          </div>
                          <p className="mt-3 text-xs font-medium text-primary-foreground/70">
                            Photo placeholder
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-forest">{director.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-teal">{director.role}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {director.bio}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand />
    </>
  );
}
