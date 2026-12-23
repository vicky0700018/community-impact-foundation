import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Icon } from "@/components/site/icons";
import { PageHero, Reveal } from "@/components/site/primitives";
import { ContactDetails, MapEmbed } from "@/components/site/sections";
import { pageHead } from "@/lib/site-head";
import { uid, useSeo, useSite } from "@/lib/site-store";
import { validateEnquiry, type EnquiryErrors, type EnquiryInput } from "@/lib/validation";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("contact"),
  component: ContactPage,
});

const EMPTY: EnquiryInput = { name: "", email: "", phone: "", subject: "", message: "" };

const FIELDS: { key: keyof EnquiryInput; label: string; type: string; autoComplete: string }[] = [
  { key: "name", label: "Name", type: "text", autoComplete: "name" },
  { key: "email", label: "Email", type: "email", autoComplete: "email" },
  { key: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { key: "subject", label: "Subject", type: "text", autoComplete: "off" },
];

function ContactPage() {
  useSeo("contact");
  const { content, update } = useSite();
  const [form, setForm] = useState<EnquiryInput>(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sent, setSent] = useState(false);

  const set = (key: keyof EnquiryInput, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateEnquiry(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    update("enquiries", [
      {
        id: uid("enq"),
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        date: new Date().toISOString(),
        read: false,
        status: "New",
      },
      ...content.enquiries,
    ]);
    setForm(EMPTY);
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="We Would Be Glad to Hear From You"
        intro="Reach out to Global Social Development Foundation with your questions, ideas or interest in getting involved."
        image="/images/foundation-intro.jpg"
      />
      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="min-w-0">
            <div className="card-soft p-6 sm:p-10">
              <h2 className="text-2xl font-semibold text-forest sm:text-3xl">
                {content.contact.formHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {content.contact.formIntro}
              </p>

              {sent ? (
                <div role="status" className="pop-in mt-8 rounded-3xl bg-secondary p-8 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Icon name="check" className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-forest">Thank you for your message</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Your enquiry has been recorded. This is a demonstration form: the message is
                    saved in this browser and appears in the admin panel, and no email is sent.
                  </p>
                  <button type="button" onClick={() => setSent(false)} className="btn btn-outline btn-sm mt-6">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
                  {FIELDS.map((field) => (
                    <div key={field.key}>
                      <label htmlFor={`contact-${field.key}`} className="text-sm font-semibold text-forest">
                        {field.label}
                      </label>
                      <input
                        id={`contact-${field.key}`}
                        type={field.type}
                        autoComplete={field.autoComplete}
                        value={form[field.key]}
                        onChange={(event) => set(field.key, event.target.value)}
                        aria-invalid={Boolean(errors[field.key])}
                        aria-describedby={errors[field.key] ? `contact-${field.key}-error` : undefined}
                        className={`field mt-1.5 ${errors[field.key] ? "field-error" : ""}`}
                      />
                      {errors[field.key] ? (
                        <p id={`contact-${field.key}-error`} className="mt-1.5 text-xs font-medium text-destructive">
                          {errors[field.key]}
                        </p>
                      ) : null}
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label htmlFor="contact-message" className="text-sm font-semibold text-forest">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(event) => set("message", event.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      className={`field mt-1.5 resize-y ${errors.message ? "field-error" : ""}`}
                    />
                    {errors.message ? (
                      <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-destructive">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>
                  <div className="sm:col-span-2">
                    <button type="submit" className="btn btn-primary w-full sm:w-auto">
                      Submit Message
                      <Icon name="arrowRight" className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={120} className="min-w-0">
            <div className="card-soft h-full p-6 sm:p-9">
              <h2 className="text-xl font-semibold text-forest">{content.settings.siteName}</h2>
              <div className="mt-6">
                <ContactDetails />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="pb-20 sm:pb-24">
        <div className="container-site">
          <Reveal className="min-w-0">
            <MapEmbed className="h-[420px]" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
