import { createFileRoute, Link } from "@tanstack/react-router";

import { Icon } from "@/components/site/icons";
import { DemoBadge, Paragraphs, Reveal, SafeImage, SectionHeading } from "@/components/site/primitives";
import {
  ApproachSteps,
  ContactDetails,
  CtaBand,
  GalleryGrid,
  ImageNote,
  MapEmbed,
  MissionVision,
  StatsBand,
  TestimonialCards,
} from "@/components/site/sections";
import { pageHead } from "@/lib/site-head";
import { useSeo, useSite, visible } from "@/lib/site-store";

export const Route = createFileRoute("/")({
  head: () => pageHead("home"),
  component: HomePage,
});

function HomePage() {
  useSeo("home");
  const { content } = useSite();
  const { home } = content;
  const focusAreas = visible(content.focusAreas);
  const featured = visible(content.gallery)
    .filter((item) => item.featured)
    .slice(0, 6);
  const hasTestimonials = visible(content.testimonials).length > 0;

  return (
    <>
      {/* A. Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden">
        <SafeImage
          src={home.heroImage}
          alt="Villagers gathered in conversation under a tree"
          priority
          className="hero-zoom absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10" style={{ backgroundImage: "var(--gradient-hero)" }} />
        <div className="container-site py-16 sm:py-20">
          <div className="max-w-2xl">
            <span className="hero-rise inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold backdrop-blur-sm">
              <Icon name="shield" className="h-3.5 w-3.5" />
              Registered Section 8 Non-Governmental Organisation
            </span>
            <h1
              className="hero-rise mt-6 text-4xl leading-[1.12] font-semibold text-balance text-primary-foreground sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "120ms" }}
            >
              {home.heroHeading}
            </h1>
            <p
              className="hero-rise mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg"
              style={{ animationDelay: "240ms" }}
            >
              {home.heroDescription}
            </p>
            <div
              className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "360ms" }}
            >
              <Link to={(home.heroPrimaryLink || "/about") as "/about"} className="btn btn-gold">
                {home.heroPrimaryLabel}
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
              <Link to={(home.heroSecondaryLink || "/contact") as "/contact"} className="btn btn-light">
                {home.heroSecondaryLabel}
              </Link>
            </div>
            <dl
              className="hero-rise mt-12 grid max-w-xl grid-cols-1 gap-4 border-t border-primary-foreground/20 pt-6 text-primary-foreground sm:grid-cols-3"
              style={{ animationDelay: "480ms" }}
            >
              {[
                { term: "Incorporated", detail: "18 August 2026" },
                { term: "Registered with", detail: "RoC Pune, Maharashtra" },
                { term: "CIN", detail: "U88900PN2026NPL259304" },
              ].map((fact) => (
                <div key={fact.term}>
                  <dt className="text-[0.68rem] font-semibold tracking-[0.14em] text-gold uppercase">
                    {fact.term}
                  </dt>
                  <dd className="mt-1 text-sm font-medium break-all">{fact.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* B. Introduction */}
      <section className="py-20 sm:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="min-w-0">
            <div className="relative mx-auto max-w-xl pr-4 pb-6 sm:pr-6">
              <div className="absolute right-0 bottom-0 h-[85%] w-[85%] rounded-[2rem] border-2 border-gold/60" />
              <div className="relative overflow-hidden rounded-[2rem] shadow-elegant">
                <SafeImage
                  src={home.introImage}
                  alt="Community workers talking with village residents"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-1 left-4 z-10 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-2xl bg-card px-4 py-3 shadow-elegant sm:left-8">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                  <Icon name="building" />
                </span>
                <span className="text-sm leading-tight">
                  <span className="block font-semibold text-forest">Section 8 Company</span>
                  <span className="text-xs text-muted-foreground">Limited by Guarantee</span>
                </span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120} className="min-w-0">
            <span className="eyebrow">About the Foundation</span>
            <h2 className="mt-3 text-3xl leading-tight font-semibold text-balance text-forest sm:text-4xl">
              {home.introHeading}
            </h2>
            <Paragraphs text={home.introBody} className="mt-5 text-muted-foreground" />
            <Link to="/about" className="btn btn-primary mt-8">
              Read More
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* C. Mission & Vision */}
      <MissionVision />

      {/* D. Areas of Focus */}
      {focusAreas.length > 0 ? (
        <section className="py-20 sm:py-24">
          <div className="container-site">
            <SectionHeading eyebrow="What We Care About" title={home.focusHeading} intro={home.focusIntro} />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {focusAreas.map((area, index) => (
                <Reveal key={area.id} delay={(index % 4) * 90}>
                  <article className="card-soft card-lift group flex h-full flex-col overflow-hidden">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <SafeImage
                        src={area.image}
                        alt={area.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <span className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-xl bg-card text-primary shadow-soft">
                        <Icon name={area.icon} />
                      </span>
                    </div>
                    <div className="flex-1 p-5">
                      <h3 className="text-lg font-semibold text-forest">{area.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {area.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-center gap-4">
              <DemoBadge>Proposed focus areas, illustrative content</DemoBadge>
              <Link to="/initiatives" className="btn btn-outline">
                View Our Initiatives
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {/* E. Approach */}
      <ApproachSteps />

      {/* F. Impact */}
      {home.showImpact ? (
        <section className="py-20 sm:py-24" style={{ backgroundImage: "var(--gradient-soft)" }}>
          <div className="container-site">
            <SectionHeading
              eyebrow="Our Impact"
              title="The Difference We Aim to Make"
              intro="As a newly incorporated foundation, these figures show how our future progress could be presented."
            />
            <div className="mt-12">
              <StatsBand />
            </div>
            <div className="mt-8 text-center">
              <Link to="/impact" className="btn btn-outline">
                Explore Our Impact
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {/* G. Featured Gallery */}
      {home.showGallery && featured.length > 0 ? (
        <section className="py-20 sm:py-24">
          <div className="container-site">
            <SectionHeading
              eyebrow="Featured Gallery"
              title="Moments of Community and Participation"
              intro="Scenes that reflect the themes we care about: community, learning, awareness and volunteering."
            />
            <div className="mt-12">
              <GalleryGrid items={featured} />
            </div>
            <ImageNote />
            <div className="mt-8 text-center">
              <Link to="/gallery" className="btn btn-primary">
                View All Gallery
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {/* G2. Testimonials */}
      {home.showTestimonials !== false && hasTestimonials ? (
        <section className="py-20 sm:py-24" style={{ backgroundImage: "var(--gradient-soft)" }}>
          <div className="container-site">
            <SectionHeading
              eyebrow="Voices"
              title="Community Perspectives"
              intro="Illustrative testimonials demonstrating how feedback from community members, volunteers, and partners can be shared."
            />
            <div className="mt-12">
              <TestimonialCards />
            </div>
          </div>
        </section>
      ) : null}

      {/* H. Get Involved */}
      <CtaBand />

      {/* I. Contact Preview */}
      <section className="pb-20 sm:pb-24">
        <div className="container-site">
          <SectionHeading eyebrow="Find Us" title="Visit or Contact the Foundation" />
          <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="min-w-0">
              <div className="card-soft h-full p-6 sm:p-9">
                <h3 className="text-xl font-semibold text-forest">{content.settings.siteName}</h3>
                <div className="mt-6">
                  <ContactDetails />
                </div>
                <Link to="/contact" className="btn btn-primary mt-8">
                  Contact Us
                </Link>
              </div>
            </Reveal>
            <Reveal delay={120} className="min-w-0">
              <MapEmbed className="h-full min-h-[280px] sm:min-h-[320px]" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
