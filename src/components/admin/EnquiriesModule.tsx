import { useState } from "react";

import { Icon } from "@/components/site/icons";
import { Modal, useToast } from "@/components/site/primitives";
import { ENQUIRY_STATUSES } from "@/lib/site-defaults";
import { useSite } from "@/lib/site-store";
import type { Enquiry } from "@/lib/site-types";

import { AdminCard, AdminPageHeader, ConfirmDialog, formatDateTime } from "./AdminShared";

export function EnquiriesModule() {
  const { content, update, logActivity } = useSite();
  const toast = useToast();

  const [search, setSearch] = useState("");
  const [readFilter, setReadFilter] = useState<"all" | "unread" | "read">("all");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [viewing, setViewing] = useState<Enquiry | null>(null);
  const [deleting, setDeleting] = useState<Enquiry | null>(null);

  const filtered = content.enquiries.filter((item) => {
    if (readFilter === "unread" && item.read) return false;
    if (readFilter === "read" && !item.read) return false;
    if (statusFilter !== "All" && item.status !== statusFilter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.subject.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q)
    );
  });

  const unreadCount = content.enquiries.filter((e) => !e.read).length;

  const setReadState = (id: string, read: boolean) => {
    const target = content.enquiries.find((e) => e.id === id);
    update(
      "enquiries",
      content.enquiries.map((e) => (e.id === id ? { ...e, read } : e)),
    );
    if (viewing?.id === id) setViewing((prev) => (prev ? { ...prev, read } : null));
    if (target) {
      logActivity(
        "Enquiries",
        read ? "Marked Read" : "Marked Unread",
        `Enquiry from ${target.name}.`,
      );
    }
    toast(read ? "Marked as read." : "Marked as unread.");
  };

  const setStatus = (id: string, status: string) => {
    const target = content.enquiries.find((e) => e.id === id);
    update(
      "enquiries",
      content.enquiries.map((e) => (e.id === id ? { ...e, status } : e)),
    );
    if (viewing?.id === id) setViewing((prev) => (prev ? { ...prev, status } : null));
    if (target) {
      logActivity("Enquiries", "Status Changed", `Enquiry from ${target.name} -> ${status}.`);
    }
    toast(`Status updated to ${status}.`);
  };

  const openView = (enquiry: Enquiry) => {
    setViewing(enquiry.read ? enquiry : { ...enquiry, read: true });
    if (!enquiry.read) {
      update(
        "enquiries",
        content.enquiries.map((e) => (e.id === enquiry.id ? { ...e, read: true } : e)),
      );
      logActivity("Enquiries", "Opened", `Read enquiry from ${enquiry.name}.`);
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Inbox"
        title="Contact Enquiries"
        description={`Review messages submitted through the public Contact Us form. ${unreadCount} unread enquiry${unreadCount === 1 ? "" : "s"}.`}
      />

      <AdminCard>
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-sm">
            <Icon
              name="search"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, subject or message..."
              className="field pl-10"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: "all", label: `All (${content.enquiries.length})` },
                { key: "unread", label: `Unread (${unreadCount})` },
                { key: "read", label: `Read (${content.enquiries.length - unreadCount})` },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setReadFilter(opt.key)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  readFilter === opt.key
                    ? "border-transparent bg-forest text-primary-foreground"
                    : "border-border bg-card text-foreground/75 hover:border-primary"
                }`}
              >
                {opt.label}
              </button>
            ))}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              className="field w-auto py-1.5 text-xs font-semibold"
            >
              <option value="All">All Statuses</option>
              {ENQUIRY_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">
            No enquiries match your search or filters.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b text-xs font-bold tracking-wider text-muted-foreground uppercase">
                  <th className="pb-3 pr-3">Sender</th>
                  <th className="pb-3 pr-3">Subject & Preview</th>
                  <th className="pb-3 pr-3">Date</th>
                  <th className="pb-3 pr-3">Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {filtered.map((item) => (
                  <tr key={item.id} className={!item.read ? "bg-secondary/45" : ""}>
                    <td className="py-3.5 pr-3">
                      <div className="flex items-start gap-2">
                        {!item.read ? (
                          <span
                            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary"
                            title="Unread"
                          />
                        ) : (
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-transparent" />
                        )}
                        <div>
                          <p className="font-semibold text-forest">{item.name}</p>
                          <p className="text-xs text-muted-foreground">{item.email}</p>
                          <p className="text-xs text-muted-foreground">{item.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="max-w-xs py-3.5 pr-3">
                      <p className="font-semibold text-foreground">{item.subject}</p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                        {item.message}
                      </p>
                    </td>
                    <td className="py-3.5 pr-3 text-xs whitespace-nowrap text-muted-foreground">
                      {formatDateTime(item.date)}
                    </td>
                    <td className="py-3.5 pr-3">
                      <select
                        value={item.status}
                        onChange={(e) => setStatus(item.id, e.target.value)}
                        aria-label={`Change status for ${item.name}`}
                        className="rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-semibold text-forest"
                      >
                        {ENQUIRY_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openView(item)}
                          title="View full enquiry"
                          aria-label={`View enquiry from ${item.name}`}
                          className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-card text-forest transition-colors hover:border-primary hover:bg-secondary"
                        >
                          <Icon name="eye" className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setReadState(item.id, !item.read)}
                          title={item.read ? "Mark as unread" : "Mark as read"}
                          className="rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-semibold text-forest transition-colors hover:border-primary hover:bg-secondary"
                        >
                          {item.read ? "Unread" : "Read"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleting(item)}
                          title="Delete enquiry"
                          aria-label={`Delete enquiry from ${item.name}`}
                          className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-card text-destructive transition-colors hover:border-destructive hover:bg-destructive/10"
                        >
                          <Icon name="trash" className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AdminCard>

      <Modal
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing ? viewing.subject : "Enquiry Details"}
        size="lg"
        footer={
          viewing ? (
            <>
              <button
                type="button"
                onClick={() => setReadState(viewing.id, !viewing.read)}
                className="btn btn-outline btn-sm"
              >
                {viewing.read ? "Mark as Unread" : "Mark as Read"}
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = viewing;
                  setViewing(null);
                  setDeleting(target);
                }}
                className="btn btn-danger btn-sm"
              >
                Delete Enquiry
              </button>
            </>
          ) : undefined
        }
      >
        {viewing ? (
          <div className="space-y-4 text-sm">
            <div className="grid gap-3 rounded-2xl bg-secondary/55 p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold tracking-wider text-teal uppercase">From</p>
                <p className="mt-0.5 font-semibold text-forest">{viewing.name}</p>
              </div>
              <div>
                <p className="text-xs font-bold tracking-wider text-teal uppercase">Received</p>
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
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-muted-foreground">Status:</span>
              <div className="flex gap-2">
                {ENQUIRY_STATUSES.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatus(viewing.id, st)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                      viewing.status === st
                        ? "border-transparent bg-forest text-primary-foreground"
                        : "border-border bg-card text-foreground/75 hover:border-primary"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold tracking-wider text-teal uppercase">Full Message</p>
              <div className="mt-2 rounded-2xl border border-border bg-card p-4 whitespace-pre-wrap leading-relaxed text-foreground">
                {viewing.message}
              </div>
            </div>
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (!deleting) return;
          update(
            "enquiries",
            content.enquiries.filter((e) => e.id !== deleting.id),
          );
          logActivity("Enquiries", "Deleted", `Deleted enquiry from "${deleting.name}".`);
          toast("Enquiry deleted.");
        }}
        title="Delete Enquiry"
        message={`Delete enquiry from "${deleting?.name ?? ""}" (${deleting?.subject ?? ""})?`}
      />
    </div>
  );
}
