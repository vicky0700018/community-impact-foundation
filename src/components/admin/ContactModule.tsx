import { useEffect, useState, type FormEvent } from "react";

import { Icon } from "@/components/site/icons";
import { useToast } from "@/components/site/primitives";
import { useSite } from "@/lib/site-store";
import type { ContactContent } from "@/lib/site-types";

import { AdminCard, AdminPageHeader, FieldError } from "./AdminShared";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_RE = /^https?:\/\/.+/i;

export function ContactModule() {
  const { content, update, logActivity } = useSite();
  const toast = useToast();

  const [form, setForm] = useState<ContactContent>(content.contact);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactContent, string>>>({});

  useEffect(() => {
    setForm(content.contact);
  }, [content.contact]);

  const setField = <K extends keyof ContactContent>(key: K, value: ContactContent[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    const errs: Partial<Record<keyof ContactContent, string>> = {};
    if (form.address.trim().length < 10) errs.address = "Registered office address is required.";
    if (form.email.trim() && !EMAIL_RE.test(form.email.trim())) {
      errs.email = "Enter a valid email address or leave blank.";
    }
    if (form.instagram.trim() && !URL_RE.test(form.instagram.trim())) {
      errs.instagram = "Instagram URL must start with http:// or https://.";
    }
    if (form.facebook.trim() && !URL_RE.test(form.facebook.trim())) {
      errs.facebook = "Facebook URL must start with http:// or https://.";
    }
    if (form.linkedin.trim() && !URL_RE.test(form.linkedin.trim())) {
      errs.linkedin = "LinkedIn URL must start with http:// or https://.";
    }
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast("Please correct the highlighted contact fields.", "error");
      return;
    }

    update("contact", {
      address: form.address.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      whatsapp: form.whatsapp.trim(),
      instagram: form.instagram.trim(),
      facebook: form.facebook.trim(),
      linkedin: form.linkedin.trim(),
      formHeading: form.formHeading.trim() || "Send Us a Message",
      formIntro: form.formIntro.trim(),
      mapQuery: form.mapQuery.trim() || form.address.trim(),
    });
    logActivity(
      "Contact Info",
      "Updated",
      "Updated registered office, phone, email and social channels.",
    );
    toast("Contact information updated across website, footer, and floating buttons.");
  };

  const whatsappDigits = form.whatsapp.replace(/\D/g, "");

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Channels & Location"
        title="Contact Information Management"
        description="Updates here immediately reflect on the Contact Us page, website Footer, Homepage Contact Preview, and Floating Contact Buttons."
      />

      <form onSubmit={save} className="space-y-6">
        <AdminCard
          title="Office Address, Phone & Email"
          subtitle="Leave phone or email empty to show 'Not Provided'"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-forest">Registered Office Address</label>
              <textarea
                rows={2}
                value={form.address}
                onChange={(e) => setField("address", e.target.value)}
                className={`field mt-1.5 ${errors.address ? "field-error" : ""}`}
              />
              <FieldError message={errors.address} />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Phone Number</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setField("phone", e.target.value)}
                placeholder="+91 98765 43210"
                className="field mt-1.5"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setField("email", e.target.value)}
                placeholder="contact@globalsocialfoundation.com"
                className={`field mt-1.5 ${errors.email ? "field-error" : ""}`}
              />
              <FieldError message={errors.email} />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-forest">Google Maps Search Query</label>
              <input
                type="text"
                value={form.mapQuery}
                onChange={(e) => setField("mapQuery", e.target.value)}
                className="field mt-1.5"
              />
            </div>
          </div>
        </AdminCard>

        <AdminCard
          title="WhatsApp & Social Media Links"
          subtitle="Connects directly to Footer icons and Floating Contact Buttons"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold text-forest">WhatsApp Number or Link</label>
              <input
                type="text"
                value={form.whatsapp}
                onChange={(e) => setField("whatsapp", e.target.value)}
                placeholder="919876543210 or https://wa.me/919876543210"
                className="field mt-1.5"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                {whatsappDigits
                  ? `Floating button target: https://wa.me/${whatsappDigits}`
                  : "Leave blank if WhatsApp is not set up yet."}
              </p>
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Instagram URL</label>
              <input
                type="url"
                value={form.instagram}
                onChange={(e) => setField("instagram", e.target.value)}
                placeholder="https://instagram.com/..."
                className={`field mt-1.5 ${errors.instagram ? "field-error" : ""}`}
              />
              <FieldError message={errors.instagram} />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Facebook URL</label>
              <input
                type="url"
                value={form.facebook}
                onChange={(e) => setField("facebook", e.target.value)}
                placeholder="https://facebook.com/..."
                className={`field mt-1.5 ${errors.facebook ? "field-error" : ""}`}
              />
              <FieldError message={errors.facebook} />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">LinkedIn URL</label>
              <input
                type="url"
                value={form.linkedin}
                onChange={(e) => setField("linkedin", e.target.value)}
                placeholder="https://linkedin.com/company/..."
                className={`field mt-1.5 ${errors.linkedin ? "field-error" : ""}`}
              />
              <FieldError message={errors.linkedin} />
            </div>
          </div>
        </AdminCard>

        <AdminCard
          title="Contact Form Copy"
          subtitle="Heading and helper text above the public Contact Us form"
        >
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-forest">Form Heading</label>
              <input
                type="text"
                value={form.formHeading}
                onChange={(e) => setField("formHeading", e.target.value)}
                className="field mt-1.5"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-forest">Form Introduction</label>
              <textarea
                rows={2}
                value={form.formIntro}
                onChange={(e) => setField("formIntro", e.target.value)}
                className="field mt-1.5"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end border-t border-border/70 pt-5">
            <button type="submit" className="btn btn-primary">
              <Icon name="save" className="h-4 w-4" />
              Save Contact Information
            </button>
          </div>
        </AdminCard>
      </form>
    </div>
  );
}
