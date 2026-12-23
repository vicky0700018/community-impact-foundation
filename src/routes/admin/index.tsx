import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { z } from "zod";

import { AboutModule } from "@/components/admin/AboutModule";
import { AdminLayout } from "@/components/admin/AdminLayout";
import type { AdminTab } from "@/components/admin/AdminShared";
import { ContactModule } from "@/components/admin/ContactModule";
import { DirectorsModule } from "@/components/admin/DirectorsModule";
import { EnquiriesModule } from "@/components/admin/EnquiriesModule";
import { GalleryModule } from "@/components/admin/GalleryModule";
import { HomepageModule } from "@/components/admin/HomepageModule";
import { ImpactModule } from "@/components/admin/ImpactModule";
import { InitiativesModule } from "@/components/admin/InitiativesModule";
import { OverviewModule } from "@/components/admin/OverviewModule";
import { ProfileModule } from "@/components/admin/ProfileModule";
import { SeoModule } from "@/components/admin/SeoModule";
import { SettingsModule } from "@/components/admin/SettingsModule";
import { TestimonialsModule } from "@/components/admin/TestimonialsModule";
import { LogoMark } from "@/components/site/icons";
import { useToast } from "@/components/site/primitives";
import { useSite } from "@/lib/site-store";

const TAB_SCHEMA = z.enum([
  "overview",
  "homepage",
  "about",
  "initiatives",
  "impact",
  "gallery",
  "directors",
  "testimonials",
  "contact",
  "enquiries",
  "seo",
  "settings",
  "profile",
]);

export const Route = createFileRoute("/admin/")({
  validateSearch: z.object({ tab: TAB_SCHEMA.optional() }),
  head: () => ({
    meta: [
      { title: "Admin Dashboard | Global Social Development Foundation" },
      {
        name: "description",
        content: "Admin management dashboard for Global Social Development Foundation.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminDashboardPage,
});

function AdminDashboardPage() {
  const { isAdmin, logout } = useSite();
  const toast = useToast();
  const navigate = useNavigate();
  const search = Route.useSearch();
  const activeTab: AdminTab = search.tab ?? "overview";

  useEffect(() => {
    if (isAdmin === false) {
      void navigate({ to: "/admin/login", replace: true });
    }
  }, [isAdmin, navigate]);

  if (isAdmin === null || isAdmin === false) {
    return (
      <div className="grid min-h-screen place-items-center bg-background px-4">
        <div className="flex flex-col items-center gap-3 text-center">
          <LogoMark className="h-12 w-12" />
          <p className="text-sm font-semibold text-forest">
            {isAdmin === null ? "Checking admin session..." : "Redirecting to Admin Login..."}
          </p>
        </div>
      </div>
    );
  }

  const selectTab = (tab: AdminTab) => {
    void navigate({
      to: "/admin",
      search: tab === "overview" ? {} : { tab },
      replace: false,
    });
  };

  const handleLogout = () => {
    logout();
    toast("You have been signed out.");
    void navigate({ to: "/admin/login", replace: true });
  };

  return (
    <AdminLayout activeTab={activeTab} onSelectTab={selectTab} onLogout={handleLogout}>
      {activeTab === "overview" ? <OverviewModule onNavigate={selectTab} /> : null}
      {activeTab === "homepage" ? <HomepageModule onNavigate={selectTab} /> : null}
      {activeTab === "about" ? <AboutModule onNavigate={selectTab} /> : null}
      {activeTab === "initiatives" ? <InitiativesModule /> : null}
      {activeTab === "impact" ? <ImpactModule /> : null}
      {activeTab === "gallery" ? <GalleryModule /> : null}
      {activeTab === "directors" ? <DirectorsModule /> : null}
      {activeTab === "testimonials" ? <TestimonialsModule /> : null}
      {activeTab === "contact" ? <ContactModule /> : null}
      {activeTab === "enquiries" ? <EnquiriesModule /> : null}
      {activeTab === "seo" ? <SeoModule /> : null}
      {activeTab === "settings" ? <SettingsModule /> : null}
      {activeTab === "profile" ? <ProfileModule onLogoutRequest={handleLogout} /> : null}
    </AdminLayout>
  );
}
