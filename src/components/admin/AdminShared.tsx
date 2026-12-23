import { useRef, useState, type ReactNode } from "react";

import { CONTENT_ICONS, Icon } from "@/components/site/icons";
import { Modal, SafeImage, useToast } from "@/components/site/primitives";
import { IMAGE_LIBRARY } from "@/lib/site-defaults";

export type AdminTab =
  | "overview"
  | "homepage"
  | "about"
  | "initiatives"
  | "impact"
  | "gallery"
  | "directors"
  | "testimonials"
  | "contact"
  | "enquiries"
  | "seo"
  | "settings"
  | "profile";

export function moveItem<T>(items: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (index < 0 || index >= items.length || target < 0 || target >= items.length) return items;
  const copy = [...items];
  const current = copy[index];
  const swap = copy[target];
  if (current === undefined || swap === undefined) return items;
  copy[index] = swap;
  copy[target] = current;
  return copy;
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AdminPageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-border/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h1 className="mt-2 text-2xl font-semibold text-forest sm:text-3xl">{title}</h1>
        {description ? (
          <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2.5">{actions}</div> : null}
    </div>
  );
}

export function AdminCard({
  title,
  subtitle,
  action,
  children,
  className = "",
}: {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`card-soft p-5 sm:p-7 ${className}`}>
      {title || action ? (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-border/70 pb-4">
          <div>
            {title ? <h2 className="text-lg font-semibold text-forest">{title}</h2> : null}
            {subtitle ? <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p> : null}
          </div>
          {action ? <div className="flex items-center gap-2">{action}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  tone = "forest",
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon: string;
  tone?: "forest" | "teal" | "gold" | "alert";
}) {
  const toneStyles: Record<string, string> = {
    forest: "bg-secondary text-primary",
    teal: "bg-teal/12 text-teal",
    gold: "bg-gold/20 text-forest",
    alert: "bg-destructive/12 text-destructive",
  };
  return (
    <div className="card-soft p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            {label}
          </p>
          <p className="mt-2 font-display text-3xl font-semibold text-forest tabular-nums">
            {value}
          </p>
          {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
        </div>
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${toneStyles[tone] ?? toneStyles["forest"]}`}
        >
          <Icon name={icon} className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}

export function StatusBadge({
  active,
  activeLabel = "Published",
  inactiveLabel = "Unpublished",
}: {
  active: boolean;
  activeLabel?: string;
  inactiveLabel?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        active ? "bg-secondary text-forest" : "border border-border bg-muted text-muted-foreground"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${active ? "bg-primary" : "bg-muted-foreground/60"}`}
      />
      {active ? activeLabel : inactiveLabel}
    </span>
  );
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-border bg-muted/35 p-3.5 transition-colors hover:bg-secondary/45">
      <div>
        <span className="block text-sm font-semibold text-forest">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-xs text-muted-foreground">{description}</span>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
          checked ? "bg-primary" : "bg-input"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-card shadow-sm transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </label>
  );
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = "Delete",
  danger = true,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  danger?: boolean;
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <button type="button" onClick={onClose} className="btn btn-outline btn-sm">
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`btn btn-sm ${danger ? "btn-danger" : "btn-primary"}`}
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      <p className="text-sm leading-relaxed text-muted-foreground">{message}</p>
    </Modal>
  );
}

export function FieldError({ message }: { message?: string | undefined }) {
  if (!message) return null;
  return <p className="mt-1 text-xs font-medium text-destructive">{message}</p>;
}

