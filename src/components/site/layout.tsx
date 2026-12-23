import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { COPYRIGHT_LINE, CREDIT_LINE } from "@/lib/site-defaults";
import { useSite } from "@/lib/site-store";

import { Icon, LogoMark } from "./icons";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/initiatives", label: "Our Initiatives" },
  { to: "/impact", label: "Our Impact" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact Us" },
] as const;

function Brand({ light = false }: { light?: boolean }) {
  const { content } = useSite();
  return (
    <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={`${content.settings.siteName} home`}>
      <LogoMark className="h-11 w-11 shrink-0 drop-shadow-sm" />
      <span className="min-w-0 leading-tight">
        <span
          className={`block max-w-[13rem] font-display text-[0.95rem] font-semibold sm:max-w-none sm:text-base ${light ? "text-primary-foreground" : "text-forest"}`}
        >
          {content.settings.siteName}
        </span>
        <span
          className={`hidden text-[0.68rem] font-semibold tracking-[0.14em] uppercase sm:block ${light ? "text-gold" : "text-teal"}`}
        >
          {content.settings.tagline}
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-card/90 backdrop-blur-md transition-shadow duration-300 ${scrolled ? "shadow-soft" : "border-transparent"}`}
    >
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4">
        <Brand />
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="relative rounded-full px-3.5 py-2 text-sm font-semibold text-foreground/75 transition-colors hover:text-forest"
              activeProps={{ className: "text-forest bg-secondary" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link to="/contact" className="btn btn-primary btn-sm hidden sm:inline-flex">
            Get Involved
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border text-forest transition-colors hover:bg-secondary xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>
      {open ? (
        <div className="fade-in border-t bg-card xl:hidden">
          <nav className="container-site flex flex-col gap-1 py-4" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-semibold text-foreground/80 transition-colors hover:bg-secondary"
                activeProps={{ className: "bg-secondary text-forest" }}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-primary mt-3">
              Get Involved
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function SocialLinks() {
  const { content } = useSite();
  const { instagram, facebook, linkedin } = content.contact;
  const items = [
    { name: "instagram", label: "Instagram", href: instagram },
    { name: "facebook", label: "Facebook", href: facebook },
    { name: "linkedin", label: "LinkedIn", href: linkedin },
  ];
  return (
    <div className="mt-5">
      <div className="flex gap-2.5">
        {items.map((item) =>
          item.href ? (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="grid h-10 w-10 place-items-center rounded-full bg-primary-foreground/10 text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-gold hover:text-forest"
            >
              <Icon name={item.name} className="h-[1.1rem] w-[1.1rem]" />
            </a>
          ) : (
            <span
              key={item.name}
              title={`${item.label} link not provided`}
              aria-label={`${item.label} link not provided`}
              className="grid h-10 w-10 place-items-center rounded-full bg-primary-foreground/10 text-primary-foreground/45"
            >
              <Icon name={item.name} className="h-[1.1rem] w-[1.1rem]" />
            </span>
          ),
        )}
      </div>
      {items.every((item) => !item.href) ? (
        <p className="mt-2 text-xs text-primary-foreground/55">Social media links not provided yet.</p>
      ) : null}
    </div>
  );
}

export function Footer() {
  const { content } = useSite();
  const { contact, settings } = content;
  const linkClass =
    "text-sm text-primary-foreground/75 transition-colors hover:text-gold";
  return (
    <footer className="text-primary-foreground" style={{ backgroundImage: "var(--gradient-deep)" }}>
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr_0.9fr]">
        <div>
          <Brand light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
            {settings.footerDescription}
          </p>
          <SocialLinks />
        </div>
        <div>
          <h3 className="text-base font-semibold text-gold">Quick Links</h3>
          <ul className="mt-4 space-y-2.5">
            {NAV.slice(0, 5).map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-base font-semibold text-gold">Contact Information</h3>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
            <li className="flex gap-3">
              <Icon name="mapPin" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                <span className="block font-semibold text-primary-foreground">Registered Office</span>
                {contact.address}
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>Phone: {contact.phone || "Not Provided"}</span>
            </li>
            <li className="flex gap-3">
              <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span className="break-all">Email: {contact.email || "Not Provided"}</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-base font-semibold text-gold">Get Involved</h3>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link to="/contact" className={linkClass}>
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/initiatives" className={linkClass}>
                Explore Initiatives
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container-site flex flex-col gap-2 py-6 pb-20 pr-16 text-xs text-primary-foreground/65 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:pb-6 sm:pr-24">
          <p>{COPYRIGHT_LINE}</p>
          <p>{CREDIT_LINE}</p>
          <Link to="/admin/login" className="font-semibold text-primary-foreground/80 underline-offset-4 hover:text-gold hover:underline">
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function FloatingButtons() {
  const { content } = useSite();
  const { contact, settings } = content;
  if (!settings.showFloatingButtons) return null;

  const whatsappDigits = contact.whatsapp.replace(/\D/g, "");
  const buttons = [
    {
      name: "instagram",
      label: "Instagram",
      href: contact.instagram,
      style: {
        backgroundImage:
          "linear-gradient(45deg, oklch(0.8 0.16 80), oklch(0.62 0.24 15) 50%, oklch(0.5 0.25 310))",
      },
    },
    {
      name: "whatsapp",
      label: "WhatsApp",
      href: whatsappDigits ? `https://wa.me/${whatsappDigits}` : "",
      style: { backgroundColor: "oklch(0.72 0.19 150)" },
    },
    {
      name: "phone",
      label: "Call",
      href: contact.phone ? `tel:${contact.phone.replace(/[^\d+]/g, "")}` : "",
      style: { backgroundImage: "var(--gradient-forest)" },
    },
  ];

  const base =
    "group relative grid h-11 w-11 place-items-center rounded-full text-primary-foreground shadow-elegant transition-transform duration-300 hover:-translate-y-1 hover:scale-105 sm:h-12 sm:w-12";
  const tip =
    "pointer-events-none absolute right-full mr-3 rounded-full bg-forest px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-primary-foreground opacity-0 shadow-soft transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100";

  return (
    <div className="fixed right-3 bottom-4 z-40 flex flex-col gap-2.5 sm:right-5 sm:bottom-6 sm:gap-3">
      {buttons.map((button) =>
        button.href ? (
          <a
            key={button.name}
            href={button.href}
            target={button.name === "phone" ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={button.label}
            className={base}
            style={button.style}
          >
            <Icon name={button.name} className="h-5 w-5" />
            <span className={tip}>{button.label}</span>
          </a>
        ) : (
          <Link
            key={button.name}
            to="/contact"
            aria-label={`${button.label} (not set up yet, opens Contact Us)`}
            className={base}
            style={button.style}
          >
            <Icon name={button.name} className="h-5 w-5" />
            <span className={tip}>{button.label}: not provided yet</span>
          </Link>
        ),
      )}
    </div>
  );
}
