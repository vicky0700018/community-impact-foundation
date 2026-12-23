import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";

import { Icon, LogoMark } from "@/components/site/icons";
import { useSite } from "@/lib/site-store";

import { ConfirmDialog, type AdminTab } from "./AdminShared";

type NavItem = {
  id: AdminTab;
  label: string;
  icon: string;
  badge?: number | undefined;
};

export function AdminLayout({
  activeTab,
  onSelectTab,
  onLogout,
  children,
}: {
  activeTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  onLogout: () => void;
  children: ReactNode;
}) {
  const { content } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutConfirm, setLogoutConfirm] = useState(false);

  const unreadEnquiries = content.enquiries.filter((e) => !e.read).length;

  const navItems: NavItem[] = [
    { id: "overview", label: "Dashboard Overview", icon: "layout" },
    { id: "homepage", label: "Homepage Management", icon: "home" },
    { id: "about", label: "About Us Management", icon: "info" },
    { id: "initiatives", label: "Initiatives Management", icon: "target" },
    { id: "impact", label: "Impact Statistics", icon: "barChart" },
    { id: "gallery", label: "Gallery Management", icon: "image" },
    { id: "directors", label: "Directors Management", icon: "users" },
    { id: "testimonials", label: "Testimonials Management", icon: "quote" },
    { id: "contact", label: "Contact Information", icon: "phone" },
    {
      id: "enquiries",
      label: "Contact Enquiries",
      icon: "inbox",
      badge: unreadEnquiries > 0 ? unreadEnquiries : undefined,
    },
    { id: "seo", label: "SEO Management", icon: "globe" },
    { id: "settings", label: "Website Settings", icon: "settings" },
    { id: "profile", label: "Admin Profile", icon: "user" },
  ];

  const handleSelect = (tab: AdminTab) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  const sidebarContent = (
    <div
      className="flex h-full flex-col text-sidebar-foreground"
      style={{ backgroundImage: "var(--gradient-deep)" }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-sidebar-border px-5 py-5">
        <div className="flex min-w-0 items-center gap-3">
          <LogoMark className="h-10 w-10 shrink-0" />
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-semibold text-primary-foreground">
              Admin Panel
            </p>
            <p className="truncate text-[0.68rem] font-semibold tracking-wider text-gold uppercase">
              GSDF Foundation
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close sidebar"
          className="grid h-9 w-9 place-items-center rounded-full text-primary-foreground/80 hover:bg-primary-foreground/10 lg:hidden"
        >
          <Icon name="x" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Admin Modules">
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              aria-current={active ? "page" : undefined}
              className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-all ${
                active
                  ? "bg-gold text-forest shadow-soft"
                  : "text-primary-foreground/85 hover:bg-primary-foreground/10 hover:text-primary-foreground"
              }`}
            >
              <span className="flex min-w-0 items-center gap-3">
                <Icon
                  name={item.icon}
                  className={`h-4 w-4 shrink-0 ${active ? "text-forest" : "text-gold"}`}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge !== undefined ? (
                <span
                  className={`rounded-full px-2 py-0.5 text-[0.7rem] font-bold tabular-nums ${
                    active ? "bg-forest text-gold" : "bg-gold text-forest"
                  }`}
                >
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}

        <div className="pt-2">
          <button
            type="button"
            onClick={() => setLogoutConfirm(true)}
            className="flex w-full items-center gap-3 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 px-3.5 py-2.5 text-left text-sm font-semibold text-primary-foreground/90 transition-colors hover:bg-destructive hover:text-destructive-foreground"
          >
            <Icon name="logout" className="h-4 w-4 shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      <div className="border-t border-sidebar-border px-4 py-4">
        <Link
          to="/"
          className="flex items-center justify-center gap-2 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-2.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-gold hover:text-forest"
        >
          <Icon name="externalLink" className="h-3.5 w-3.5" />
          View Public Website
        </Link>
      </div>
    </div>
  );

  const activeLabel = navItems.find((n) => n.id === activeTab)?.label ?? "Dashboard";

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden w-72 shrink-0 lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close menu backdrop"
            onClick={() => setMobileOpen(false)}
            className="fade-in fixed inset-0 bg-forest/65 backdrop-blur-sm"
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] shadow-elegant">
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-card/90 px-4 backdrop-blur-md sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open admin navigation"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border text-forest hover:bg-secondary lg:hidden"
            >
              <Icon name="menu" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold tracking-wider text-teal uppercase">
                {content.settings.siteName}
              </p>
              <p className="truncate text-sm font-semibold text-forest">{activeLabel}</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <Link to="/" className="btn btn-outline btn-sm hidden sm:inline-flex">
              <Icon name="externalLink" className="h-3.5 w-3.5" />
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => handleSelect("profile")}
              className="flex items-center gap-2.5 rounded-full border border-border bg-secondary/50 py-1 pr-3 pl-1.5 text-left transition-colors hover:border-primary"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-forest text-xs font-semibold text-gold">
                {content.profile.name.charAt(0).toUpperCase() || "A"}
              </span>
              <span className="hidden text-xs leading-tight md:block">
                <span className="block font-semibold text-forest">{content.profile.name}</span>
                <span className="text-muted-foreground">{content.profile.role}</span>
              </span>
            </button>
          </div>
        </header>

        <div className="flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </div>
      </div>

      <ConfirmDialog
        open={logoutConfirm}
        onClose={() => setLogoutConfirm(false)}
        onConfirm={onLogout}
        title="Logout of Admin Panel"
        message="Are you sure you want to sign out? You will be redirected to the Admin Login page."
        confirmLabel="Logout"
      />
    </div>
  );
}
