import { useEffect, useState, type FormEvent } from "react";

import { Icon } from "@/components/site/icons";
import { useToast } from "@/components/site/primitives";
import { useSite } from "@/lib/site-store";
import type { PageKey, SeoEntry } from "@/lib/site-types";

import { AdminCard, AdminPageHeader } from "./AdminShared";

const PAGES: { key: PageKey; label: string; path: string }[] = [
  { key: "home", label: "Homepage", path: "/" },
  { key: "about", label: "About Us", path: "/about" },
  { key: "initiatives", label: "Our Initiatives", path: "/initiatives" },
  { key: "impact", label: "Our Impact", path: "/impact" },
  { key: "gallery", label: "Gallery", path: "/gallery" },
  { key: "contact", label: "Contact Us", path: "/contact" },
];

export function SeoModule() {
  const { content, update, logActivity } = useSite();
  const toast = useToast();

  const [seo, setSeo] = useState<Record<PageKey, SeoEntry>>(content.seo);

  useEffect(() => {
    setSeo(content.seo);
  }, [content.seo]);

  const setPageField = (page: PageKey, field: keyof SeoEntry, value: string) => {
    setSeo((prev) => ({
      ...prev,
      [page]: { ...prev[page], [field]: value },
    }));
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    for (const p of PAGES) {
      if (seo[p.key].title.trim().length < 3) {
        toast(`Please provide a page title for ${p.label}.`, "error");
        return;
      }
    }
    update("seo", seo);
    logActivity("SEO", "Updated", "Updated SEO titles and meta descriptions across all 6 pages.");
    toast("SEO metadata saved.");
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Search & Metadata"
        title="SEO Management"
        description="Manage browser titles and meta descriptions for every public page. Changes apply live via useSeo()."
      />

      <form onSubmit={save} className="space-y-5">
        <div className="grid gap-5 lg:grid-cols-2">
          {PAGES.map((page) => {
            const entry = seo[page.key];
            return (
              <AdminCard key={page.key} title={page.label} subtitle={`Route: ${page.path}`}>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label className="font-semibold text-forest">Meta Title</label>
                      <span
                        className={
                          entry.title.length > 65 ? "text-destructive" : "text-muted-foreground"
                        }
                      >
                        {entry.title.length} / 65 chars
                      </span>
                    </div>
                    <input
                      type="text"
                      value={entry.title}
                      onChange={(e) => setPageField(page.key, "title", e.target.value)}
                      className="field mt-1.5"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label className="font-semibold text-forest">Meta Description</label>
                      <span
                        className={
                          entry.description.length > 160
                            ? "text-destructive"
                            : "text-muted-foreground"
                        }
                      >
                        {entry.description.length} / 160 chars
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      value={entry.description}
                      onChange={(e) => setPageField(page.key, "description", e.target.value)}
                      className="field mt-1.5"
                    />
                  </div>
                  <div className="rounded-xl border border-border bg-muted/35 p-3">
                    <p className="text-[0.68rem] font-semibold tracking-wider text-teal uppercase">
                      Search Result Preview
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold text-primary">
                      {entry.title || "Untitled Page"}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                      {entry.description || "No description set."}
                    </p>
                  </div>
                </div>
              </AdminCard>
            );
          })}
        </div>

        <div className="flex justify-end">
          <button type="submit" className="btn btn-primary">
            <Icon name="save" className="h-4 w-4" />
            Save All SEO Settings
          </button>
        </div>
      </form>
    </div>
  );
}
