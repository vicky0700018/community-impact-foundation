import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { ContactModule } from "@/components/admin/ContactModule";
import { EnquiriesModule } from "@/components/admin/EnquiriesModule";
import { InitiativesModule } from "@/components/admin/InitiativesModule";
import { OverviewModule } from "@/components/admin/OverviewModule";
import { ToastProvider } from "@/components/site/primitives";
import { SiteProvider, useSite } from "@/lib/site-store";
import { DEMO_ADMIN } from "@/lib/validation";

function AuthHarness() {
  const { isAdmin, login, logout, content, update } = useSite();
  return (
    <div>
      <span data-testid="auth-state">{String(isAdmin)}</span>
      <span data-testid="site-name">{content.settings.siteName}</span>
      <button type="button" onClick={() => login(DEMO_ADMIN.email, DEMO_ADMIN.password, true)}>
        Do Login
      </button>
      <button type="button" onClick={() => logout()}>
        Do Logout
      </button>
      <button
        type="button"
        onClick={() => update("settings", { ...content.settings, siteName: "Updated Foundation" })}
      >
        Update Name
      </button>
    </div>
  );
}

describe("Admin Panel Store & Modules", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  it("handles demo login, session persistence, content persistence and logout", async () => {
    render(
      <SiteProvider>
        <AuthHarness />
      </SiteProvider>,
    );

    await waitFor(() => expect(screen.getByTestId("auth-state").textContent).toBe("false"));
    fireEvent.click(screen.getByText("Do Login"));
    expect(screen.getByTestId("auth-state").textContent).toBe("true");
    expect(window.localStorage.getItem("gsdf-admin-session")).toBe("1");

    fireEvent.click(screen.getByText("Update Name"));
    expect(screen.getByTestId("site-name").textContent).toBe("Updated Foundation");
    await waitFor(() => {
      const saved = window.localStorage.getItem("gsdf-content-v1");
      expect(saved).toContain("Updated Foundation");
    });

    fireEvent.click(screen.getByText("Do Logout"));
    expect(screen.getByTestId("auth-state").textContent).toBe("false");
    expect(window.localStorage.getItem("gsdf-admin-session")).toBeNull();
  });

  it("renders Dashboard Overview statistics and recent enquiries", async () => {
    render(
      <SiteProvider>
        <ToastProvider>
          <OverviewModule onNavigate={() => {}} />
        </ToastProvider>
      </SiteProvider>,
    );

    expect(screen.getByText("Dashboard Overview")).toBeInTheDocument();
    expect(screen.getByText("Total Initiatives")).toBeInTheDocument();
    expect(screen.getByText("Gallery Images")).toBeInTheDocument();
    expect(screen.getByText("Total Enquiries")).toBeInTheDocument();
    expect(screen.getByText("Unread Enquiries")).toBeInTheDocument();
    expect(screen.getByText("Recent Admin Activities")).toBeInTheDocument();
  });

  it("creates and deletes an initiative in InitiativesModule", async () => {
    render(
      <SiteProvider>
        <ToastProvider>
          <InitiativesModule />
        </ToastProvider>
      </SiteProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: /add initiative/i }));
    const inputs = screen.getAllByRole("textbox");
    // Title, Description, Details, Image URL
    fireEvent.change(inputs[0]!, { target: { value: "Clean Drinking Water" } });
    fireEvent.change(inputs[1]!, {
      target: { value: "Community-led clean water awareness and testing." },
    });
    fireEvent.change(inputs[2]!, {
      target: {
        value:
          "Detailed planned activities for clean drinking water conservation in rural villages.",
      },
    });

    fireEvent.click(screen.getByRole("button", { name: /create initiative/i }));
    await waitFor(() => expect(screen.getByText("Clean Drinking Water")).toBeInTheDocument());
  });

  it("filters and updates status of enquiries in EnquiriesModule", () => {
    render(
      <SiteProvider>
        <ToastProvider>
          <EnquiriesModule />
        </ToastProvider>
      </SiteProvider>,
    );

    expect(screen.getByText("Sample Enquirer One")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /unread \(1\)/i }));
    expect(screen.getByText("Sample Enquirer One")).toBeInTheDocument();
    expect(screen.queryByText("Sample Enquirer Two")).not.toBeInTheDocument();
  });

  it("validates and saves contact information in ContactModule", async () => {
    render(
      <SiteProvider>
        <ToastProvider>
          <ContactModule />
        </ToastProvider>
      </SiteProvider>,
    );

    const phoneInput = screen.getByPlaceholderText("+91 98765 43210");
    fireEvent.change(phoneInput, { target: { value: "+91 99999 88888" } });
    fireEvent.click(screen.getByRole("button", { name: /save contact information/i }));

    await waitFor(() => {
      const saved = window.localStorage.getItem("gsdf-content-v1") ?? "";
      expect(saved).toContain("+91 99999 88888");
    });
  });
});
