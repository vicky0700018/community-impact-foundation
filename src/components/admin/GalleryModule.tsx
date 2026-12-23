import { useState, type FormEvent } from "react";

import { Icon } from "@/components/site/icons";
import { Modal, SafeImage, useToast } from "@/components/site/primitives";
import { GALLERY_CATEGORIES } from "@/lib/site-defaults";
import { uid, useSite } from "@/lib/site-store";
import type { GalleryItem } from "@/lib/site-types";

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

export function GalleryModule() {
  const { content, update, logActivity } = useSite();
  const toast = useToast();

  const categories = Array.from(
    new Set<string>([
      ...(content.galleryCategories ?? GALLERY_CATEGORIES),
      ...content.gallery.map((g) => g.category),
    ]),
  );

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<{ mode: "create" | "edit"; item?: GalleryItem } | null>(null);
  const [viewing, setViewing] = useState<GalleryItem | null>(null);
  const [deleting, setDeleting] = useState<GalleryItem | null>(null);
  const [categoryModal, setCategoryModal] = useState(false);
  const [newCategory, setNewCategory] = useState("");

  const [draft, setDraft] = useState<Omit<GalleryItem, "id">>({
    title: "",
    category: categories[0] ?? "Community Development",
    image: "/images/community-development.jpg",
    featured: false,
    visible: true,
  });
  const [errors, setErrors] = useState<Partial<Record<"title" | "category" | "image", string>>>({});

  const filtered = content.gallery.filter((item) => {
    if (selectedCategory !== "All" && item.category !== selectedCategory) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
  });

  const openCreate = () => {
    setDraft({
      title: "",
      category: categories[0] ?? "Community Development",
      image: "/images/community-development.jpg",
      featured: false,
      visible: true,
    });
    setErrors({});
    setModal({ mode: "create" });
  };

  const openEdit = (item: GalleryItem) => {
    setDraft({
      title: item.title,
      category: item.category,
      image: item.image,
      featured: item.featured,
      visible: item.visible,
    });
    setErrors({});
    setModal({ mode: "edit", item });
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    const errs: Partial<Record<"title" | "category" | "image", string>> = {};
    if (draft.title.trim().length < 2) errs.title = "Image title is required.";
    if (!draft.category.trim()) errs.category = "Select or enter a category.";
    if (!draft.image.trim()) errs.image = "Upload or select an image.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast("Please fill in all required image fields.", "error");
      return;
    }

    if (modal?.mode === "create") {
      const created: GalleryItem = {
        id: uid("gal"),
        title: draft.title.trim(),
        category: draft.category.trim(),
        image: draft.image.trim(),
        featured: draft.featured,
        visible: draft.visible,
      };
      update("gallery", [created, ...content.gallery]);
      logActivity(
        "Gallery",
        "Created",
        `Added gallery image "${created.title}" (${created.category}).`,
      );
      toast("Gallery image added.");
    } else if (modal?.item) {
      const targetId = modal.item.id;
      update(
        "gallery",
        content.gallery.map((g) =>
          g.id === targetId
            ? {
                ...g,
                title: draft.title.trim(),
                category: draft.category.trim(),
                image: draft.image.trim(),
                featured: draft.featured,
                visible: draft.visible,
              }
            : g,
        ),
      );
      logActivity("Gallery", "Edited", `Updated gallery image "${draft.title.trim()}".`);
      toast("Gallery image updated.");
    }
    setModal(null);
  };

  const addCategory = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = newCategory.trim();
    if (trimmed.length < 2) {
      toast("Category name must be at least 2 characters.", "error");
      return;
    }
    if (categories.some((c) => c.toLowerCase() === trimmed.toLowerCase())) {
      toast("Category already exists.", "error");
      return;
    }
    update("galleryCategories", [...categories, trimmed]);
    logActivity("Gallery", "Category Added", `Created category "${trimmed}".`);
    toast(`Category "${trimmed}" added.`);
    setNewCategory("");
  };

  const removeCategory = (cat: string) => {
    const inUse = content.gallery.some((g) => g.category === cat);
    if (inUse) {
      toast("Reassign or delete images in this category first.", "error");
      return;
    }
    update(
      "galleryCategories",
      categories.filter((c) => c !== cat),
    );
    logActivity("Gallery", "Category Removed", `Removed category "${cat}".`);
    toast(`Category "${cat}" removed.`);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Media & Visuals"
        title="Gallery Management"
        description="Upload images, organise categories, mark featured images for the homepage, and publish or hide gallery items."
        actions={
          <>
            <button
              type="button"
              onClick={() => setCategoryModal(true)}
              className="btn btn-outline btn-sm"
            >
              <Icon name="filter" className="h-4 w-4" />
              Categories ({categories.length})
            </button>
            <button type="button" onClick={openCreate} className="btn btn-primary btn-sm">
              <Icon name="plus" className="h-4 w-4" />
              Upload / Add Image
            </button>
          </>
        }
      />

      <AdminCard>
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-xs">
            <Icon
              name="search"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search image title or category..."
              className="field pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === cat
                    ? "border-transparent bg-forest text-primary-foreground"
                    : "border-border bg-card text-foreground/75 hover:border-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">
            No gallery images match your filter.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
              >
                <div className="relative aspect-[4/3] bg-secondary">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <StatusBadge active={item.visible} />
                    {item.featured ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-0.5 text-xs font-semibold text-forest">
                        <Icon name="star" className="h-3 w-3" />
                        Featured
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-xs font-bold tracking-wider text-teal uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-1 flex-1 font-semibold text-forest">{item.title}</h3>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        update(
                          "gallery",
                          content.gallery.map((g) =>
                            g.id === item.id ? { ...g, featured: !g.featured } : g,
                          ),
                        );
                        logActivity(
                          "Gallery",
                          item.featured ? "Unfeatured" : "Featured",
                          `Image "${item.title}".`,
                        );
                        toast(
                          item.featured
                            ? "Removed from Homepage Featured."
                            : "Marked Featured on Homepage.",
                        );
                      }}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                        item.featured
                          ? "border-gold bg-gold/20 text-forest"
                          : "border-border bg-card text-muted-foreground hover:border-gold hover:text-forest"
                      }`}
                    >
                      {item.featured ? "★ Featured" : "☆ Feature"}
                    </button>
                    <ActionButtons
                      visible={item.visible}
                      onToggleVisible={() => {
                        update(
                          "gallery",
                          content.gallery.map((g) =>
                            g.id === item.id ? { ...g, visible: !g.visible } : g,
                          ),
                        );
                        logActivity(
                          "Gallery",
                          item.visible ? "Unpublished" : "Published",
                          `Image "${item.title}".`,
                        );
                        toast(item.visible ? "Image hidden." : "Image published.");
                      }}
                      onView={() => setViewing(item)}
                      onEdit={() => openEdit(item)}
                      onDelete={() => setDeleting(item)}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </AdminCard>

      {/* Create / Edit Image Modal */}
      <Modal
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal?.mode === "create" ? "Upload / Add Gallery Image" : "Edit Gallery Image"}
        size="lg"
        footer={
          <>
            <button type="button" onClick={() => setModal(null)} className="btn btn-outline btn-sm">
              Cancel
            </button>
            <button type="submit" form="gallery-form" className="btn btn-primary btn-sm">
              {modal?.mode === "create" ? "Add to Gallery" : "Save Changes"}
            </button>
          </>
        }
      >
        <form id="gallery-form" onSubmit={save} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-forest">Image Title</label>
            <input
              type="text"
              value={draft.title}
              onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
              className={`field mt-1.5 ${errors.title ? "field-error" : ""}`}
            />
            <FieldError message={errors.title} />
          </div>
          <div>
            <label className="text-sm font-semibold text-forest">Category</label>
            <select
              value={draft.category}
              onChange={(e) => setDraft((p) => ({ ...p, category: e.target.value }))}
              className={`field mt-1.5 ${errors.category ? "field-error" : ""}`}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <FieldError message={errors.category} />
          </div>
          <ImagePickerField
            label="Image File or Asset"
            value={draft.image}
            onChange={(next) => setDraft((p) => ({ ...p, image: next }))}
            error={errors.image}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <ToggleSwitch
              checked={draft.featured}
              onChange={(next) => setDraft((p) => ({ ...p, featured: next }))}
              label="Feature on Homepage"
              description="Up to 6 featured images appear on Home."
            />
            <ToggleSwitch
              checked={draft.visible}
              onChange={(next) => setDraft((p) => ({ ...p, visible: next }))}
              label="Publish in Gallery"
              description="Visible to public visitors."
            />
          </div>
        </form>
      </Modal>

      {/* Preview Modal */}
      <Modal
        open={viewing !== null}
        onClose={() => setViewing(null)}
        title={viewing?.title ?? "Image Preview"}
        size="lg"
      >
        {viewing ? (
          <div className="space-y-4">
            <SafeImage
              src={viewing.image}
              alt={viewing.title}
              className="max-h-[60vh] w-full rounded-2xl object-contain bg-secondary"
            />
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-teal">
                {viewing.category}
              </span>
              <StatusBadge active={viewing.visible} />
              {viewing.featured ? (
                <span className="rounded-full bg-gold/25 px-3 py-1 text-xs font-semibold text-forest">
                  Featured on Homepage
                </span>
              ) : null}
            </div>
          </div>
        ) : null}
      </Modal>

      {/* Categories Modal */}
      <Modal
        open={categoryModal}
        onClose={() => setCategoryModal(false)}
        title="Manage Gallery Categories"
      >
        <div className="space-y-4">
          <form onSubmit={addCategory} className="flex gap-2">
            <input
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="New category name..."
              className="field flex-1"
            />
            <button type="submit" className="btn btn-primary btn-sm shrink-0">
              Add
            </button>
          </form>
          <ul className="divide-y divide-border rounded-2xl border border-border">
            {categories.map((cat) => {
              const count = content.gallery.filter((g) => g.category === cat).length;
              return (
                <li key={cat} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                  <div>
                    <span className="font-semibold text-forest">{cat}</span>
                    <span className="ml-2 text-xs text-muted-foreground">({count} images)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCategory(cat)}
                    disabled={count > 0}
                    title={
                      count > 0 ? "Cannot remove category while images use it" : "Remove category"
                    }
                    className="rounded-lg p-1.5 text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-30"
                  >
                    <Icon name="trash" className="h-4 w-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </Modal>

      <ConfirmDialog
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (!deleting) return;
          update(
            "gallery",
            content.gallery.filter((g) => g.id !== deleting.id),
          );
          logActivity("Gallery", "Deleted", `Deleted gallery image "${deleting.title}".`);
          toast("Gallery image deleted.");
        }}
        title="Delete Gallery Image"
        message={`Delete "${deleting?.title ?? ""}" from the gallery?`}
      />
    </div>
  );
}
