import { useEffect, useState, type FormEvent } from "react";

import { Icon } from "@/components/site/icons";
import { Modal, Paragraphs, SafeImage, useToast } from "@/components/site/primitives";
import { uid, useSite } from "@/lib/site-store";
import type { ImpactContent, ImpactSection, ProgressItem, Stat } from "@/lib/site-types";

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

export function ImpactModule() {
  const { content, update, logActivity } = useSite();
  const toast = useToast();

  const [texts, setTexts] = useState<ImpactContent>(content.impact);
  useEffect(() => {
    setTexts(content.impact);
  }, [content.impact]);

  // Stats CRUD state
  const [statModal, setStatModal] = useState<{ mode: "create" | "edit"; item?: Stat } | null>(null);
  const [viewingStat, setViewingStat] = useState<Stat | null>(null);
  const [deletingStat, setDeletingStat] = useState<Stat | null>(null);
  const [statDraft, setStatDraft] = useState<Omit<Stat, "id">>({
    label: "",
    value: 0,
    suffix: "+",
    visible: true,
    verified: false,
  });
  const [statErrors, setStatErrors] = useState<Partial<Record<"label" | "value", string>>>({});

  // Progress CRUD state
  const [progModal, setProgModal] = useState<{
    mode: "create" | "edit";
    item?: ProgressItem;
  } | null>(null);
  const [viewingProg, setViewingProg] = useState<ProgressItem | null>(null);
  const [deletingProg, setDeletingProg] = useState<ProgressItem | null>(null);
  const [progDraft, setProgDraft] = useState<Omit<ProgressItem, "id">>({
    label: "",
    percent: 50,
    visible: true,
    verified: false,
  });
  const [progErrors, setProgErrors] = useState<Partial<Record<"label" | "percent", string>>>({});

  // Impact Sections CRUD state
  const [secModal, setSecModal] = useState<{
    mode: "create" | "edit";
    item?: ImpactSection;
  } | null>(null);
  const [viewingSec, setViewingSec] = useState<ImpactSection | null>(null);
  const [deletingSec, setDeletingSec] = useState<ImpactSection | null>(null);
  const [secDraft, setSecDraft] = useState<Omit<ImpactSection, "id">>({
    title: "",
    body: "",
    image: "/images/foundation-intro.jpg",
    visible: true,
  });
  const [secErrors, setSecErrors] = useState<Partial<Record<"title" | "body" | "image", string>>>(
    {},
  );

  const saveTexts = (event: FormEvent) => {
    event.preventDefault();
    if (texts.intro.trim().length < 10) {
      toast("Impact intro text must be at least 10 characters.", "error");
      return;
    }
    update("impact", {
      intro: texts.intro.trim(),
      statsNote: texts.statsNote.trim(),
      testimonialsNote: texts.testimonialsNote.trim(),
    });
    logActivity("Impact", "Updated", "Updated Impact page introduction and disclosure notes.");
    toast("Impact page descriptions saved.");
  };

  // Stats handlers
  const openStat = (mode: "create" | "edit", item?: Stat) => {
    setStatErrors({});
    if (mode === "edit" && item) {
      setStatDraft({
        label: item.label,
        value: item.value,
        suffix: item.suffix,
        visible: item.visible,
        verified: Boolean(item.verified),
      });
      setStatModal({ mode, item });
    } else {
      setStatDraft({ label: "", value: 10, suffix: "+", visible: true, verified: false });
      setStatModal({ mode: "create" });
    }
  };

  const saveStat = (event: FormEvent) => {
    event.preventDefault();
    const errs: Partial<Record<"label" | "value", string>> = {};
    if (statDraft.label.trim().length < 2) errs.label = "Statistic label is required.";
    if (Number.isNaN(statDraft.value) || statDraft.value < 0)
      errs.value = "Enter a valid non-negative number.";
    setStatErrors(errs);
    if (Object.keys(errs).length > 0) return;

    if (statModal?.mode === "create") {
      const created: Stat = {
        id: uid("st"),
        label: statDraft.label.trim(),
        value: Number(statDraft.value),
        suffix: statDraft.suffix.trim(),
        visible: statDraft.visible,
        verified: Boolean(statDraft.verified),
      };
      update("stats", [...content.stats, created]);
      logActivity("Impact", "Created", `Added impact stat "${created.label}".`);
      toast("Impact statistic added.");
    } else if (statModal?.item) {
      const targetId = statModal.item.id;
      update(
        "stats",
        content.stats.map((s) =>
          s.id === targetId
            ? {
                ...s,
                label: statDraft.label.trim(),
                value: Number(statDraft.value),
                suffix: statDraft.suffix.trim(),
                visible: statDraft.visible,
                verified: Boolean(statDraft.verified),
              }
            : s,
        ),
      );
      logActivity("Impact", "Edited", `Updated impact stat "${statDraft.label.trim()}".`);
      toast("Impact statistic updated.");
    }
    setStatModal(null);
  };

  // Progress handlers
  const openProg = (mode: "create" | "edit", item?: ProgressItem) => {
    setProgErrors({});
    if (mode === "edit" && item) {
      setProgDraft({
        label: item.label,
        percent: item.percent,
        visible: item.visible,
        verified: Boolean(item.verified),
      });
      setProgModal({ mode, item });
    } else {
      setProgDraft({ label: "", percent: 40, visible: true, verified: false });
      setProgModal({ mode: "create" });
    }
  };

  const saveProg = (event: FormEvent) => {
    event.preventDefault();
    const errs: Partial<Record<"label" | "percent", string>> = {};
    if (progDraft.label.trim().length < 2) errs.label = "Progress label is required.";
    if (Number.isNaN(progDraft.percent) || progDraft.percent < 0 || progDraft.percent > 100) {
      errs.percent = "Percentage must be between 0 and 100.";
    }
    setProgErrors(errs);
    if (Object.keys(errs).length > 0) return;

    if (progModal?.mode === "create") {
      const created: ProgressItem = {
        id: uid("pr"),
        label: progDraft.label.trim(),
        percent: Number(progDraft.percent),
        visible: progDraft.visible,
        verified: Boolean(progDraft.verified),
      };
      update("progress", [...content.progress, created]);
      logActivity("Impact", "Created", `Added progress indicator "${created.label}".`);
      toast("Progress indicator added.");
    } else if (progModal?.item) {
      const targetId = progModal.item.id;
      update(
        "progress",
        content.progress.map((p) =>
          p.id === targetId
            ? {
                ...p,
                label: progDraft.label.trim(),
                percent: Number(progDraft.percent),
                visible: progDraft.visible,
                verified: Boolean(progDraft.verified),
              }
            : p,
        ),
      );
      logActivity("Impact", "Edited", `Updated progress indicator "${progDraft.label.trim()}".`);
      toast("Progress indicator updated.");
    }
    setProgModal(null);
  };

  // Impact sections handlers
  const openSec = (mode: "create" | "edit", item?: ImpactSection) => {
    setSecErrors({});
    if (mode === "edit" && item) {
      setSecDraft({ title: item.title, body: item.body, image: item.image, visible: item.visible });
      setSecModal({ mode, item });
    } else {
      setSecDraft({ title: "", body: "", image: "/images/foundation-intro.jpg", visible: true });
      setSecModal({ mode: "create" });
    }
  };

  const saveSec = (event: FormEvent) => {
    event.preventDefault();
    const errs: Partial<Record<"title" | "body" | "image", string>> = {};
    if (secDraft.title.trim().length < 3) errs.title = "Section title is required.";
    if (secDraft.body.trim().length < 15)
      errs.body = "Section body must be at least 15 characters.";
    if (!secDraft.image.trim()) errs.image = "Select or upload an image.";
    setSecErrors(errs);
    if (Object.keys(errs).length > 0) return;

    if (secModal?.mode === "create") {
      const created: ImpactSection = {
        id: uid("im"),
        title: secDraft.title.trim(),
        body: secDraft.body.trim(),
        image: secDraft.image.trim(),
        visible: secDraft.visible,
      };
      update("impactSections", [...content.impactSections, created]);
      logActivity("Impact", "Created", `Added impact section "${created.title}".`);
      toast("Impact section added.");
    } else if (secModal?.item) {
      const targetId = secModal.item.id;
      update(
        "impactSections",
        content.impactSections.map((s) =>
          s.id === targetId
            ? {
                ...s,
                title: secDraft.title.trim(),
                body: secDraft.body.trim(),
                image: secDraft.image.trim(),
                visible: secDraft.visible,
              }
            : s,
        ),
      );
      logActivity("Impact", "Edited", `Updated impact section "${secDraft.title.trim()}".`);
      toast("Impact section updated.");
    }
    setSecModal(null);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Measurement & Reporting"
        title="Impact Statistics Management"
        description="Manage impact counters, progress indicators, and impact stories. Clearly distinguish sample/planned figures from verified achievements."
      />

      <div className="rounded-2xl border border-gold/60 bg-gold/15 p-4 text-sm text-forest">
        <p className="font-semibold">Transparency Notice: Sample vs Verified Figures</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Each statistic and progress indicator can be marked as either{" "}
          <strong>Sample / Planned</strong> or <strong>Verified Achievement</strong>. Only mark
          figures as Verified once real programme outcomes have been audited.
        </p>
      </div>

      <AdminCard
        title="Impact Counters"
        subtitle="Displayed on both Homepage (if enabled) and Our Impact page"
        action={
          <button
            type="button"
            onClick={() => openStat("create")}
            className="btn btn-primary btn-sm"
          >
            <Icon name="plus" className="h-4 w-4" />
            Add Statistic
          </button>
        }
      >
        <div className="space-y-3">
          {content.stats.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-xl font-semibold text-primary tabular-nums">
                    {stat.value}
                    {stat.suffix}
                  </span>
                  <span className="font-semibold text-forest">{stat.label}</span>
                  <StatusBadge active={stat.visible} />
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      stat.verified
                        ? "bg-primary/15 text-primary"
                        : "border border-gold/60 bg-gold/15 text-forest"
                    }`}
                  >
                    {stat.verified ? "Verified Achievement" : "Sample / Planned"}
                  </span>
                </div>
              </div>
              <ActionButtons
                visible={stat.visible}
                onToggleVisible={() => {
                  update(
                    "stats",
                    content.stats.map((s) =>
                      s.id === stat.id ? { ...s, visible: !s.visible } : s,
                    ),
                  );
                  logActivity(
                    "Impact",
                    stat.visible ? "Unpublished" : "Published",
                    `Statistic "${stat.label}".`,
                  );
                  toast(stat.visible ? "Statistic hidden." : "Statistic published.");
                }}
                onView={() => setViewingStat(stat)}
                onEdit={() => openStat("edit", stat)}
                onDelete={() => setDeletingStat(stat)}
              />
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard
        title="Progress Indicators"
        subtitle="Milestone progress bars displayed on the Our Impact page"
        action={
          <button
            type="button"
            onClick={() => openProg("create")}
            className="btn btn-primary btn-sm"
          >
            <Icon name="plus" className="h-4 w-4" />
            Add Progress Bar
          </button>
        }
      >
        <div className="space-y-3">
          {content.progress.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-forest">{item.label}</p>
                  <span className="text-xs font-bold text-teal tabular-nums">{item.percent}%</span>
                  <StatusBadge active={item.visible} />
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      item.verified
                        ? "bg-primary/15 text-primary"
                        : "border border-gold/60 bg-gold/15 text-forest"
                    }`}
                  >
                    {item.verified ? "Verified" : "Sample"}
                  </span>
                </div>
                <div className="mt-2 h-2 max-w-md overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(0, Math.min(100, item.percent))}%`,
                      backgroundImage: "var(--gradient-forest)",
                    }}
                  />
                </div>
              </div>
              <ActionButtons
                visible={item.visible}
                onToggleVisible={() => {
                  update(
                    "progress",
                    content.progress.map((p) =>
                      p.id === item.id ? { ...p, visible: !p.visible } : p,
                    ),
                  );
                  logActivity(
                    "Impact",
                    item.visible ? "Unpublished" : "Published",
                    `Progress "${item.label}".`,
                  );
                  toast(
                    item.visible ? "Progress indicator hidden." : "Progress indicator published.",
                  );
                }}
                onView={() => setViewingProg(item)}
                onEdit={() => openProg("edit", item)}
                onDelete={() => setDeletingProg(item)}
              />
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard
        title="Impact Narrative Sections"
        subtitle="Alternating image & text sections on Our Impact"
        action={
          <button
            type="button"
            onClick={() => openSec("create")}
            className="btn btn-primary btn-sm"
          >
            <Icon name="plus" className="h-4 w-4" />
            Add Impact Section
          </button>
        }
      >
        <div className="space-y-3">
          {content.impactSections.map((sec) => (
            <div
              key={sec.id}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <SafeImage
                  src={sec.image}
                  alt={sec.title}
                  className="h-14 w-20 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-forest">{sec.title}</p>
                    <StatusBadge active={sec.visible} />
                  </div>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">{sec.body}</p>
                </div>
              </div>
              <ActionButtons
                visible={sec.visible}
                onToggleVisible={() => {
                  update(
                    "impactSections",
                    content.impactSections.map((s) =>
                      s.id === sec.id ? { ...s, visible: !s.visible } : s,
                    ),
                  );
                  logActivity(
                    "Impact",
                    sec.visible ? "Unpublished" : "Published",
                    `Impact section "${sec.title}".`,
                  );
                  toast(sec.visible ? "Section hidden." : "Section published.");
                }}
                onView={() => setViewingSec(sec)}
                onEdit={() => openSec("edit", sec)}
                onDelete={() => setDeletingSec(sec)}
              />
            </div>
          ))}
        </div>
      </AdminCard>

      <form onSubmit={saveTexts}>
        <AdminCard
          title="Impact Page Intro & Disclosure Notes"
          subtitle="Explanatory notes shown below sample statistics and testimonials"
        >
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-forest">Impact Hero Introduction</label>
              <textarea
                rows={3}
                value={texts.intro}
                onChange={(e) => setTexts((p) => ({ ...p, intro: e.target.value }))}
                className="field mt-1.5"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">
                Sample Statistics Disclosure Note
              </label>
              <input
                type="text"
                value={texts.statsNote}
                onChange={(e) => setTexts((p) => ({ ...p, statsNote: e.target.value }))}
                className="field mt-1.5"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">
                Sample Testimonials Disclosure Note
              </label>
              <input
                type="text"
                value={texts.testimonialsNote}
                onChange={(e) => setTexts((p) => ({ ...p, testimonialsNote: e.target.value }))}
                className="field mt-1.5"
              />
            </div>
          </div>
          <div className="mt-5 flex justify-end border-t border-border/70 pt-4">
            <button type="submit" className="btn btn-primary btn-sm">
              <Icon name="save" className="h-4 w-4" />
              Save Notes
            </button>
          </div>
        </AdminCard>
      </form>

      {/* Stat Modal */}
      <Modal
        open={statModal !== null}
        onClose={() => setStatModal(null)}
        title={statModal?.mode === "create" ? "Add Impact Statistic" : "Edit Impact Statistic"}
        footer={
          <>
            <button
              type="button"
              onClick={() => setStatModal(null)}
              className="btn btn-outline btn-sm"
            >
              Cancel
            </button>
            <button type="submit" form="stat-form" className="btn btn-primary btn-sm">
              Save Statistic
            </button>
          </>
        }
      >
        <form id="stat-form" onSubmit={saveStat} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-forest">Label</label>
            <input
              type="text"
              value={statDraft.label}
              onChange={(e) => setStatDraft((p) => ({ ...p, label: e.target.value }))}
              className={`field mt-1.5 ${statErrors.label ? "field-error" : ""}`}
            />
            <FieldError message={statErrors.label} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-forest">Number Value</label>
              <input
                type="number"
                min={0}
                value={statDraft.value}
                onChange={(e) => setStatDraft((p) => ({ ...p, value: Number(e.target.value) }))}
                className={`field mt-1.5 ${statErrors.value ? "field-error" : ""}`}
              />
              <FieldError message={statErrors.value} />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Suffix (e.g. +, %)</label>
              <input
                type="text"
                value={statDraft.suffix}
                onChange={(e) => setStatDraft((p) => ({ ...p, suffix: e.target.value }))}
                className="field mt-1.5"
              />
            </div>
          </div>
          <ToggleSwitch
            checked={Boolean(statDraft.verified)}
            onChange={(next) => setStatDraft((p) => ({ ...p, verified: next }))}
            label="Verified Achievement"
            description="Turn off if this is a sample or planned target figure."
          />
          <ToggleSwitch
            checked={statDraft.visible}
            onChange={(next) => setStatDraft((p) => ({ ...p, visible: next }))}
            label="Publish on Website"
          />
        </form>
      </Modal>

      <Modal
        open={viewingStat !== null}
        onClose={() => setViewingStat(null)}
        title={viewingStat?.label ?? "Statistic"}
      >
        {viewingStat ? (
          <div className="space-y-3">
            <p className="font-display text-4xl font-semibold text-primary">
              {viewingStat.value}
              {viewingStat.suffix}
            </p>
            <div className="flex flex-wrap gap-2">
              <StatusBadge active={viewingStat.visible} />
              <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-xs font-semibold text-forest">
                {viewingStat.verified ? "Verified Achievement" : "Sample / Planned"}
              </span>
            </div>
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={deletingStat !== null}
        onClose={() => setDeletingStat(null)}
        onConfirm={() => {
          if (!deletingStat) return;
          update(
            "stats",
            content.stats.filter((s) => s.id !== deletingStat.id),
          );
          logActivity("Impact", "Deleted", `Deleted statistic "${deletingStat.label}".`);
          toast("Statistic deleted.");
        }}
        title="Delete Statistic"
        message={`Delete "${deletingStat?.label ?? ""}"?`}
      />

      {/* Progress Modal */}
      <Modal
        open={progModal !== null}
        onClose={() => setProgModal(null)}
        title={progModal?.mode === "create" ? "Add Progress Indicator" : "Edit Progress Indicator"}
        footer={
          <>
            <button
              type="button"
              onClick={() => setProgModal(null)}
              className="btn btn-outline btn-sm"
            >
              Cancel
            </button>
            <button type="submit" form="prog-form" className="btn btn-primary btn-sm">
              Save Progress
            </button>
          </>
        }
      >
        <form id="prog-form" onSubmit={saveProg} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-forest">Indicator Label</label>
            <input
              type="text"
              value={progDraft.label}
              onChange={(e) => setProgDraft((p) => ({ ...p, label: e.target.value }))}
              className={`field mt-1.5 ${progErrors.label ? "field-error" : ""}`}
            />
            <FieldError message={progErrors.label} />
          </div>
          <div>
            <label className="text-sm font-semibold text-forest">
              Completion Percentage ({progDraft.percent}%)
            </label>
            <div className="mt-1.5 flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={100}
                value={progDraft.percent}
                onChange={(e) => setProgDraft((p) => ({ ...p, percent: Number(e.target.value) }))}
                className="flex-1 accent-primary"
              />
              <input
                type="number"
                min={0}
                max={100}
                value={progDraft.percent}
                onChange={(e) => setProgDraft((p) => ({ ...p, percent: Number(e.target.value) }))}
                className={`field w-24 ${progErrors.percent ? "field-error" : ""}`}
              />
            </div>
            <FieldError message={progErrors.percent} />
          </div>
          <ToggleSwitch
            checked={Boolean(progDraft.verified)}
            onChange={(next) => setProgDraft((p) => ({ ...p, verified: next }))}
            label="Verified Achievement"
            description="Turn off if this is a sample demonstration indicator."
          />
          <ToggleSwitch
            checked={progDraft.visible}
            onChange={(next) => setProgDraft((p) => ({ ...p, visible: next }))}
            label="Publish on Website"
          />
        </form>
      </Modal>

      <Modal
        open={viewingProg !== null}
        onClose={() => setViewingProg(null)}
        title={viewingProg?.label ?? "Progress"}
      >
        {viewingProg ? (
          <div className="space-y-3">
            <p className="text-2xl font-semibold text-teal">{viewingProg.percent}%</p>
            <div className="flex flex-wrap gap-2">
              <StatusBadge active={viewingProg.visible} />
              <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-xs font-semibold text-forest">
                {viewingProg.verified ? "Verified" : "Sample"}
              </span>
            </div>
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={deletingProg !== null}
        onClose={() => setDeletingProg(null)}
        onConfirm={() => {
          if (!deletingProg) return;
          update(
            "progress",
            content.progress.filter((p) => p.id !== deletingProg.id),
          );
          logActivity("Impact", "Deleted", `Deleted progress indicator "${deletingProg.label}".`);
          toast("Progress indicator deleted.");
        }}
        title="Delete Progress Indicator"
        message={`Delete "${deletingProg?.label ?? ""}"?`}
      />

      {/* Impact Section Modal */}
      <Modal
        open={secModal !== null}
        onClose={() => setSecModal(null)}
        title={secModal?.mode === "create" ? "Add Impact Section" : "Edit Impact Section"}
        size="lg"
        footer={
          <>
            <button
              type="button"
              onClick={() => setSecModal(null)}
              className="btn btn-outline btn-sm"
            >
              Cancel
            </button>
            <button type="submit" form="sec-form" className="btn btn-primary btn-sm">
              Save Section
            </button>
          </>
        }
      >
        <form id="sec-form" onSubmit={saveSec} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-forest">Section Title</label>
            <input
              type="text"
              value={secDraft.title}
              onChange={(e) => setSecDraft((p) => ({ ...p, title: e.target.value }))}
              className={`field mt-1.5 ${secErrors.title ? "field-error" : ""}`}
            />
            <FieldError message={secErrors.title} />
          </div>
          <div>
            <label className="text-sm font-semibold text-forest">Narrative Body</label>
            <textarea
              rows={4}
              value={secDraft.body}
              onChange={(e) => setSecDraft((p) => ({ ...p, body: e.target.value }))}
              className={`field mt-1.5 ${secErrors.body ? "field-error" : ""}`}
            />
            <FieldError message={secErrors.body} />
          </div>
          <ImagePickerField
            label="Section Image"
            value={secDraft.image}
            onChange={(next) => setSecDraft((p) => ({ ...p, image: next }))}
            error={secErrors.image}
          />
          <ToggleSwitch
            checked={secDraft.visible}
            onChange={(next) => setSecDraft((p) => ({ ...p, visible: next }))}
            label="Publish on Website"
          />
        </form>
      </Modal>

      <Modal
        open={viewingSec !== null}
        onClose={() => setViewingSec(null)}
        title={viewingSec?.title ?? "Impact Section"}
        size="lg"
      >
        {viewingSec ? (
          <div className="space-y-4">
            <SafeImage
              src={viewingSec.image}
              alt={viewingSec.title}
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
            <StatusBadge active={viewingSec.visible} />
            <Paragraphs text={viewingSec.body} className="text-sm text-muted-foreground" />
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={deletingSec !== null}
        onClose={() => setDeletingSec(null)}
        onConfirm={() => {
          if (!deletingSec) return;
          update(
            "impactSections",
            content.impactSections.filter((s) => s.id !== deletingSec.id),
          );
          logActivity("Impact", "Deleted", `Deleted impact section "${deletingSec.title}".`);
          toast("Impact section deleted.");
        }}
        title="Delete Impact Section"
        message={`Delete "${deletingSec?.title ?? ""}"?`}
      />
    </div>
  );
}
