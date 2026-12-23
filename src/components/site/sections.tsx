import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { useSite, visible } from "@/lib/site-store";
import type { GalleryItem } from "@/lib/site-types";

import { Icon } from "./icons";
import { Counter, DemoBadge, Reveal, SafeImage, SectionHeading } from "./primitives";

export function MissionVision() {
  const { content } = useSite();
  const cards = [
    { title: "Our Mission", icon: "target", text: content.home.mission },
    { title: "Our Vision", icon: "eye", text: content.home.vision },
  ];
  return (
    <section className="py-20 sm:py-24" style={{ backgroundImage: "var(--gradient-soft)" }}>
      <div className="container-site">
        <SectionHeading eyebrow="Mission & Vision" title="What Guides Our Work" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 120}>
              <article className="card-soft card-lift relative h-full overflow-hidden p-8 sm:p-10">
                <div
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundImage: "var(--gradient-forest)" }}
                />
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary text-primary">
                  <Icon name={card.icon} className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-forest">{card.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{card.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ApproachSteps({ intro }: { intro?: string }) {
  const { content } = useSite();
  const steps = visible(content.approachSteps);
  if (steps.length === 0) return null;
  return (
    <section className="relative overflow-hidden py-20 text-primary-foreground sm:py-24" style={{ backgroundImage: "var(--gradient-deep)" }}>
      <div className="container-site">
        <SectionHeading
          eyebrow="Our Approach"
          title="How We Intend to Work"
          intro={intro ?? "A simple, community-first way of working, from listening to lasting development."}
          light
        />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.id}>
              <Reveal delay={index * 110} className="h-full">
                <div className="relative h-full rounded-3xl border border-primary-foreground/15 bg-primary-foreground/[0.06] p-7 backdrop-blur-sm transition-colors duration-300 hover:bg-primary-foreground/[0.11]">
                  <span className="font-display text-4xl font-semibold text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function StatsBand() {
  const { content } = useSite();
  const stats = visible(content.stats);
  if (stats.length === 0) return null;
  return (
    <div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal key={stat.id} delay={index * 90}>
            <div className="card-soft h-full p-5 text-center sm:p-8">
              <p className="font-display text-3xl font-semibold text-primary sm:text-5xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-xs font-medium text-muted-foreground sm:text-sm">{stat.label}</p>
              {stat.verified ? (
                <span className="mt-2 inline-block rounded-full bg-secondary px-2.5 py-0.5 text-[0.65rem] font-semibold tracking-wider text-primary uppercase">
                  Verified
                </span>
              ) : null}
            </div>
          </Reveal>
        ))}
      </div>
      {content.settings.showDemoLabels ? (
        <p className="mt-5 text-center text-sm text-muted-foreground">{content.impact.statsNote}</p>
      ) : null}
    </div>
  );
}

