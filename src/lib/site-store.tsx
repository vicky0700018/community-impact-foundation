import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { DEFAULT_CONTENT } from "./site-defaults";
import type { AdminActivity, PageKey, SiteContent } from "./site-types";
import { checkDemoCredentials } from "./validation";

const CONTENT_KEY = "gsdf-content-v1";
const SESSION_KEY = "gsdf-admin-session";

type SiteContextValue = {
  content: SiteContent;
  hydrated: boolean;
  update: <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => void;
  replaceContent: (next: unknown) => void;
  logActivity: (section: string, action: string, detail: string) => void;
  resetContent: () => void;
  /** null until the browser session has been read. */
  isAdmin: boolean | null;
  login: (email: string, password: string, remember: boolean) => boolean;
  logout: () => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

function mergeSaved(saved: unknown): SiteContent {
  if (!saved || typeof saved !== "object") return DEFAULT_CONTENT;
  const source = saved as Record<string, unknown>;
  const base = DEFAULT_CONTENT as unknown as Record<string, unknown>;
  const out: Record<string, unknown> = { ...base };
  for (const key of Object.keys(base)) {
    const def = base[key];
    const val = source[key];
    if (val === undefined || val === null) continue;
    if (Array.isArray(def)) {
      if (Array.isArray(val)) out[key] = val;
    } else if (typeof def === "object" && typeof val === "object") {
      out[key] = { ...(def as object), ...(val as object) };
    }
  }
  return out as unknown as SiteContent;
}

export function uid(prefix = "id"): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  const [hydrated, setHydrated] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CONTENT_KEY);
      if (raw) setContent(mergeSaved(JSON.parse(raw)));
    } catch {
      // Unreadable saved data: keep defaults.
    }
    let session = false;
    try {
      session =
        window.localStorage.getItem(SESSION_KEY) === "1" ||
        window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      session = false;
    }
    setIsAdmin(session);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CONTENT_KEY, JSON.stringify(content));
    } catch {
      // Storage full (for example many uploaded images): changes stay for this visit only.
    }
  }, [content, hydrated]);

  const update = useCallback<SiteContextValue["update"]>((key, value) => {
    setContent((prev) => ({ ...prev, [key]: value }));
  }, []);

  const replaceContent = useCallback((next: unknown) => {
    setContent(mergeSaved(next));
  }, []);

  const logActivity = useCallback((section: string, action: string, detail: string) => {
    const entry: AdminActivity = {
      id: uid("act"),
      section,
      action,
      detail,
      timestamp: new Date().toISOString(),
    };
    setContent((prev) => ({
      ...prev,
      activities: [entry, ...(prev.activities ?? [])].slice(0, 40),
    }));
  }, []);

  const resetContent = useCallback(() => setContent(DEFAULT_CONTENT), []);

  const login = useCallback((email: string, password: string, remember: boolean) => {
    if (!checkDemoCredentials(email, password)) return false;
    try {
      (remember ? window.localStorage : window.sessionStorage).setItem(SESSION_KEY, "1");
    } catch {
      // Session lives in memory only.
    }
    setIsAdmin(true);
    return true;
  }, []);

  const logout = useCallback(() => {
    try {
      window.localStorage.removeItem(SESSION_KEY);
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Nothing to clear.
    }
    setIsAdmin(false);
  }, []);

  const value = useMemo(
    () => ({
      content,
      hydrated,
      update,
      replaceContent,
      logActivity,
      resetContent,
      isAdmin,
      login,
      logout,
    }),
    [content, hydrated, update, replaceContent, logActivity, resetContent, isAdmin, login, logout],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}

/** Applies the admin-edited SEO title and description for a page in the browser. */
export function useSeo(page: PageKey) {
  const { content, hydrated } = useSite();
  const entry = content.seo[page];
  useEffect(() => {
    if (!hydrated) return;
    if (entry.title) document.title = entry.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && entry.description) meta.setAttribute("content", entry.description);
  }, [entry.title, entry.description, hydrated]);
}

export function visible<T extends { visible: boolean }>(items: T[]): T[] {
  return items.filter((item) => item.visible);
}
