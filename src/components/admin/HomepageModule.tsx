import { useEffect, useState, type FormEvent } from "react";

import { Icon } from "@/components/site/icons";
import { Modal, SafeImage, useToast } from "@/components/site/primitives";
import { uid, useSite } from "@/lib/site-store";
import type { FocusArea, HomeContent } from "@/lib/site-types";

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
  type AdminTab,
} from "./AdminShared";

const PAGE_LINKS = [
  { value: "/about", label: "/about (About Us)" },
  { value: "/initiatives", label: "/initiatives (Our Initiatives)" },
  { value: "/impact", label: "/impact (Our Impact)" },
  { value: "/gallery", label: "/gallery (Gallery)" },
  { value: "/contact", label: "/contact (Contact Us)" },
  { value: "/", label: "/ (Home)" },
];

const EMPTY_FOCUS: Omit<FocusArea, "id"> = {
  title: "",
  description: "",
  image: "/images/community-development.jpg",
  icon: "users",
  visible: true,
};

export function HomepageModule({ onNavigate }: { onNavigate: (tab: AdminTab) => void }) {
  const { content, update, logActivity } = useSite();
  const toast = useToast();

  const [form, setForm] = useState<HomeContent>(content.home);
  const [errors, setErrors] = useState<Partial<Record<keyof HomeContent, string>>>({});

  const [editingFocus, setEditingFocus] = useState<FocusArea | null>(null);
  const [creatingFocus, setCreatingFocus] = useState(false);
  const [viewingFocus, setViewingFocus] = useState<FocusArea | null>(null);
  const [deletingFocus, setDeletingFocus] = useState<FocusArea | null>(null);
  const [focusDraft, setFocusDraft] = useState<Omit<FocusArea, "id">>(EMPTY_FOCUS);
  const [focusErrors, setFocusErrors] = useState<
    Partial<Record<"title" | "description" | "image", string>>
  >({});

  useEffect(() => {
    setForm(content.home);
  }, [content.home]);

  const setField = <K extends keyof HomeContent>(key: K, value: HomeContent[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const saveHomepage = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof HomeContent, string>> = {};
    if (form.heroHeading.trim().length < 5)
      nextErrors.heroHeading = "Hero heading must be at least 5 characters.";
    if (form.heroDescription.trim().length < 10)
      nextErrors.heroDescription = "Hero description is too short.";
    if (!form.heroImage.trim()) nextErrors.heroImage = "Hero banner image is required.";
    if (form.introHeading.trim().length < 3)
      nextErrors.introHeading = "Introduction heading is required.";
    if (form.introBody.trim().length < 15) nextErrors.introBody = "Introduction text is too short.";
    if (form.mission.trim().length < 10) nextErrors.mission = "Mission statement is required.";
    if (form.vision.trim().length < 10) nextErrors.vision = "Vision statement is required.";
    if (form.ctaHeading.trim().length < 3) nextErrors.ctaHeading = "CTA heading is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast("Please fix the highlighted homepage fields.", "error");
      return;
    }
    update("home", form);
    logActivity(
      "Homepage",
      "Updated",
      "Saved hero, introduction, mission/vision, visibility and CTA content.",
    );
    toast("Homepage content updated successfully.");
  };

  const openCreateFocus = () => {
    setFocusDraft(EMPTY_FOCUS);
    setFocusErrors({});
    setCreatingFocus(true);
  };

  const openEditFocus = (item: FocusArea) => {
    setFocusDraft({
      title: item.title,
      description: item.description,
      image: item.image,
      icon: item.icon,
      visible: item.visible,
    });
    setFocusErrors({});
    setEditingFocus(item);
  };

  const saveFocus = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Partial<Record<"title" | "description" | "image", string>> = {};
    if (focusDraft.title.trim().length < 2) nextErrors.title = "Enter a focus area title.";
    if (focusDraft.description.trim().length < 8)
      nextErrors.description = "Enter a brief description.";
    if (!focusDraft.image.trim()) nextErrors.image = "Choose or upload an image.";
    setFocusErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast("Please complete all required focus area fields.", "error");
      return;
    }

    if (creatingFocus) {
      const created: FocusArea = {
        id: uid("fa"),
        title: focusDraft.title.trim(),
        description: focusDraft.description.trim(),
        image: focusDraft.image.trim(),
        icon: focusDraft.icon,
        visible: focusDraft.visible,
      };
      update("focusAreas", [...content.focusAreas, created]);
      logActivity("Homepage", "Created", `Added focus area "${created.title}".`);
      toast("Focus area added.");
      setCreatingFocus(false);
    } else if (editingFocus) {
      const updatedList = content.focusAreas.map((item) =>
        item.id === editingFocus.id
          ? {
              ...item,
              title: focusDraft.title.trim(),
              description: focusDraft.description.trim(),
              image: focusDraft.image.trim(),
              icon: focusDraft.icon,
              visible: focusDraft.visible,
            }
          : item,
      );
      update("focusAreas", updatedList);
      logActivity("Homepage", "Edited", `Updated focus area "${focusDraft.title.trim()}".`);
      toast("Focus area updated.");
      setEditingFocus(null);
    }
  };

  const toggleFocusVisible = (item: FocusArea) => {
    update(
      "focusAreas",
      content.focusAreas.map((entry) =>
        entry.id === item.id ? { ...entry, visible: !entry.visible } : entry,
      ),
    );
    logActivity(
      "Homepage",
      item.visible ? "Unpublished" : "Published",
      `Focus area "${item.title}".`,
    );
    toast(item.visible ? "Focus area hidden from homepage." : "Focus area published.");
  };

  const confirmDeleteFocus = (item: FocusArea) => {
    update(
      "focusAreas",
      content.focusAreas.filter((entry) => entry.id !== item.id),
    );
    logActivity("Homepage", "Deleted", `Removed focus area "${item.title}".`);
    toast("Focus area deleted.");
  };

  const featuredGalleryCount = content.gallery.filter(
    (item) => item.visible && item.featured,
  ).length;
  const visibleStatsCount = content.stats.filter((item) => item.visible).length;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Public Website"
        title="Homepage Management"
        description="Manage hero banner content, foundation introduction, mission & vision, focus areas, section visibility, and CTA blocks."
        actions={
          <button type="submit" form="homepage-form" className="btn btn-primary btn-sm">
            <Icon name="save" className="h-4 w-4" />
            Save Homepage
          </button>
        }
      />

      <form id="homepage-form" onSubmit={saveHomepage} className="space-y-6">
        <AdminCard title="Hero Section" subtitle="Top banner on the homepage">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-forest">Hero Heading</label>
              <input
                type="text"
                value={form.heroHeading}
                onChange={(e) => setField("heroHeading", e.target.value)}
                className={`field mt-1.5 ${errors.heroHeading ? "field-error" : ""}`}
              />
              <FieldError message={errors.heroHeading} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-forest">Hero Description</label>
              <textarea
                rows={3}
                value={form.heroDescription}
                onChange={(e) => setField("heroDescription", e.target.value)}
                className={`field mt-1.5 ${errors.heroDescription ? "field-error" : ""}`}
              />
              <FieldError message={errors.heroDescription} />
            </div>
            <div className="sm:col-span-2">
              <ImagePickerField
                label="Hero Banner Image"
                value={form.heroImage}
                onChange={(next) => setField("heroImage", next)}
                error={errors.heroImage}
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Primary CTA Text</label>
              <input
                type="text"
                value={form.heroPrimaryLabel}
                onChange={(e) => setField("heroPrimaryLabel", e.target.value)}
                className="field mt-1.5"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Primary CTA Link</label>
              <select
                value={form.heroPrimaryLink ?? "/about"}
                onChange={(e) => setField("heroPrimaryLink", e.target.value)}
                className="field mt-1.5"
              >
                {PAGE_LINKS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Secondary CTA Text</label>
              <input
                type="text"
                value={form.heroSecondaryLabel}
                onChange={(e) => setField("heroSecondaryLabel", e.target.value)}
                className="field mt-1.5"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Secondary CTA Link</label>
              <select
                value={form.heroSecondaryLink ?? "/contact"}
                onChange={(e) => setField("heroSecondaryLink", e.target.value)}
                className="field mt-1.5"
              >
                {PAGE_LINKS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </AdminCard>

        <AdminCard
          title="Foundation Introduction & Mission / Vision"
          subtitle="Introductory block and guiding statements"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-forest">Introduction Heading</label>
              <input
                type="text"
                value={form.introHeading}
                onChange={(e) => setField("introHeading", e.target.value)}
                className={`field mt-1.5 ${errors.introHeading ? "field-error" : ""}`}
              />
              <FieldError message={errors.introHeading} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-forest">Introduction Body</label>
              <textarea
                rows={4}
                value={form.introBody}
                onChange={(e) => setField("introBody", e.target.value)}
                className={`field mt-1.5 ${errors.introBody ? "field-error" : ""}`}
              />
              <FieldError message={errors.introBody} />
            </div>
            <div className="sm:col-span-2">
              <ImagePickerField
                label="Introduction Image"
                value={form.introImage}
                onChange={(next) => setField("introImage", next)}
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Our Mission</label>
              <textarea
                rows={3}
                value={form.mission}
                onChange={(e) => setField("mission", e.target.value)}
                className={`field mt-1.5 ${errors.mission ? "field-error" : ""}`}
              />
              <FieldError message={errors.mission} />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Our Vision</label>
              <textarea
                rows={3}
                value={form.vision}
                onChange={(e) => setField("vision", e.target.value)}
                className={`field mt-1.5 ${errors.vision ? "field-error" : ""}`}
              />
              <FieldError message={errors.vision} />
            </div>
          </div>
        </AdminCard>

        <AdminCard
          title="Homepage Sections & CTA Band"
          subtitle="Control featured Impact & Gallery visibility and bottom Call-to-Action"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold text-forest">Focus Section Heading</label>
              <input
                type="text"
                value={form.focusHeading}
                onChange={(e) => setField("focusHeading", e.target.value)}
                className="field mt-1.5"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Focus Section Intro</label>
              <input
                type="text"
                value={form.focusIntro}
                onChange={(e) => setField("focusIntro", e.target.value)}
                className="field mt-1.5"
              />
            </div>
            <ToggleSwitch
              checked={form.showImpact}
              onChange={(next) => setField("showImpact", next)}
              label="Show Impact Counters on Homepage"
              description={`${visibleStatsCount} active statistics. Manage counters in Impact Statistics.`}
            />
            <ToggleSwitch
              checked={form.showGallery}
              onChange={(next) => setField("showGallery", next)}
              label="Show Featured Gallery on Homepage"
              description={`${featuredGalleryCount} featured gallery images (max 6 shown).`}
            />
            <ToggleSwitch
              checked={form.showTestimonials !== false}
              onChange={(next) => setField("showTestimonials", next)}
              label="Show Testimonials on Homepage"
              description={`${content.testimonials.filter((t) => t.visible).length} published testimonials.`}
            />
            <div className="sm:col-span-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate("impact")}
                className="btn btn-outline btn-sm"
              >
                Edit Impact Counters
              </button>
              <button
                type="button"
                onClick={() => onNavigate("gallery")}
                className="btn btn-outline btn-sm"
              >
                Manage Featured Gallery
              </button>
              <button
                type="button"
                onClick={() => onNavigate("initiatives")}
                className="btn btn-outline btn-sm"
              >
                Manage Initiatives
              </button>
              <button
                type="button"
                onClick={() => onNavigate("testimonials")}
                className="btn btn-outline btn-sm"
              >
                Manage Testimonials
              </button>
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-forest">Bottom CTA Heading</label>
              <input
                type="text"
                value={form.ctaHeading}
                onChange={(e) => setField("ctaHeading", e.target.value)}
                className={`field mt-1.5 ${errors.ctaHeading ? "field-error" : ""}`}
              />
              <FieldError message={errors.ctaHeading} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-forest">Bottom CTA Description</label>
              <textarea
                rows={3}
                value={form.ctaBody}
                onChange={(e) => setField("ctaBody", e.target.value)}
                className="field mt-1.5"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">CTA Primary Label</label>
              <input
                type="text"
                value={form.ctaPrimaryLabel}
                onChange={(e) => setField("ctaPrimaryLabel", e.target.value)}
                className="field mt-1.5"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">CTA Primary Link</label>
              <select
                value={form.ctaPrimaryLink ?? "/contact"}
                onChange={(e) => setField("ctaPrimaryLink", e.target.value)}
                className="field mt-1.5"
              >
                {PAGE_LINKS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">CTA Secondary Label</label>
              <input
                type="text"
                value={form.ctaSecondaryLabel}
                onChange={(e) => setField("ctaSecondaryLabel", e.target.value)}
                className="field mt-1.5"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">CTA Secondary Link</label>
              <select
                value={form.ctaSecondaryLink ?? "/initiatives"}
                onChange={(e) => setField("ctaSecondaryLink", e.target.value)}
                className="field mt-1.5"
              >
                {PAGE_LINKS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 flex justify-end border-t border-border/70 pt-5">
            <button type="submit" className="btn btn-primary">
              <Icon name="save" className="h-4 w-4" />
              Save Homepage Changes
            </button>
          </div>
        </AdminCard>
      </form>

      <AdminCard
        title="Homepage Focus Areas"
        subtitle="Cards displayed under 'Our Areas of Focus' on the homepage"
        action={
          <button type="button" onClick={openCreateFocus} className="btn btn-primary btn-sm">
            <Icon name="plus" className="h-4 w-4" />
            Add Focus Area
          </button>
        }
      >
        <div className="space-y-3">
          {content.focusAreas.map((item, idx) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="h-14 w-20 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-forest">{item.title}</p>
                    <StatusBadge active={item.visible} />
                  </div>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
              <ActionButtons
                visible={item.visible}
                onToggleVisible={() => toggleFocusVisible(item)}
                onMoveUp={() => update("focusAreas", moveItem(content.focusAreas, idx, -1))}
                onMoveDown={() => update("focusAreas", moveItem(content.focusAreas, idx, 1))}
                disableUp={idx === 0}
                disableDown={idx === content.focusAreas.length - 1}
                onView={() => setViewingFocus(item)}
                onEdit={() => openEditFocus(item)}
                onDelete={() => setDeletingFocus(item)}
              />
            </div>
          ))}
        </div>
      </AdminCard>

      <Modal
        open={creatingFocus || editingFocus !== null}
        onClose={() => {
          setCreatingFocus(false);
          setEditingFocus(null);
        }}
        title={creatingFocus ? "Add Focus Area" : "Edit Focus Area"}
        footer={
          <>
            <button
              type="button"
              onClick={() => {
                setCreatingFocus(false);
                setEditingFocus(null);
              }}
              className="btn btn-outline btn-sm"
            >
              Cancel
            </button>
            <button type="submit" form="focus-modal-form" className="btn btn-primary btn-sm">
              {creatingFocus ? "Create Focus Area" : "Save Changes"}
            </button>
          </>
        }
      >
        <form id="focus-modal-form" onSubmit={saveFocus} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-forest">Title</label>
            <input
              type="text"
              value={focusDraft.title}
              onChange={(e) => setFocusDraft((prev) => ({ ...prev, title: e.target.value }))}
              className={`field mt-1.5 ${focusErrors.title ? "field-error" : ""}`}
            />
            <FieldError message={focusErrors.title} />
          </div>
          <div>
            <label className="text-sm font-semibold text-forest">Description</label>
            <textarea
              rows={3}
              value={focusDraft.description}
              onChange={(e) => setFocusDraft((prev) => ({ ...prev, description: e.target.value }))}
              className={`field mt-1.5 ${focusErrors.description ? "field-error" : ""}`}
            />
            <FieldError message={focusErrors.description} />
          </div>
          <ImagePickerField
            label="Focus Area Image"
            value={focusDraft.image}
            onChange={(next) => setFocusDraft((prev) => ({ ...prev, image: next }))}
            error={focusErrors.image}
          />
          <IconPickerField
            value={focusDraft.icon}
            onChange={(next) => setFocusDraft((prev) => ({ ...prev, icon: next }))}
          />
          <ToggleSwitch
            checked={focusDraft.visible}
            onChange={(next) => setFocusDraft((prev) => ({ ...prev, visible: next }))}
            label="Publish on Homepage"
          />
        </form>
      </Modal>

      <Modal
        open={viewingFocus !== null}
        onClose={() => setViewingFocus(null)}
        title={viewingFocus?.title ?? "Focus Area"}
      >
        {viewingFocus ? (
          <div className="space-y-4">
            <SafeImage
              src={viewingFocus.image}
              alt={viewingFocus.title}
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
            <div className="flex items-center gap-2">
              <StatusBadge active={viewingFocus.visible} />
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-forest">
                <Icon name={viewingFocus.icon} className="h-3.5 w-3.5" />
                {viewingFocus.icon}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {viewingFocus.description}
            </p>
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={deletingFocus !== null}
        onClose={() => setDeletingFocus(null)}
        onConfirm={() => {
          if (deletingFocus) confirmDeleteFocus(deletingFocus);
        }}
        title="Delete Focus Area"
        message={`Are you sure you want to delete "${deletingFocus?.title ?? ""}"? This cannot be undone.`}
      />
    </div>
  );
}
