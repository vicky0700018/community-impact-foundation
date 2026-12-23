import { useEffect, useState, type FormEvent } from "react";

import { Icon } from "@/components/site/icons";
import { useToast } from "@/components/site/primitives";
import { useSite } from "@/lib/site-store";
import type { ProfileContent } from "@/lib/site-types";
import { DEMO_ADMIN } from "@/lib/validation";

import { AdminCard, AdminPageHeader, FieldError } from "./AdminShared";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ProfileModule({ onLogoutRequest }: { onLogoutRequest: () => void }) {
  const { content, update, logActivity } = useSite();
  const toast = useToast();

  const [form, setForm] = useState<ProfileContent>(content.profile);
  const [errors, setErrors] = useState<Partial<Record<keyof ProfileContent, string>>>({});
  const [remembered, setRemembered] = useState(false);

  useEffect(() => {
    setForm(content.profile);
  }, [content.profile]);

  useEffect(() => {
    try {
      setRemembered(window.localStorage.getItem("gsdf-admin-session") === "1");
    } catch {
      setRemembered(false);
    }
  }, []);

  const save = (event: FormEvent) => {
    event.preventDefault();
    const errs: Partial<Record<keyof ProfileContent, string>> = {};
    if (form.name.trim().length < 2) errs.name = "Display name is required.";
    if (form.role.trim().length < 2) errs.role = "Role title is required.";
    if (!EMAIL_RE.test(form.email.trim())) errs.email = "Enter a valid email address.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast("Please correct the highlighted profile fields.", "error");
      return;
    }

    update("profile", {
      name: form.name.trim(),
      role: form.role.trim(),
      email: form.email.trim(),
    });
    logActivity(
      "Admin Profile",
      "Updated",
      `Updated administrator profile for ${form.name.trim()}.`,
    );
    toast("Admin profile updated.");
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Account"
        title="Admin Profile"
        description="Manage your administrator display details and review active demo session status."
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <form onSubmit={save}>
          <AdminCard
            title="Administrator Details"
            subtitle="Displayed in the dashboard header and greeting"
          >
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-forest">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  className={`field mt-1.5 ${errors.name ? "field-error" : ""}`}
                />
                <FieldError message={errors.name} />
              </div>
              <div>
                <label className="text-sm font-semibold text-forest">Role / Title</label>
                <input
                  type="text"
                  value={form.role}
                  onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                  className={`field mt-1.5 ${errors.role ? "field-error" : ""}`}
                />
                <FieldError message={errors.role} />
              </div>
              <div>
                <label className="text-sm font-semibold text-forest">Contact Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  className={`field mt-1.5 ${errors.email ? "field-error" : ""}`}
                />
                <FieldError message={errors.email} />
              </div>
            </div>
            <div className="mt-6 flex justify-end border-t border-border/70 pt-5">
              <button type="submit" className="btn btn-primary">
                <Icon name="save" className="h-4 w-4" />
                Update Profile
              </button>
            </div>
          </AdminCard>
        </form>

        <div className="space-y-6">
          <AdminCard title="Demo Authentication Status" subtitle="Local frontend session overview">
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-2xl bg-secondary/60 px-4 py-3">
                <span className="font-semibold text-forest">Session Type</span>
                <span className="rounded-full bg-card px-3 py-0.5 text-xs font-semibold text-teal">
                  {remembered ? "Persistent (Remember Me)" : "Session Storage"}
                </span>
              </div>
              <div className="rounded-2xl border border-gold/60 bg-gold/15 p-4">
                <div className="flex items-center gap-2 font-semibold text-forest">
                  <Icon name="lock" className="h-4 w-4" />
                  Demo Login Credentials
                </div>
                <p className="mt-2 text-xs text-foreground">Email: {DEMO_ADMIN.email}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Sign-in credentials remain fixed for the frontend demo so you are never locked
                  out.
                </p>
              </div>
              <button type="button" onClick={onLogoutRequest} className="btn btn-danger w-full">
                <Icon name="logout" className="h-4 w-4" />
                Sign Out of Admin Panel
              </button>
            </div>
          </AdminCard>
        </div>
      </div>
    </div>
  );
}
