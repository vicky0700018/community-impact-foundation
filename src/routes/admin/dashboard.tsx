import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard | Global Social Development Foundation" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminDashboardRedirect,
});

function AdminDashboardRedirect() {
  const { isAdmin } = useSite();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAdmin === null) return;
    void navigate({ to: isAdmin ? "/admin" : "/admin/login", replace: true });
  }, [isAdmin, navigate]);

  return null;
}
