import { useState, type FormEvent } from "react";

import { Icon } from "@/components/site/icons";
import { Modal, SafeImage, useToast } from "@/components/site/primitives";
import { uid, useSite } from "@/lib/site-store";
import type { Director } from "@/lib/site-types";

import {
  ActionButtons,
  AdminCard,
  AdminPageHeader,
  ConfirmDialog,
  FieldError,
  ImagePickerField,
  StatusBadge,
  ToggleSwitch,
} from "./AdminShared";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase())
    .filter((_, index, all) => index === 0 || index === all.length - 1)
    .join("");
}

export function DirectorsModule() {
  const { content, update, logActivity } = useSite();
  const toast = useToast();

  const [modal, setModal] = useState<{ mode: "create" | "edit"; item?: Director } | null>(null);
  const [viewing, setViewing] = useState<Director | null>(null);
  const [deleting, setDeleting] = useState<Director | null>(null);
  const [draft, setDraft] = useState<Omit<Director, "id">>({
    name: "",
    role: "Director",
    bio: "",
    image: "",
    visible: true,
  });
  const [errors, setErrors] = useState<Partial<Record<"name" | "role" | "bio", string>>>({});

  const openCreate = () => {
    setDraft({ name: "", role: "Director", bio: "", image: "", visible: true });
    setErrors({});
    setModal({ mode: "create" });
  };

  const openEdit = (item: Director) => {
    setDraft({
      name: item.name,
      role: item.role,
      bio: item.bio,
      image: item.image,
      visible: item.visible,
    });
    setErrors({});
    setModal({ mode: "edit", item });
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    const errs: Partial<Record<"name" | "role" | "bio", string>> = {};
    if (draft.name.trim().length < 2) errs.name = "Director name is required.";
    if (draft.role.trim().length < 2) errs.role = "Role / designation is required.";
    if (draft.bio.trim().length < 8) errs.bio = "Bio must be at least 8 characters.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast("Please fill in all required director fields.", "error");
      return;
    }

    if (modal?.mode === "create") {
      const created: Director = {
        id: uid("dir"),
        name: draft.name.trim(),
        role: draft.role.trim(),
        bio: draft.bio.trim(),
        image: draft.image.trim(),
        visible: draft.visible,
      };
      update("directors", [...content.directors, created]);
      logActivity("Directors", "Created", `Added director "${created.name}".`);
      toast("Director added.");
    } else if (modal?.item) {
      const targetId = modal.item.id;
      update(
        "directors",
        content.directors.map((d) =>
          d.id === targetId
            ? {
                ...d,
                name: draft.name.trim(),
                role: draft.role.trim(),
                bio: draft.bio.trim(),
                image: draft.image.trim(),
                visible: draft.visible,
              }
            : d,
        ),
      );
      logActivity("Directors", "Edited", `Updated director "${draft.name.trim()}".`);
      toast("Director updated.");
    }
    setModal(null);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Leadership"
        title="Directors Management"
        description="Manage Board of Directors profiles displayed on the About Us page. Leave profile photo empty to display an initials placeholder."
        actions={
          <button type="button" onClick={openCreate} className="btn btn-primary btn-sm">
            <Icon name="plus" className="h-4 w-4" />
            Add Director
          </button>
        }
      />

      <AdminCard>
        {content.directors.length === 0 ? (
          <p className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">
            No directors added yet.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {content.directors.map((director) => (
              <article
                key={director.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl text-primary-foreground"
                    style={{ backgroundImage: "var(--gradient-forest)" }}
                  >
                    {director.image ? (
                      <SafeImage
                        src={director.image}
                        alt={director.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-display text-xl font-semibold">
                        {initials(director.name) || "D"}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-forest">{director.name}</h3>
                      <StatusBadge active={director.visible} />
                    </div>
                    <p className="text-xs font-semibold text-teal">{director.role}</p>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {director.bio}
                    </p>
                  </div>
                </div>
                <div className="flex justify-end border-t border-border/70 pt-3">
                  <ActionButtons
                    visible={director.visible}
                    onToggleVisible={() => {
                      update(
                        "directors",
                        content.directors.map((d) =>
                          d.id === director.id ? { ...d, visible: !d.visible } : d,
                        ),
                      );
                      logActivity(
                        "Directors",
                        director.visible ? "Unpublished" : "Published",
                        `Director "${director.name}".`,
                      );
                      toast(director.visible ? "Director hidden." : "Director published.");
                    }}
                    onView={() => setViewing(director)}
                    onEdit={() => openEdit(director)}
                    onDelete={() => setDeleting(director)}
                  />
                </div>
              </article>
            ))}
          </div>
        )}
      </AdminCard>

      <Modal
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal?.mode === "create" ? "Add Director" : "Edit Director"}
        size="lg"
        footer={
          <>
            <button type="button" onClick={() => setModal(null)} className="btn btn-outline btn-sm">
              Cancel
            </button>
            <button type="submit" form="director-form" className="btn btn-primary btn-sm">
              {modal?.mode === "create" ? "Add Director" : "Save Changes"}
            </button>
          </>
        }
      >
        <form id="director-form" onSubmit={save} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold text-forest">Full Name</label>
              <input
                type="text"
                value={draft.name}
                onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))}
                className={`field mt-1.5 ${errors.name ? "field-error" : ""}`}
              />
              <FieldError message={errors.name} />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Role / Designation</label>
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
            <label className="text-sm font-semibold text-forest">Profile Bio</label>
            <textarea
              rows={3}
              value={draft.bio}
              onChange={(e) => setDraft((p) => ({ ...p, bio: e.target.value }))}
              className={`field mt-1.5 ${errors.bio ? "field-error" : ""}`}
            />
            <FieldError message={errors.bio} />
          </div>
          <ImagePickerField
            label="Profile Photo (Optional — leave blank for initials placeholder)"
            value={draft.image}
            onChange={(next) => setDraft((p) => ({ ...p, image: next }))}
            allowEmpty
          />
          <ToggleSwitch
            checked={draft.visible}
            onChange={(next) => setDraft((p) => ({ ...p, visible: next }))}
            label="Publish on About Us Page"
          />
        </form>
      </Modal>

      <Modal
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing?.name ?? "Director"}
      >
        {viewing ? (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div
                className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl text-primary-foreground"
                style={{ backgroundImage: "var(--gradient-forest)" }}
              >
                {viewing.image ? (
                  <SafeImage
                    src={viewing.image}
                    alt={viewing.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="font-display text-2xl font-semibold">
                    {initials(viewing.name) || "D"}
                  </span>
                )}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-forest">{viewing.name}</h3>
                <p className="text-sm font-semibold text-teal">{viewing.role}</p>
                <div className="mt-1">
                  <StatusBadge active={viewing.visible} />
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{viewing.bio}</p>
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (!deleting) return;
          update(
            "directors",
            content.directors.filter((d) => d.id !== deleting.id),
          );
          logActivity("Directors", "Deleted", `Removed director "${deleting.name}".`);
          toast("Director record deleted.");
        }}
        title="Delete Director"
        message={`Remove "${deleting?.name ?? ""}" from Board of Directors?`}
      />
    </div>
  );
}
