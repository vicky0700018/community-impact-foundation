import { useState, type FormEvent } from "react";

import { Icon } from "@/components/site/icons";
import { Modal, Paragraphs, SafeImage, useToast } from "@/components/site/primitives";
import { uid, useSite } from "@/lib/site-store";
import type { Initiative } from "@/lib/site-types";

import {
  ActionButtons,
  AdminCard,
  AdminPageHeader,
  ConfirmDialog,
  FieldError,
  IconPickerField,
  ImagePickerField,
  StatusBadge,
  ToggleSwitch,
  moveItem,
} from "./AdminShared";

const EMPTY_INITIATIVE: Omit<Initiative, "id"> = {
  title: "",
  description: "",
  details: "",
  image: "/images/education-awareness.jpg",
  icon: "book",
  visible: true,
};

export function InitiativesModule() {
  const { content, update, logActivity } = useSite();
  const toast = useToast();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "published" | "hidden">("all");
  const [modal, setModal] = useState<{ mode: "create" | "edit"; item?: Initiative } | null>(null);
  const [viewing, setViewing] = useState<Initiative | null>(null);
  const [deleting, setDeleting] = useState<Initiative | null>(null);
  const [draft, setDraft] = useState<Omit<Initiative, "id">>(EMPTY_INITIATIVE);
  const [errors, setErrors] = useState<
    Partial<Record<"title" | "description" | "details" | "image", string>>
  >({});

  const filtered = content.initiatives.filter((item) => {
    if (filter === "published" && !item.visible) return false;
    if (filter === "hidden" && item.visible) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
  });

  const openCreate = () => {
    setDraft(EMPTY_INITIATIVE);
    setErrors({});
    setModal({ mode: "create" });
  };

  const openEdit = (item: Initiative) => {
    setDraft({
      title: item.title,
      description: item.description,
      details: item.details,
      image: item.image,
      icon: item.icon,
      visible: item.visible,
    });
    setErrors({});
    setModal({ mode: "edit", item });
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Partial<Record<"title" | "description" | "details" | "image", string>> = {};
    if (draft.title.trim().length < 3)
      nextErrors.title = "Initiative title must be at least 3 characters.";
    if (draft.description.trim().length < 10)
      nextErrors.description = "Summary description must be at least 10 characters.";
    if (draft.details.trim().length < 15)
      nextErrors.details = "Detailed description must be at least 15 characters.";
    if (!draft.image.trim()) nextErrors.image = "Please select or upload an image.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast("Please fix the required initiative fields.", "error");
      return;
    }

    if (modal?.mode === "create") {
      const created: Initiative = {
        id: uid("in"),
        title: draft.title.trim(),
        description: draft.description.trim(),
        details: draft.details.trim(),
        image: draft.image.trim(),
        icon: draft.icon,
        visible: draft.visible,
      };
      update("initiatives", [...content.initiatives, created]);
      logActivity("Initiatives", "Created", `Added initiative "${created.title}".`);
      toast("Initiative created.");
    } else if (modal?.item) {
      const targetId = modal.item.id;
      update(
        "initiatives",
        content.initiatives.map((item) =>
          item.id === targetId
            ? {
                ...item,
                title: draft.title.trim(),
                description: draft.description.trim(),
                details: draft.details.trim(),
                image: draft.image.trim(),
                icon: draft.icon,
                visible: draft.visible,
              }
            : item,
        ),
      );
      logActivity("Initiatives", "Edited", `Updated initiative "${draft.title.trim()}".`);
      toast("Initiative updated.");
    }
    setModal(null);
  };

  const toggleVisible = (item: Initiative) => {
    update(
      "initiatives",
      content.initiatives.map((entry) =>
        entry.id === item.id ? { ...entry, visible: !entry.visible } : entry,
      ),
    );
    logActivity(
      "Initiatives",
      item.visible ? "Unpublished" : "Published",
      `Initiative "${item.title}".`,
    );
    toast(item.visible ? "Initiative unpublished." : "Initiative published.");
  };

  const reorder = (id: string, direction: -1 | 1) => {
    const idx = content.initiatives.findIndex((item) => item.id === id);
    if (idx === -1) return;
    update("initiatives", moveItem(content.initiatives, idx, direction));
    logActivity("Initiatives", "Reordered", `Updated display order of initiatives.`);
    toast("Display order updated.");
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Programmes & Themes"
        title="Initiatives Management"
        description="Add, edit, reorder, publish/unpublish, or remove initiative categories shown on the Our Initiatives page."
        actions={
          <button type="button" onClick={openCreate} className="btn btn-primary btn-sm">
            <Icon name="plus" className="h-4 w-4" />
            Add Initiative
          </button>
        }
      />

      <AdminCard>
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-xs">
            <Icon
              name="search"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search initiatives..."
              className="field pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: "all", label: `All (${content.initiatives.length})` },
                {
                  key: "published",
                  label: `Published (${content.initiatives.filter((i) => i.visible).length})`,
                },
                {
                  key: "hidden",
                  label: `Hidden (${content.initiatives.filter((i) => !i.visible).length})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  filter === tab.key
                    ? "border-transparent bg-forest text-primary-foreground"
                    : "border-border bg-card text-foreground/75 hover:border-primary"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">
            No initiatives match your filter.
          </p>
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => {
              const realIdx = content.initiatives.findIndex((x) => x.id === item.id);
              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="h-16 w-24 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-teal">#{realIdx + 1}</span>
                        <h3 className="font-semibold text-forest">{item.title}</h3>
                        <StatusBadge active={item.visible} />
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <ActionButtons
                      visible={item.visible}
                      onToggleVisible={() => toggleVisible(item)}
                      onMoveUp={() => reorder(item.id, -1)}
                      onMoveDown={() => reorder(item.id, 1)}
                      disableUp={realIdx === 0}
                      disableDown={realIdx === content.initiatives.length - 1}
                      onView={() => setViewing(item)}
                      onEdit={() => openEdit(item)}
                      onDelete={() => setDeleting(item)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </AdminCard>

      <Modal
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal?.mode === "create" ? "Add Initiative" : "Edit Initiative"}
        size="lg"
        footer={
          <>
            <button type="button" onClick={() => setModal(null)} className="btn btn-outline btn-sm">
              Cancel
            </button>
            <button type="submit" form="initiative-form" className="btn btn-primary btn-sm">
              {modal?.mode === "create" ? "Create Initiative" : "Save Changes"}
            </button>
          </>
        }
      >
        <form id="initiative-form" onSubmit={save} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-forest">Initiative Title</label>
            <input
              type="text"
              value={draft.title}
              onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
              className={`field mt-1.5 ${errors.title ? "field-error" : ""}`}
            />
            <FieldError message={errors.title} />
          </div>
          <div>
            <label className="text-sm font-semibold text-forest">
              Short Description (Card Summary)
            </label>
            <textarea
              rows={2}
              value={draft.description}
              onChange={(e) => setDraft((p) => ({ ...p, description: e.target.value }))}
              className={`field mt-1.5 ${errors.description ? "field-error" : ""}`}
            />
            <FieldError message={errors.description} />
          </div>
          <div>
            <label className="text-sm font-semibold text-forest">
              Detailed Description (Learn More Modal)
            </label>
            <textarea
              rows={4}
              value={draft.details}
              onChange={(e) => setDraft((p) => ({ ...p, details: e.target.value }))}
              className={`field mt-1.5 ${errors.details ? "field-error" : ""}`}
            />
            <FieldError message={errors.details} />
          </div>
          <ImagePickerField
            label="Initiative Image"
            value={draft.image}
            onChange={(next) => setDraft((p) => ({ ...p, image: next }))}
            error={errors.image}
          />
          <IconPickerField
            value={draft.icon}
            onChange={(next) => setDraft((p) => ({ ...p, icon: next }))}
          />
          <ToggleSwitch
            checked={draft.visible}
            onChange={(next) => setDraft((p) => ({ ...p, visible: next }))}
            label="Publish on Website"
            description="When hidden, this initiative will not appear on the public Initiatives page."
          />
        </form>
      </Modal>

      <Modal
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing?.title ?? "Initiative"}
        size="lg"
      >
        {viewing ? (
          <div className="space-y-4">
            <SafeImage
              src={viewing.image}
              alt={viewing.title}
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
            <div className="flex items-center gap-2">
              <StatusBadge active={viewing.visible} />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-0.5 text-xs font-medium text-forest">
                <Icon name={viewing.icon} className="h-3.5 w-3.5" />
                {viewing.icon}
              </span>
            </div>
            <p className="font-semibold text-forest">{viewing.description}</p>
            <Paragraphs text={viewing.details} className="text-sm text-muted-foreground" />
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (!deleting) return;
          update(
            "initiatives",
            content.initiatives.filter((item) => item.id !== deleting.id),
          );
          logActivity("Initiatives", "Deleted", `Deleted initiative "${deleting.title}".`);
          toast("Initiative deleted.");
        }}
        title="Delete Initiative"
        message={`Are you sure you want to delete "${deleting?.title ?? ""}"? This cannot be undone.`}
      />
    </div>
  );
}
