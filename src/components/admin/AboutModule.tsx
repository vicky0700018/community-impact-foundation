import { useEffect, useState, type FormEvent } from "react";

import { Icon } from "@/components/site/icons";
import { Modal, useToast } from "@/components/site/primitives";
import { LEGAL_DETAILS } from "@/lib/site-defaults";
import { uid, useSite } from "@/lib/site-store";
import type { AboutContent, ApproachStep, ValueItem } from "@/lib/site-types";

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

export function AboutModule({ onNavigate }: { onNavigate: (tab: AdminTab) => void }) {
  const { content, update, logActivity } = useSite();
  const toast = useToast();

  const [form, setForm] = useState<AboutContent & { mission: string; vision: string }>({
    ...content.about,
    mission: content.home.mission,
    vision: content.home.vision,
  });
  const [errors, setErrors] = useState<
    Partial<Record<"overview" | "whoWeAre" | "purpose" | "mission" | "vision", string>>
  >({});

  // Core Values modal states
  const [valueModal, setValueModal] = useState<{
    mode: "create" | "edit";
    item?: ValueItem;
  } | null>(null);
  const [viewingValue, setViewingValue] = useState<ValueItem | null>(null);
  const [deletingValue, setDeletingValue] = useState<ValueItem | null>(null);
  const [valueDraft, setValueDraft] = useState<Omit<ValueItem, "id">>({
    title: "",
    description: "",
    icon: "heart",
    visible: true,
  });
  const [valueErrors, setValueErrors] = useState<Partial<Record<"title" | "description", string>>>(
    {},
  );

  // Approach Steps modal states
  const [stepModal, setStepModal] = useState<{
    mode: "create" | "edit";
    item?: ApproachStep;
  } | null>(null);
  const [viewingStep, setViewingStep] = useState<ApproachStep | null>(null);
  const [deletingStep, setDeletingStep] = useState<ApproachStep | null>(null);
  const [stepDraft, setStepDraft] = useState<Omit<ApproachStep, "id">>({
    title: "",
    description: "",
    visible: true,
  });
  const [stepErrors, setStepErrors] = useState<Partial<Record<"title" | "description", string>>>(
    {},
  );

  useEffect(() => {
    setForm({
      ...content.about,
      mission: content.home.mission,
      vision: content.home.vision,
    });
  }, [content.about, content.home.mission, content.home.vision]);

  const saveAbout = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Partial<
      Record<"overview" | "whoWeAre" | "purpose" | "mission" | "vision", string>
    > = {};
    if (form.overview.trim().length < 15) nextErrors.overview = "Foundation overview is required.";
    if (form.whoWeAre.trim().length < 15) nextErrors.whoWeAre = "Who We Are text is required.";
    if (form.purpose.trim().length < 15) nextErrors.purpose = "Our Purpose text is required.";
    if (form.mission.trim().length < 10) nextErrors.mission = "Mission statement is required.";
    if (form.vision.trim().length < 10) nextErrors.vision = "Vision statement is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast("Please fill in all required About Us fields.", "error");
      return;
    }

    update("about", {
      overview: form.overview.trim(),
      whoWeAre: form.whoWeAre.trim(),
      purpose: form.purpose.trim(),
      approachIntro: form.approachIntro.trim(),
      image: form.image.trim(),
    });
    update("home", {
      ...content.home,
      mission: form.mission.trim(),
      vision: form.vision.trim(),
    });
    logActivity(
      "About Us",
      "Updated",
      "Saved foundation overview, purpose, mission, vision and image.",
    );
    toast("About Us content updated.");
  };

  const openValueModal = (mode: "create" | "edit", item?: ValueItem) => {
    setValueErrors({});
    if (mode === "edit" && item) {
      setValueDraft({
        title: item.title,
        description: item.description,
        icon: item.icon,
        visible: item.visible,
      });
      setValueModal({ mode, item });
    } else {
      setValueDraft({ title: "", description: "", icon: "heart", visible: true });
      setValueModal({ mode: "create" });
    }
  };

  const saveValue = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Partial<Record<"title" | "description", string>> = {};
    if (valueDraft.title.trim().length < 2) nextErrors.title = "Value title is required.";
    if (valueDraft.description.trim().length < 8)
      nextErrors.description = "Description must be at least 8 characters.";
    setValueErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (valueModal?.mode === "create") {
      const created: ValueItem = {
        id: uid("val"),
        title: valueDraft.title.trim(),
        description: valueDraft.description.trim(),
        icon: valueDraft.icon,
        visible: valueDraft.visible,
      };
      update("values", [...content.values, created]);
      logActivity("About Us", "Created", `Added core value "${created.title}".`);
      toast("Core value added.");
    } else if (valueModal?.item) {
      const targetId = valueModal.item.id;
      update(
        "values",
        content.values.map((v) =>
          v.id === targetId
            ? {
                ...v,
                title: valueDraft.title.trim(),
                description: valueDraft.description.trim(),
                icon: valueDraft.icon,
                visible: valueDraft.visible,
              }
            : v,
        ),
      );
      logActivity("About Us", "Edited", `Updated core value "${valueDraft.title.trim()}".`);
      toast("Core value updated.");
    }
    setValueModal(null);
  };

  const openStepModal = (mode: "create" | "edit", item?: ApproachStep) => {
    setStepErrors({});
    if (mode === "edit" && item) {
      setStepDraft({ title: item.title, description: item.description, visible: item.visible });
      setStepModal({ mode, item });
    } else {
      setStepDraft({ title: "", description: "", visible: true });
      setStepModal({ mode: "create" });
    }
  };

  const saveStep = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Partial<Record<"title" | "description", string>> = {};
    if (stepDraft.title.trim().length < 2) nextErrors.title = "Step title is required.";
    if (stepDraft.description.trim().length < 8)
      nextErrors.description = "Description must be at least 8 characters.";
    setStepErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (stepModal?.mode === "create") {
      const created: ApproachStep = {
        id: uid("as"),
        title: stepDraft.title.trim(),
        description: stepDraft.description.trim(),
        visible: stepDraft.visible,
      };
      update("approachSteps", [...content.approachSteps, created]);
      logActivity("About Us", "Created", `Added approach step "${created.title}".`);
      toast("Approach step added.");
    } else if (stepModal?.item) {
      const targetId = stepModal.item.id;
      update(
        "approachSteps",
        content.approachSteps.map((s) =>
          s.id === targetId
            ? {
                ...s,
                title: stepDraft.title.trim(),
                description: stepDraft.description.trim(),
                visible: stepDraft.visible,
              }
            : s,
        ),
      );
      logActivity("About Us", "Edited", `Updated approach step "${stepDraft.title.trim()}".`);
      toast("Approach step updated.");
    }
    setStepModal(null);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Public Website"
        title="About Us Management"
        description="Manage Foundation overview, Who We Are, Purpose, Mission & Vision, Core Values, Social Development Approach, and review statutory registration details."
      />

      <form onSubmit={saveAbout}>
        <AdminCard
          title="Foundation Story, Purpose & Mission/Vision"
          subtitle="Displayed on the About Us page (Mission & Vision also sync with Homepage)"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-forest">
                Foundation Overview (Hero Intro)
              </label>
              <textarea
                rows={3}
                value={form.overview}
                onChange={(e) => setForm((p) => ({ ...p, overview: e.target.value }))}
                className={`field mt-1.5 ${errors.overview ? "field-error" : ""}`}
              />
              <FieldError message={errors.overview} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-forest">Who We Are</label>
              <textarea
                rows={4}
                value={form.whoWeAre}
                onChange={(e) => setForm((p) => ({ ...p, whoWeAre: e.target.value }))}
                className={`field mt-1.5 ${errors.whoWeAre ? "field-error" : ""}`}
              />
              <FieldError message={errors.whoWeAre} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-forest">Our Purpose</label>
              <textarea
                rows={3}
                value={form.purpose}
                onChange={(e) => setForm((p) => ({ ...p, purpose: e.target.value }))}
                className={`field mt-1.5 ${errors.purpose ? "field-error" : ""}`}
              />
              <FieldError message={errors.purpose} />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Mission Statement</label>
              <textarea
                rows={3}
                value={form.mission}
                onChange={(e) => setForm((p) => ({ ...p, mission: e.target.value }))}
                className={`field mt-1.5 ${errors.mission ? "field-error" : ""}`}
              />
              <FieldError message={errors.mission} />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Vision Statement</label>
              <textarea
                rows={3}
                value={form.vision}
                onChange={(e) => setForm((p) => ({ ...p, vision: e.target.value }))}
                className={`field mt-1.5 ${errors.vision ? "field-error" : ""}`}
              />
              <FieldError message={errors.vision} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-forest">
                Social Development Approach Intro
              </label>
              <input
                type="text"
                value={form.approachIntro}
                onChange={(e) => setForm((p) => ({ ...p, approachIntro: e.target.value }))}
                className="field mt-1.5"
              />
            </div>
            <div className="sm:col-span-2">
              <ImagePickerField
                label="About Page Featured Image"
                value={form.image}
                onChange={(next) => setForm((p) => ({ ...p, image: next }))}
              />
            </div>
          </div>
          <div className="mt-6 flex justify-end border-t border-border/70 pt-5">
            <button type="submit" className="btn btn-primary">
              <Icon name="save" className="h-4 w-4" />
              Save About Us Changes
            </button>
          </div>
        </AdminCard>
      </form>

      <AdminCard
        title="Core Values"
        subtitle="Guiding principles displayed on the About Us page"
        action={
          <button
            type="button"
            onClick={() => openValueModal("create")}
            className="btn btn-primary btn-sm"
          >
            <Icon name="plus" className="h-4 w-4" />
            Add Core Value
          </button>
        }
      >
        <div className="space-y-3">
          {content.values.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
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
                onToggleVisible={() => {
                  update(
                    "values",
                    content.values.map((v) =>
                      v.id === item.id ? { ...v, visible: !v.visible } : v,
                    ),
                  );
                  logActivity(
                    "About Us",
                    item.visible ? "Unpublished" : "Published",
                    `Core value "${item.title}".`,
                  );
                  toast(item.visible ? "Core value hidden." : "Core value published.");
                }}
                onView={() => setViewingValue(item)}
                onEdit={() => openValueModal("edit", item)}
                onDelete={() => setDeletingValue(item)}
              />
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard
        title="Social Development Approach"
        subtitle="Numbered steps shown on Homepage and About Us"
        action={
          <button
            type="button"
            onClick={() => openStepModal("create")}
            className="btn btn-primary btn-sm"
          >
            <Icon name="plus" className="h-4 w-4" />
            Add Approach Step
          </button>
        }
      >
        <div className="space-y-3">
          {content.approachSteps.map((step, idx) => (
            <div
              key={step.id}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-forest font-display text-sm font-semibold text-gold">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-forest">{step.title}</p>
                    <StatusBadge active={step.visible} />
                  </div>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
              <ActionButtons
                visible={step.visible}
                onToggleVisible={() => {
                  update(
                    "approachSteps",
                    content.approachSteps.map((s) =>
                      s.id === step.id ? { ...s, visible: !s.visible } : s,
                    ),
                  );
                  logActivity(
                    "About Us",
                    step.visible ? "Unpublished" : "Published",
                    `Approach step "${step.title}".`,
                  );
                  toast(step.visible ? "Approach step hidden." : "Approach step published.");
                }}
                onMoveUp={() => update("approachSteps", moveItem(content.approachSteps, idx, -1))}
                onMoveDown={() => update("approachSteps", moveItem(content.approachSteps, idx, 1))}
                disableUp={idx === 0}
                disableDown={idx === content.approachSteps.length - 1}
                onView={() => setViewingStep(step)}
                onEdit={() => openStepModal("edit", step)}
                onDelete={() => setDeletingStep(step)}
              />
            </div>
          ))}
        </div>
      </AdminCard>

      <div className="grid gap-6 lg:grid-cols-2">
        <AdminCard
          title="Company Registration Information"
          subtitle="Statutory Section 8 corporate records (locked to prevent accidental edits)"
        >
          <dl className="divide-y divide-border/70 rounded-2xl border border-border bg-muted/25">
            {LEGAL_DETAILS.map((row) => (
              <div key={row.label} className="grid gap-1 px-4 py-2.5 sm:grid-cols-[10rem_1fr]">
                <dt className="text-xs font-bold tracking-wider text-teal uppercase">
                  {row.label}
                </dt>
                <dd className="text-sm font-semibold text-forest">{row.value}</dd>
              </div>
            ))}
          </dl>
        </AdminCard>

        <AdminCard
          title="Board of Directors"
          subtitle={`${content.directors.filter((d) => d.visible).length} of ${content.directors.length} directors visible on About Us`}
          action={
            <button
              type="button"
              onClick={() => onNavigate("directors")}
              className="btn btn-primary btn-sm"
            >
              Manage Directors
            </button>
          }
        >
          <div className="space-y-3">
            {content.directors.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-border p-3.5"
              >
                <div>
                  <p className="font-semibold text-forest">{d.name}</p>
                  <p className="text-xs text-muted-foreground">{d.role}</p>
                </div>
                <StatusBadge active={d.visible} />
              </div>
            ))}
          </div>
        </AdminCard>
      </div>

      {/* Core Value Modals */}
      <Modal
        open={valueModal !== null}
        onClose={() => setValueModal(null)}
        title={valueModal?.mode === "create" ? "Add Core Value" : "Edit Core Value"}
        footer={
          <>
            <button
              type="button"
              onClick={() => setValueModal(null)}
              className="btn btn-outline btn-sm"
            >
              Cancel
            </button>
            <button type="submit" form="value-form" className="btn btn-primary btn-sm">
              Save Value
            </button>
          </>
        }
      >
        <form id="value-form" onSubmit={saveValue} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-forest">Value Title</label>
            <input
              type="text"
              value={valueDraft.title}
              onChange={(e) => setValueDraft((p) => ({ ...p, title: e.target.value }))}
              className={`field mt-1.5 ${valueErrors.title ? "field-error" : ""}`}
            />
            <FieldError message={valueErrors.title} />
          </div>
          <div>
            <label className="text-sm font-semibold text-forest">Description</label>
            <textarea
              rows={3}
              value={valueDraft.description}
              onChange={(e) => setValueDraft((p) => ({ ...p, description: e.target.value }))}
              className={`field mt-1.5 ${valueErrors.description ? "field-error" : ""}`}
            />
            <FieldError message={valueErrors.description} />
          </div>
          <IconPickerField
            value={valueDraft.icon}
            onChange={(next) => setValueDraft((p) => ({ ...p, icon: next }))}
          />
          <ToggleSwitch
            checked={valueDraft.visible}
            onChange={(next) => setValueDraft((p) => ({ ...p, visible: next }))}
            label="Publish on About Us"
          />
        </form>
      </Modal>

      <Modal
        open={viewingValue !== null}
        onClose={() => setViewingValue(null)}
        title={viewingValue?.title ?? "Core Value"}
      >
        {viewingValue ? (
          <div className="space-y-3">
            <StatusBadge active={viewingValue.visible} />
            <p className="text-sm leading-relaxed text-muted-foreground">
              {viewingValue.description}
            </p>
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={deletingValue !== null}
        onClose={() => setDeletingValue(null)}
        onConfirm={() => {
          if (!deletingValue) return;
          update(
            "values",
            content.values.filter((v) => v.id !== deletingValue.id),
          );
          logActivity("About Us", "Deleted", `Removed core value "${deletingValue.title}".`);
          toast("Core value deleted.");
        }}
        title="Delete Core Value"
        message={`Delete "${deletingValue?.title ?? ""}"? This cannot be undone.`}
      />

      {/* Approach Step Modals */}
      <Modal
        open={stepModal !== null}
        onClose={() => setStepModal(null)}
        title={stepModal?.mode === "create" ? "Add Approach Step" : "Edit Approach Step"}
        footer={
          <>
            <button
              type="button"
              onClick={() => setStepModal(null)}
              className="btn btn-outline btn-sm"
            >
              Cancel
            </button>
            <button type="submit" form="step-form" className="btn btn-primary btn-sm">
              Save Step
            </button>
          </>
        }
      >
        <form id="step-form" onSubmit={saveStep} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-forest">Step Title</label>
            <input
              type="text"
              value={stepDraft.title}
              onChange={(e) => setStepDraft((p) => ({ ...p, title: e.target.value }))}
              className={`field mt-1.5 ${stepErrors.title ? "field-error" : ""}`}
            />
            <FieldError message={stepErrors.title} />
          </div>
          <div>
            <label className="text-sm font-semibold text-forest">Description</label>
            <textarea
              rows={3}
              value={stepDraft.description}
              onChange={(e) => setStepDraft((p) => ({ ...p, description: e.target.value }))}
              className={`field mt-1.5 ${stepErrors.description ? "field-error" : ""}`}
            />
            <FieldError message={stepErrors.description} />
          </div>
          <ToggleSwitch
            checked={stepDraft.visible}
            onChange={(next) => setStepDraft((p) => ({ ...p, visible: next }))}
            label="Publish on Website"
          />
        </form>
      </Modal>

      <Modal
        open={viewingStep !== null}
        onClose={() => setViewingStep(null)}
        title={viewingStep?.title ?? "Approach Step"}
      >
        {viewingStep ? (
          <div className="space-y-3">
            <StatusBadge active={viewingStep.visible} />
            <p className="text-sm leading-relaxed text-muted-foreground">
              {viewingStep.description}
            </p>
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={deletingStep !== null}
        onClose={() => setDeletingStep(null)}
        onConfirm={() => {
          if (!deletingStep) return;
          update(
            "approachSteps",
            content.approachSteps.filter((s) => s.id !== deletingStep.id),
          );
          logActivity("About Us", "Deleted", `Removed approach step "${deletingStep.title}".`);
          toast("Approach step deleted.");
        }}
        title="Delete Approach Step"
        message={`Delete "${deletingStep?.title ?? ""}"? This cannot be undone.`}
      />
    </div>
  );
}