export function ProgressBars() {
  const { content } = useSite();
  const items = visible(content.progress);
  if (items.length === 0) return null;
  return (
    <div className="space-y-6">
      {items.map((item) => {
        const percent = Math.max(0, Math.min(100, Number(item.percent) || 0));
        return (
          <Reveal key={item.id}>
            <div className="flex items-baseline justify-between gap-4 text-sm font-semibold text-forest">
              <span className="flex items-center gap-2">
                <span>{item.label}</span>
                {item.verified ? (
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-[0.65rem] font-semibold tracking-wider text-primary uppercase">
                    Verified
                  </span>
                ) : null}
              </span>
              <span className="tabular-nums text-teal">{percent}%</span>
            </div>
            <div
              className="mt-2 h-2.5 overflow-hidden rounded-full bg-secondary"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={item.label}
            >
              <div
                className="h-full rounded-full transition-[width] duration-1000 ease-out"
                style={{ width: `${percent}%`, backgroundImage: "var(--gradient-forest)" }}
              />
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

export function TestimonialCards() {
  const { content } = useSite();
  const items = visible(content.testimonials);
  if (items.length === 0) return null;
  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <Reveal key={item.id} delay={(index % 3) * 100}>
            <figure className="card-soft card-lift flex h-full flex-col p-7">
              <div className="flex items-center justify-between gap-2">
                <Icon name="quote" className="h-8 w-8 text-gold" />
                {item.isDemo !== false && content.settings.showDemoLabels ? (
                  <span className="rounded-full border border-gold/60 bg-gold/15 px-2.5 py-0.5 text-[0.68rem] font-semibold text-forest">
                    Sample
                  </span>
                ) : null}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t pt-4">
                <p className="font-semibold text-forest">{item.name}</p>
                <p className="text-xs font-medium text-teal">{item.role}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      {content.settings.showDemoLabels ? (
        <p className="mt-5 text-center text-sm text-muted-foreground">
          {content.impact.testimonialsNote}
        </p>
      ) : null}
    </div>
  );
}

function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onIndex: (next: number) => void;
}) {
  const item = items[index];
  const go = useCallback(
    (step: number) => onIndex((index + step + items.length) % items.length),
    [index, items.length, onIndex],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [go, onClose]);

  if (!item || typeof document === "undefined") return null;
  const arrow =
    "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-foreground/15 text-primary-foreground transition-colors hover:bg-gold hover:text-forest sm:h-11 sm:w-11";

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${item.title}`}
      className="fade-in fixed inset-0 z-[100] flex flex-col bg-forest/95 backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 text-primary-foreground sm:px-8">
        <p className="text-sm font-medium text-primary-foreground/75">
          {index + 1} / {items.length}
        </p>
        <button type="button" onClick={onClose} aria-label="Close image viewer" className={arrow}>
          <Icon name="x" />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center gap-2 px-2 sm:gap-6 sm:px-8">
        <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={arrow}>
          <Icon name="chevronLeft" />
        </button>
        <SafeImage
          key={item.id}
          src={item.image}
          alt={item.title}
          priority
          className="pop-in max-h-full min-w-0 max-w-full rounded-2xl object-contain shadow-elegant"
        />
        <button type="button" onClick={() => go(1)} aria-label="Next image" className={arrow}>
          <Icon name="chevronRight" />
        </button>
      </div>
      <div className="px-4 py-5 text-center text-primary-foreground">
        <p className="font-display text-lg font-semibold">{item.title}</p>
        <p className="text-sm text-gold">{item.category}</p>
      </div>
    </div>,
    document.body,
  );
}

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);
  if (items.length === 0) {
    return (
      <p className="rounded-3xl border border-dashed p-10 text-center text-muted-foreground">
        No images to show in this category yet.
      </p>
    );
  }
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {items.map((item, itemIndex) => (
          <Reveal key={item.id} delay={(itemIndex % 3) * 80}>
            <button
              type="button"
              onClick={() => setIndex(itemIndex)}
              aria-label={`Open image: ${item.title}`}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-secondary shadow-soft sm:rounded-3xl"
            >
              <SafeImage
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <span className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-forest/85 via-forest/15 to-transparent p-3 text-left opacity-100 transition-opacity duration-300 sm:p-5 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
                <span className="truncate text-[0.65rem] font-semibold tracking-wider text-gold uppercase sm:text-xs">
                  {item.category}
                </span>
                <span className="mt-0.5 line-clamp-2 text-xs font-semibold text-primary-foreground sm:text-base">
                  {item.title}
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      {index !== null ? (
        <Lightbox items={items} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
      ) : null}
    </>
  );
}

export function ImageNote() {
  return (
    <div className="mt-6 flex justify-center">
      <DemoBadge>Illustrative images, not photographs of Foundation events</DemoBadge>
    </div>
  );
}

export function ContactDetails() {
  const { content } = useSite();
  const { contact } = content;
  const rows = [
    { icon: "mapPin", label: "Registered Office", value: contact.address },
    { icon: "phone", label: "Phone", value: contact.phone || "Not Provided" },
    { icon: "mail", label: "Email", value: contact.email || "Not Provided" },
  ];
  return (
    <ul className="space-y-5">
      {rows.map((row) => (
        <li key={row.label} className="flex gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-secondary text-primary">
            <Icon name={row.icon} />
          </span>
          <span className="min-w-0">
            <span className="block text-xs font-bold tracking-wider text-teal uppercase">
              {row.label}
            </span>
            <span className="mt-1 block text-sm leading-relaxed break-words text-foreground">
              {row.value}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function MapEmbed({ className = "" }: { className?: string }) {
  const { content } = useSite();
  const query = content.contact.mapQuery || content.contact.address;
  return (
    <div className={`overflow-hidden rounded-3xl border bg-secondary shadow-soft ${className}`}>
      <iframe
        title="Map showing the registered office location"
        src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full min-h-[280px] w-full border-0 sm:min-h-[320px]"
      />
    </div>
  );
}

export function CtaBand() {
  const { content } = useSite();
  const { home } = content;
  return (
    <section className="py-20 sm:py-24">
      <div className="container-site">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-[2rem] px-6 py-14 text-center text-primary-foreground shadow-elegant sm:px-14 sm:py-20"
            style={{ backgroundImage: "var(--gradient-forest)" }}
          >
            <div className="absolute -top-24 -right-16 h-64 w-64 rounded-full bg-gold/25 blur-3xl" />
            <div className="absolute -bottom-28 -left-10 h-64 w-64 rounded-full bg-primary-foreground/10 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl leading-tight font-semibold text-balance sm:text-4xl">
                {home.ctaHeading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-primary-foreground/85">
                {home.ctaBody}
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Link to={(home.ctaPrimaryLink || "/contact") as "/contact"} className="btn btn-gold">
                  {home.ctaPrimaryLabel}
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
                <Link to={(home.ctaSecondaryLink || "/initiatives") as "/initiatives"} className="btn btn-light">
                  {home.ctaSecondaryLabel}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
