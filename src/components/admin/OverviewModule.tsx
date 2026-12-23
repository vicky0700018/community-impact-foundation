import { useState } from "react";

import { Icon } from "@/components/site/icons";
import { Modal } from "@/components/site/primitives";
import { useSite } from "@/lib/site-store";
import type { Enquiry } from "@/lib/site-types";

import { AdminCard, AdminPageHeader, StatCard, formatDateTime, type AdminTab } from "./AdminShared";

export function OverviewModule({ onNavigate }: { onNavigate: (tab: AdminTab) => void }) {
  const { content, update, logActivity } = useSite();
  const [viewing, setViewing] = useState<Enquiry | null>(null);

  const publishedInitiatives = content.initiatives.filter((item) => item.visible).length;
  const publishedGallery = content.gallery.filter((item) => item.visible).length;
  const featuredGallery = content.gallery.filter((item) => item.visible && item.featured).length;
  const unreadEnquiries = content.enquiries.filter((item) => !item.read).length;

  const totalPublished =
    publishedInitiatives +
    publishedGallery +
    content.focusAreas.filter((item) => item.visible).length +
    content.stats.filter((item) => item.visible).length +
    content.directors.filter((item) => item.visible).length +
    content.testimonials.filter((item) => item.visible).length +
    content.values.filter((item) => item.visible).length;

  const totalManageable =
    content.initiatives.length +
    content.gallery.length +
    content.focusAreas.length +
    content.stats.length +
    content.directors.length +
    content.testimonials.length +
    content.values.length;

  const recentEnquiries = content.enquiries.slice(0, 5);
  const recentActivities = (content.activities ?? []).slice(0, 8);

  const openEnquiry = (enquiry: Enquiry) => {
    setViewing(enquiry);
    if (!enquiry.read) {
      update(
        "enquiries",
        content.enquiries.map((item) => (item.id === enquiry.id ? { ...item, read: true } : item)),
      );
      logActivity("Enquiries", "Viewed", `Marked enquiry from ${enquiry.name} as read.`);
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Control Centre"
        title="Dashboard Overview"
        description={`Welcome back, ${content.profile.name}. Monitor enquiries, published website content, and recent updates for ${content.settings.siteName}.`}
        actions={
          <>
            <button
              type="button"
              onClick={() => onNavigate("initiatives")}
              className="btn btn-outline btn-sm"
            >
              <Icon name="plus" className="h-4 w-4" />
              Manage Initiatives
            </button>
            <button
              type="button"
              onClick={() => onNavigate("gallery")}
              className="btn btn-primary btn-sm"
            >
              <Icon name="image" className="h-4 w-4" />
              Manage Gallery
            </button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          label="Total Initiatives"
          value={content.initiatives.length}
          hint={`${publishedInitiatives} published on site`}
          icon="target"
          tone="forest"
        />
        <StatCard
          label="Gallery Images"
          value={content.gallery.length}
          hint={`${publishedGallery} visible • ${featuredGallery} featured`}
          icon="image"
          tone="teal"
        />
        <StatCard
          label="Total Enquiries"
          value={content.enquiries.length}
          hint="Submitted via Contact page"
          icon="inbox"
          tone="forest"
        />
        <StatCard
          label="Unread Enquiries"
          value={unreadEnquiries}
          hint={unreadEnquiries > 0 ? "Needs attention" : "All enquiries read"}
          icon="mail"
          tone={unreadEnquiries > 0 ? "alert" : "teal"}
        />
        <StatCard
          label="Published Content"
          value={`${totalPublished}/${totalManageable}`}
          hint="Active records across modules"
          icon="check"
          tone="gold"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.9fr]">
        <AdminCard
          title="Recent Enquiries"
          subtitle="Latest messages submitted through the public Contact Us form"
          action={
            <button
              type="button"
              onClick={() => onNavigate("enquiries")}
              className="btn btn-outline btn-sm"
            >
              View All ({content.enquiries.length})
            </button>
          }
        >
          {recentEnquiries.length === 0 ? (
            <p className="rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground">
              No enquiries recorded yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead>
                  <tr className="border-b text-xs font-bold tracking-wider text-muted-foreground uppercase">
                    <th className="pb-3 pr-3">Sender</th>
                    <th className="pb-3 pr-3">Subject</th>
                    <th className="pb-3 pr-3">Status</th>
                    <th className="pb-3 pr-3">Date</th>
                    <th className="pb-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {recentEnquiries.map((item) => (
                    <tr key={item.id} className={!item.read ? "bg-secondary/45" : ""}>
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-2">
                          {!item.read ? (
                            <span
                              className="h-2 w-2 shrink-0 rounded-full bg-primary"
                              title="Unread"
                            />
                          ) : null}
                          <div className="min-w-0">
                            <p className="font-semibold text-forest">{item.name}</p>
                            <p className="truncate text-xs text-muted-foreground">{item.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pr-3 text-foreground">{item.subject}</td>
                      <td className="py-3 pr-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            item.status === "Resolved"
                              ? "bg-secondary text-forest"
                              : item.status === "In Progress"
                                ? "bg-gold/25 text-forest"
                                : "bg-primary/15 text-primary"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3 pr-3 text-xs whitespace-nowrap text-muted-foreground">
                        {formatDateTime(item.date)}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => openEnquiry(item)}
                          aria-label={`View enquiry from ${item.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-forest transition-colors hover:border-primary hover:bg-secondary"
                        >
                          <Icon name="eye" className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </AdminCard>

        <AdminCard
          title="Recent Admin Activities"
          subtitle="Changes saved in this browser session and local store"
        >
          {recentActivities.length === 0 ? (
            <p className="rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground">
              No recent activity recorded yet.
            </p>
          ) : (
            <ul className="space-y-3">
              {recentActivities.map((act) => (
                <li
                  key={act.id}
                  className="flex items-start gap-3 rounded-2xl border border-border/70 bg-muted/30 p-3"
                >
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                    <Icon name="activity" className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold tracking-wider text-teal uppercase">
                        {act.section} • {act.action}
                      </span>
                      <span className="text-[0.7rem] text-muted-foreground">
                        {formatDateTime(act.timestamp)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-foreground">{act.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </AdminCard>
      </div>

      <AdminCard
        title="Quick Module Shortcuts"
        subtitle="Jump directly to any section of the website"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              tab: "homepage" as const,
              label: "Homepage Content",
              desc: "Hero, Mission, Vision, CTA",
              icon: "home",
            },
            {
              tab: "about" as const,
              label: "About Us & Values",
              desc: "Story, Approach, Registration",
              icon: "info",
            },
            {
              tab: "impact" as const,
              label: "Impact & Stats",
              desc: "Counters, Progress, Sections",
              icon: "barChart",
            },
            {
              tab: "contact" as const,
              label: "Contact & Socials",
              desc: "Office, Phone, WhatsApp, Map",
              icon: "phone",
            },
          ].map((shortcut) => (
            <button
              key={shortcut.tab}
              type="button"
              onClick={() => onNavigate(shortcut.tab)}
              className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-left transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-secondary/40"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                <Icon name={shortcut.icon} className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-forest">{shortcut.label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{shortcut.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </AdminCard>

      <Modal
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing ? `Enquiry: ${viewing.subject}` : "Enquiry"}
        footer={
          <>
            <button
              type="button"
              onClick={() => setViewing(null)}
              className="btn btn-outline btn-sm"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                setViewing(null);
                onNavigate("enquiries");
              }}
              className="btn btn-primary btn-sm"
            >
              Open Enquiries Manager
            </button>
          </>
        }
      >
        {viewing ? (
          <div className="space-y-4 text-sm">
            <div className="grid gap-3 rounded-2xl bg-secondary/60 p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold tracking-wider text-teal uppercase">Name</p>
                <p className="mt-0.5 font-semibold text-forest">{viewing.name}</p>
              </div>
              <div>
                <p className="text-xs font-bold tracking-wider text-teal uppercase">Date</p>
                <p className="mt-0.5 text-foreground">{formatDateTime(viewing.date)}</p>
              </div>
              <div>
                <p className="text-xs font-bold tracking-wider text-teal uppercase">Email</p>
                <p className="mt-0.5 break-all text-foreground">{viewing.email}</p>
              </div>
              <div>
                <p className="text-xs font-bold tracking-wider text-teal uppercase">Phone</p>
                <p className="mt-0.5 text-foreground">{viewing.phone}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold tracking-wider text-teal uppercase">Message</p>
              <p className="mt-1.5 whitespace-pre-wrap leading-relaxed text-foreground">
                {viewing.message}
              </p>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