export function ActionButtons({
  onView,
  onEdit,
  onDelete,
  visible,
  onToggleVisible,
  onMoveUp,
  onMoveDown,
  disableUp,
  disableDown,
}: {
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  visible?: boolean;
  onToggleVisible?: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  disableUp?: boolean;
  disableDown?: boolean;
}) {
  const iconBtn =
    "grid h-8 w-8 place-items-center rounded-lg border border-border bg-card text-foreground/80 transition-colors hover:border-primary hover:bg-secondary hover:text-forest disabled:opacity-35 disabled:pointer-events-none";
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {onMoveUp ? (
        <button
          type="button"
          onClick={onMoveUp}
          disabled={disableUp}
          title="Move up"
          aria-label="Move up"
          className={iconBtn}
        >
          <Icon name="arrowUp" className="h-3.5 w-3.5" />
        </button>
      ) : null}
      {onMoveDown ? (
        <button
          type="button"
          onClick={onMoveDown}
          disabled={disableDown}
          title="Move down"
          aria-label="Move down"
          className={iconBtn}
        >
          <Icon name="arrowDown" className="h-3.5 w-3.5" />
        </button>
      ) : null}
      {onToggleVisible !== undefined && visible !== undefined ? (
        <button
          type="button"
          onClick={onToggleVisible}
          title={visible ? "Unpublish (Hide)" : "Publish (Show)"}
          aria-label={visible ? "Unpublish item" : "Publish item"}
          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
            visible
              ? "border-primary/30 bg-secondary text-forest hover:bg-accent"
              : "border-border bg-muted text-muted-foreground hover:bg-secondary hover:text-forest"
          }`}
        >
          {visible ? "Published" : "Hidden"}
        </button>
      ) : null}
      {onView ? (
        <button
          type="button"
          onClick={onView}
          title="View details"
          aria-label="View details"
          className={iconBtn}
        >
          <Icon name="eye" className="h-4 w-4" />
        </button>
      ) : null}
      {onEdit ? (
        <button type="button" onClick={onEdit} title="Edit" aria-label="Edit" className={iconBtn}>
          <Icon name="pencil" className="h-4 w-4" />
        </button>
      ) : null}
      {onDelete ? (
        <button
          type="button"
          onClick={onDelete}
          title="Delete"
          aria-label="Delete"
          className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-card text-destructive transition-colors hover:border-destructive hover:bg-destructive/10"
        >
          <Icon name="trash" className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}

export function IconPickerField({
  label = "Icon",
  value,
  onChange,
}: {
  label?: string;
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-forest">{label}</label>
      <div className="mt-1.5 grid grid-cols-7 gap-2 sm:grid-cols-7">
        {CONTENT_ICONS.map((iconName) => {
          const active = value === iconName;
          return (
            <button
              key={iconName}
              type="button"
              onClick={() => onChange(iconName)}
              title={iconName}
              aria-label={`Choose ${iconName} icon`}
              aria-pressed={active}
              className={`grid h-10 place-items-center rounded-xl border transition-all ${
                active
                  ? "border-primary bg-secondary text-primary shadow-soft"
                  : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-forest"
              }`}
            >
              <Icon name={iconName} className="h-4 w-4" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

async function fileToCompressedDataUrl(file: File): Promise<string> {
  if (file.type === "image/svg+xml" || file.size <= 160_000) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result ?? ""));
      reader.onerror = () => reject(new Error("Could not read image file."));
      reader.readAsDataURL(file);
    });
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1280;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result ?? ""));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = () => reject(new Error("Unsupported image format."));
      img.src = String(reader.result ?? "");
    };
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.readAsDataURL(file);
  });
}

export function ImagePickerField({
  label = "Image",
  value,
  onChange,
  allowEmpty = false,
  error,
}: {
  label?: string;
  value: string;
  onChange: (next: string) => void;
  allowEmpty?: boolean;
  error?: string | undefined;
}) {
  const toast = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [libraryOpen, setLibraryOpen] = useState(false);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast("Please choose an image file (JPG, PNG, WebP, SVG).", "error");
      return;
    }
    try {
      const dataUrl = await fileToCompressedDataUrl(file);
      onChange(dataUrl);
      toast("Image loaded and ready to save.");
    } catch {
      toast("Could not read the selected image.", "error");
    }
  };

  return (
    <div>
      <label className="text-sm font-semibold text-forest">{label}</label>
      <div className="mt-1.5 rounded-2xl border border-border bg-muted/30 p-3.5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="h-24 w-32 shrink-0 overflow-hidden rounded-xl border border-border bg-secondary">
            {value ? (
              <SafeImage src={value} alt={label} className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full w-full place-items-center text-xs text-muted-foreground">
                No image
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1 space-y-2.5">
            <input
              type="text"
              value={value}
              onChange={(event) => onChange(event.target.value)}
              placeholder="/images/community-development.jpg or upload below"
              className={`field text-xs ${error ? "field-error" : ""}`}
            />
            <div className="flex flex-wrap gap-2">
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => {
                  void handleFile(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="btn btn-outline btn-sm"
              >
                <Icon name="upload" className="h-3.5 w-3.5" />
                {value ? "Replace Image" : "Upload Image"}
              </button>
              <button
                type="button"
                onClick={() => setLibraryOpen((prev) => !prev)}
                className="btn btn-outline btn-sm"
              >
                <Icon name="image" className="h-3.5 w-3.5" />
                {libraryOpen ? "Hide Library" : "Website Library"}
              </button>
              {allowEmpty && value ? (
                <button
                  type="button"
                  onClick={() => onChange("")}
                  className="btn btn-outline btn-sm text-destructive"
                >
                  <Icon name="trash" className="h-3.5 w-3.5" />
                  Remove
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {libraryOpen ? (
          <div className="mt-3 border-t border-border pt-3">
            <p className="mb-2 text-xs font-semibold text-forest">
              Select from Foundation image assets:
            </p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {IMAGE_LIBRARY.map((asset) => {
                const selected = value === asset.src;
                return (
                  <button
                    key={asset.src}
                    type="button"
                    onClick={() => {
                      onChange(asset.src);
                      setLibraryOpen(false);
                    }}
                    className={`group overflow-hidden rounded-xl border text-left transition-all ${
                      selected
                        ? "border-primary ring-2 ring-primary/30"
                        : "border-border hover:border-primary"
                    }`}
                  >
                    <SafeImage
                      src={asset.src}
                      alt={asset.label}
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <span className="block truncate px-1.5 py-1 text-[0.65rem] font-medium text-foreground">
                      {asset.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
      <FieldError message={error} />
    </div>
  );
}
