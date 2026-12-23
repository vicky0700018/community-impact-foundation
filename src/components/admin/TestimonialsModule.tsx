import { useState, type FormEvent } from "react";

import { Icon } from "@/components/site/icons";
import { Modal, useToast } from "@/components/site/primitives";
import { uid, useSite } from "@/lib/site-store";
import type { Testimonial } from "@/lib/site-types";

import {
  ActionButtons,
  AdminCard,
  AdminPageHeader,
  ConfirmDialog,
  FieldError,
  StatusBadge,
  ToggleSwitch,
} from "./AdminShared";

export function TestimonialsModule() {
  const { content, update, logActivity } = useSite();
  const toast = useToast();

  const [modal, setModal] = useState<{ mode: "create" | "edit"; item?: Testimonial } | null>(null);
  const [viewing, setViewing] = useState<Testimonial | null>(null);
  const [deleting, setDeleting] = useState<Testimonial | null>(null);
  const [draft, setDraft] = useState<Omit<Testimonial, "id">>({
    name: "",
    role: "",
    quote: "",
    visible: true,
    isDemo: true,
  });
  const [errors, setErrors] = useState<Partial<Record<"name" | "role" | "quote", string>>>({});

  const openCreate = () => {
    setDraft({ name: "", role: "", quote: "", visible: true, isDemo: true });
    setErrors({});
    setModal({ mode: "create" });
  };

  const openEdit = (item: Testimonial) => {
    setDraft({
      name: item.name,
      role: item.role,
      quote: item.quote,
      visible: item.visible,
      isDemo: item.isDemo !== false,
    });
    setErrors({});
    setModal({ mode: "edit", item });
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    const errs: Partial<Record<"name" | "role" | "quote", string>> = {};
    if (draft.name.trim().length < 2) errs.name = "Name is required.";
    if (draft.role.trim().length < 2) errs.role = "Role or label is required.";
    if (draft.quote.trim().length < 10) errs.quote = "Quote must be at least 10 characters.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast("Please fix the required testimonial fields.", "error");
      return;
    }

    if (modal?.mode === "create") {
      const created: Testimonial = {
        id: uid("test"),
        name: draft.name.trim(),
        role: draft.role.trim(),
        quote: draft.quote.trim(),
        visible: draft.visible,
        isDemo: Boolean(draft.isDemo),
      };
      update("testimonials", [...content.testimonials, created]);
      logActivity("Testimonials", "Created", `Added testimonial from "${created.name}".`);
      toast("Testimonial added.");
    } else if (modal?.item) {
      const targetId = modal.item.id;
      update(
        "testimonials",
        content.testimonials.map((t) =>
          t.id === targetId
            ? {
                ...t,
                name: draft.name.trim(),
                role: draft.role.trim(),
                quote: draft.quote.trim(),
                visible: draft.visible,
                isDemo: Boolean(draft.isDemo),
              }
            : t,
        ),
      );
      logActivity("Testimonials", "Edited", `Updated testimonial from "${draft.name.trim()}".`);
      toast("Testimonial updated.");
    }
    setModal(null);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Community Voices"
        title="Testimonials Management"
        description="Add, edit, publish/unpublish, or remove testimonials shown on the Our Impact page. Sample testimonials are clearly marked as demo content."
        actions={
          <button type="button" onClick={openCreate} className="btn btn-primary btn-sm">
            <Icon name="plus" className="h-4 w-4" />
            Add Testimonial
          </button>
        }
      />

      <AdminCard>
        {content.testimonials.length === 0 ? (
          <p className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">
            No testimonials yet.
          </p>
        ) : (
          <div className="space-y-3">
            {content.testimonials.map((item) => {
              const isDemo = item.isDemo !== false;
              return (
                <article
                  key={item.id}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-forest">{item.name}</h3>
                      <span className="text-xs font-medium text-teal">• {item.role}</span>
                      <StatusBadge active={item.visible} />
                      {isDemo ? (
                        <span className="rounded-full border border-gold/60 bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-forest">
                          Demo Content
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      “{item.quote}”
                    </p>
                  </div>
                  <ActionButtons
                    visible={item.visible}
                    onToggleVisible={() => {
                      update(
                        "testimonials",
                        content.testimonials.map((t) =>
                          t.id === item.id ? { ...t, visible: !t.visible } : t,
                        ),
                      );
                      logActivity(
                        "Testimonials",
                        item.visible ? "Unpublished" : "Published",
                        `Testimonial by "${item.name}".`,
                      );
                      toast(item.visible ? "Testimonial hidden." : "Testimonial published.");
                    }}
                    onView={() => setViewing(item)}
                    onEdit={() => openEdit(item)}
                    onDelete={() => setDeleting(item)}
                  />
                </article>
              );
            })}
          </div>
        )}
      </AdminCard>

      <Modal
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal?.mode === "create" ? "Add Testimonial" : "Edit Testimonial"}
        footer={
          <>
            <button type="button" onClick={() => setModal(null)} className="btn btn-outline btn-sm">
              Cancel
            </button>
            <button type="submit" form="testimonial-form" className="btn btn-primary btn-sm">
              {modal?.mode === "create" ? "Add Testimonial" : "Save Changes"}
            </button>
          </>
        }
      >
        <form id="testimonial-form" onSubmit={save} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold text-forest">Name</label>
              <input
                type="text"
                value={draft.name}
                onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))}
                className={`field mt-1.5 ${errors.name ? "field-error" : ""}`}
              />
              <FieldError message={errors.name} />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Role / Context</label>
              <input
                type="text"
                value={draft.role}
                onChange={(e) => setDraft((p) => ({ ...p, role: e.target.value }))}
                className={`field mt-1.5 ${errors.role ? "field-error" : ""}`}
              />
              <FieldError message={errors.role} />
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold text-forest">Quote</label>
            <textarea
              rows={4}
              value={draft.quote}
              onChange={(e) => setDraft((p) => ({ ...p, quote: e.target.value }))}
              className={`field mt-1.5 ${errors.quote ? "field-error" : ""}`}
            />
            <FieldError message={errors.quote} />
          </div>
          <ToggleSwitch
            checked={draft.isDemo !== false}
            onChange={(next) => setDraft((p) => ({ ...p, isDemo: next }))}
            label="Mark as Demo / Sample Content"
            description="Keep enabled for placeholder testimonials so visitors know it is illustrative."
          />
          <ToggleSwitch
            checked={draft.visible}
            onChange={(next) => setDraft((p) => ({ ...p, visible: next }))}
            label="Publish on Our Impact Page"
          />
        </form>
      </Modal>

      <Modal
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing?.name ?? "Testimonial"}
      >
        {viewing ? (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <StatusBadge active={viewing.visible} />
              {viewing.isDemo !== false ? (
                <span className="rounded-full border border-gold/60 bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-forest">
                  Demo Content
                </span>
              ) : null}
            </div>
            <p className="text-sm font-semibold text-teal">{viewing.role}</p>
            <blockquote className="rounded-2xl bg-secondary/55 p-4 text-sm leading-relaxed text-foreground">
              “{viewing.quote}”
            </blockquote>
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (!deleting) return;
          update(
            "testimonials",
            content.testimonials.filter((t) => t.id !== deleting.id),
          );
          logActivity("Testimonials", "Deleted", `Deleted testimonial by "${deleting.name}".`);
          toast("Testimonial deleted.");
        }}
        title="Delete Testimonial"
        message={`Delete testimonial from "${deleting?.name ?? ""}"?`}
      />
    </div>
  );
}
