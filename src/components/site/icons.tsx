import type { ReactNode } from "react";

const p = (d: string) => <path d={d} />;

const ICONS: Record<string, ReactNode> = {
  menu: p("M4 6h16M4 12h16M4 18h16"),
  x: p("M18 6 6 18M6 6l12 12"),
  arrowRight: p("M5 12h14M12 5l7 7-7 7"),
  arrowUp: p("M12 19V5M5 12l7-7 7 7"),
  arrowDown: p("M12 5v14M19 12l-7 7-7-7"),
  chevronLeft: p("m15 18-6-6 6-6"),
  chevronRight: p("m9 18 6-6-6-6"),
  plus: p("M12 5v14M5 12h14"),
  check: p("M20 6 9 17l-5-5"),
  eye: (
    <>
      {p("M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z")}
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  eyeOff: p(
    "M3 3l18 18M10.6 10.6a3 3 0 0 0 4.2 4.2M9.9 5.2A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7c1.7 0 3.2-.4 4.5-1",
  ),
  pencil: p("M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"),
  trash: p(
    "M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6",
  ),
  phone: p(
    "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z",
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      {p("m22 7-10 6L2 7")}
    </>
  ),
  mapPin: (
    <>
      {p("M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z")}
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  users: (
    <>
      {p("M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2")}
      <circle cx="9" cy="7" r="4" />
      {p("M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75")}
    </>
  ),
  user: (
    <>
      {p("M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2")}
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  book: p(
    "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",
  ),
  heart: p(
    "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
  ),
  leaf: p(
    "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10ZM2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",
  ),
  sprout: p(
    "M7 20h10M10 20c5.5-2.5.8-6.4 3-10M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8zM14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z",
  ),
  graduation: p("M22 10 12 5 2 10l10 5 10-5ZM6 12v5c3 3 9 3 12 0v-5"),
  megaphone: p("m3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6"),
  shield: p("M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"),
  activity: p("M22 12h-4l-3 9L9 3l-3 9H2"),
  star: p("M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"),
  target: (
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  home: p("M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      {p("m21 21-4.3-4.3")}
    </>
  ),
  settings: p("M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4"),
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      {p("m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21")}
    </>
  ),
  layout: (
    <>
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </>
  ),
  barChart: p("M12 20V10M18 20V4M6 20v-4"),
  quote: p("M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"),
  inbox: p(
    "M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
  ),
  logout: p("M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      {p(
        "M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
      )}
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="10" />
      {p("M12 16v-4M12 8h.01")}
    </>
  ),
  upload: p("M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"),
  building: p(
    "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18ZM6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4",
  ),
  file: p("M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v5h6M16 13H8M16 17H8M10 9H8"),
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      {p("M17.5 6.5h.01")}
    </>
  ),
  whatsapp: (
    <>
      {p(
        "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z",
      )}
      {p("M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-1.8-.9-.7.8c-1-.4-1.9-1.300-2.3-2.3l.8-.7L10.500 8.500Z")}
    </>
  ),
  facebook: p("M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"),
  linkedin: (
    <>
      {p("M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z")}
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  refresh: p("M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6"),
  copy: (
    <>
      <rect x="9" y="9" width="13" height="13" rx="2" />
      {p("M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1")}
    </>
  ),
  filter: p("M22 3H2l8 9.46V19l4 2v-8.54L22 3z"),
  externalLink: p("M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"),
  alertCircle: (
    <>
      <circle cx="12" cy="12" r="10" />
      {p("M12 8v4M12 16h.01")}
    </>
  ),
  lock: (
    <>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      {p("M7 11V7a5 5 0 0 1 10 0v4")}
    </>
  ),
  list: p("M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"),
  save: (
    <>
      {p("M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z")}
      {p("M17 21v-8H7v8M7 3v5h8")}
    </>
  ),
};

/** Icons an admin can choose for content cards. */
export const CONTENT_ICONS = [
  "users",
  "book",
  "heart",
  "graduation",
  "shield",
  "activity",
  "leaf",
  "sprout",
  "megaphone",
  "home",
  "star",
  "target",
  "eye",
  "globe",
] as const;

export function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? "h-5 w-5"}
      aria-hidden="true"
    >
      {ICONS[name] ?? ICONS["star"]}
    </svg>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className ?? "h-11 w-11"} aria-hidden="true">
      <defs>
        <linearGradient id="gsdf-logo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--forest)" />
          <stop offset="1" stopColor="var(--teal)" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#gsdf-logo)" />
      <path d="M32 50V30" stroke="var(--cream)" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M32 34c-9 0-14-5-14-13 9 0 14 5 14 13Z" fill="var(--cream)" />
      <path d="M32 28c0-8 5-13 13-13 0 8-5 13-13 13Z" fill="var(--gold)" />
      <path d="M20 50h24" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
