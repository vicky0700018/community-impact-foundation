import { useEffect, useRef, useState, type FormEvent } from "react";

import { Icon } from "@/components/site/icons";
import { useToast } from "@/components/site/primitives";
import { useSite } from "@/lib/site-store";
import type { SettingsContent } from "@/lib/site-types";

import { AdminCard, AdminPageHeader, ConfirmDialog, FieldError, ToggleSwitch } from "./AdminShared";

export function SettingsModule() {
  const { content, update, replaceContent, resetContent, logActivity } = useSite();
  const toast = useToast();
  const importRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<SettingsContent>(content.settings);
  const [errors, setErrors] = useState<
    Partial<Record<"siteName" | "tagline" | "footerDescription", string>>
  >({});
  const [resetOpen, setResetOpen] = useState(false);

  useEffect(() => {
    setForm(content.settings);
  }, [content.settings]);

  const save = (event: FormEvent) => {
    event.preventDefault();
    const errs: Partial<Record<"siteName" | "tagline" | "footerDescription", string>> = {};
    if (form.siteName.trim().length < 2) errs.siteName = "Website name is required.";
    if (form.tagline.trim().length < 2) errs.tagline = "Tagline is required.";
    if (form.footerDescription.trim().length < 10)
      errs.footerDescription = "Footer description is too short.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast("Please fix the highlighted settings.", "error");
      return;
    }
    update("settings", {
      siteName: form.siteName.trim(),
      tagline: form.tagline.trim(),
      footerDescription: form.footerDescription.trim(),
      showFloatingButtons: form.showFloatingButtons,
      showDemoLabels: form.showDemoLabels,
    });
    logActivity("Settings", "Updated", "Saved website branding and global display toggles.");
    toast("Website settings saved.");
  };

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gsdf-site-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    logActivity("Settings", "Exported", "Downloaded JSON backup of website content.");
    toast("Content backup downloaded.");
  };

  const importBackup = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      replaceContent(parsed);
      toast("Backup restored into local storage.");
    } catch {
      toast("Invalid backup JSON file.", "error");
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Configuration"
        title="Website Settings"
        description="Control global foundation branding, footer summary, floating contact buttons, demo disclosure badges, and local data backups."
      />

      <form onSubmit={save} className="space-y-6">
        <AdminCard
          title="Branding & Footer Copy"
          subtitle="Reflected in Header, Footer, and Homepage"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold text-forest">Foundation / Website Name</label>
              <input
                type="text"
                value={form.siteName}
                onChange={(e) => setForm((p) => ({ ...p, siteName: e.target.value }))}
                className={`field mt-1.5 ${errors.siteName ? "field-error" : ""}`}
              />
              <FieldError message={errors.siteName} />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Organisation Tagline</label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm((p) => ({ ...p, tagline: e.target.value }))}
                className={`field mt-1.5 ${errors.tagline ? "field-error" : ""}`}
              />
              <FieldError message={errors.tagline} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-forest">Footer Description</label>
              <textarea
                rows={3}
                value={form.footerDescription}
                onChange={(e) => setForm((p) => ({ ...p, footerDescription: e.target.value }))}
                className={`field mt-1.5 ${errors.footerDescription ? "field-error" : ""}`}
              />
              <FieldError message={errors.footerDescription} />
            </div>
          </div>
        </AdminCard>

        <AdminCard
          title="Global Feature Toggles"
          subtitle="Control floating contact channels and demo labels across public pages"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <ToggleSwitch
              checked={form.showFloatingButtons}
              onChange={(next) => setForm((p) => ({ ...p, showFloatingButtons: next }))}
              label="Show Floating Contact Buttons"
              description="Displays Instagram, WhatsApp, and Call buttons on the bottom-right corner."
            />
            <ToggleSwitch
              checked={form.showDemoLabels}
              onChange={(next) => setForm((p) => ({ ...p, showDemoLabels: next }))}
              label="Show Sample / Illustrative Labels"
              description="Displays transparency notices for illustrative images, stats, and sample testimonials."
            />
          </div>

          <div className="mt-6 flex justify-end border-t border-border/70 pt-5">
            <button type="submit" className="btn btn-primary">
              <Icon name="save" className="h-4 w-4" />
              Save Website Settings
            </button>
          </div>
        </AdminCard>
      </form>

      <AdminCard
        title="Data Persistence & Backup"
        subtitle="Changes are stored in browser localStorage. Export a JSON copy or restore defaults."
      >
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={exportBackup} className="btn btn-outline btn-sm">
            <Icon name="copy" className="h-4 w-4" />
            Export Content JSON
          </button>
          <input
            ref={importRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              void importBackup(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => importRef.current?.click()}
            className="btn btn-outline btn-sm"
          >
            <Icon name="upload" className="h-4 w-4" />
            Import Backup JSON
          </button>
          <button
            type="button"
            onClick={() => setResetOpen(true)}
            className="btn btn-danger btn-sm"
          >
            <Icon name="refresh" className="h-4 w-4" />
            Reset All Content to Defaults
          </button>
        </div>
      </AdminCard>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={() => {
          resetContent();
          toast("All website content restored to factory defaults.");
        }}
        title="Reset Website Content"
        message="This will replace all locally saved edits (homepage, initiatives, gallery, enquiries, settings) with the original default content. Continue?"
        confirmLabel="Reset Defaults"
      />
    </div>
  );
}
