import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { Icon, LogoMark } from "@/components/site/icons";
import { useSite } from "@/lib/site-store";
import { DEMO_ADMIN } from "@/lib/validation";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Admin Login | Global Social Development Foundation" },
      { name: "description", content: "Demo admin login for the Foundation website." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const { isAdmin, login, logout } = useSite();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAdmin === true) {
      void navigate({ to: "/admin", replace: true });
    }
  }, [isAdmin, navigate]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const ok = login(email, password, remember);
    if (ok) {
      setError("");
      void navigate({ to: "/admin", replace: true });
    } else {
      setError("Incorrect email or password.");
    }
  };

  return (
    <div
      className="grid min-h-screen place-items-center px-4 py-10"
      style={{ backgroundImage: "var(--gradient-deep)" }}
    >
      <div className="pop-in w-full max-w-md rounded-3xl bg-card p-7 shadow-elegant sm:p-9">
        <div className="flex items-center gap-3">
          <LogoMark />
          <div>
            <h1 className="text-xl font-semibold text-forest">Admin Login</h1>
            <p className="text-xs text-muted-foreground">Global Social Development Foundation</p>
          </div>
        </div>

        {isAdmin ? (
          <div role="status" className="mt-7 rounded-2xl bg-secondary p-6 text-center">
            <p className="font-semibold text-forest">You are signed in.</p>
            <p className="mt-2 text-sm text-muted-foreground">Opening the Admin Dashboard...</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <Link to="/admin" className="btn btn-primary btn-sm">
                Open Dashboard
              </Link>
              <button type="button" onClick={logout} className="btn btn-outline btn-sm">
                Logout
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-7 space-y-4">
            <div>
              <label htmlFor="admin-email" className="text-sm font-semibold text-forest">
                Username / Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="field mt-1.5"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="text-sm font-semibold text-forest">
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  type={show ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="field pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShow((value) => !value)}
                  aria-label={show ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:text-forest"
                >
                  <Icon name={show ? "eyeOff" : "eye"} />
                </button>
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm text-foreground">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="h-4 w-4 accent-primary"
              />
              Remember Me
            </label>
            {error ? (
              <p role="alert" className="text-sm font-medium text-destructive">
                {error}
              </p>
            ) : null}
            <button type="submit" className="btn btn-primary w-full">
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setEmail(DEMO_ADMIN.email);
                setPassword(DEMO_ADMIN.password);
                setError("");
              }}
              className="btn btn-outline w-full"
            >
              Auto-fill Demo Credentials
            </button>
            <div className="rounded-2xl border border-gold/60 bg-gold/15 p-4 text-sm">
              <p className="font-semibold text-forest">Demo Admin Credentials</p>
              <p className="mt-1 break-all text-foreground">Email: {DEMO_ADMIN.email}</p>
              <p className="break-all text-foreground">Password: {DEMO_ADMIN.password}</p>
              <p className="mt-1 text-xs text-muted-foreground">For demonstration only.</p>
            </div>
          </form>
        )}

        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-forest"
        >
          <Icon name="chevronLeft" className="h-4 w-4" />
          Back to website
        </Link>
      </div>
    </div>
  );
}
