"use client";

import type { CredentialFieldDef } from "@/lib/mocks/settings-workspace";
import { Shield, X } from "./lucide-shim";
import { useCallback, useEffect, useId, useState } from "react";

export type CredentialsPanelMode = "connect" | "manage";

/** From GET /api/config/backend — drives setup copy in the panel */
export interface IntegrationApiSetup {
  apiUrlExplicit: boolean;
  defaultLocalApiUrl: string;
}

export interface CredentialsPanelProps {
  open: boolean;
  platformId: string;
  platformName: string;
  mode: CredentialsPanelMode;
  fields: CredentialFieldDef[];
  onClose: () => void;
  /** Called after credentials are saved successfully (e.g. refetch status). */
  onAfterSave?: () => void | Promise<void>;
  /** Null while loading; then used for setup messaging and clearer errors */
  apiSetup: IntegrationApiSetup | null;
}

/**
 * Slide-over for integration credentials. Form values exist only in memory for this session
 * and are cleared when the panel closes — never written to localStorage.
 */
export function CredentialsPanel({
  open,
  platformId,
  platformName,
  mode,
  fields,
  onClose,
  onAfterSave,
  apiSetup,
}: CredentialsPanelProps) {
  const titleId = useId();
  const [values, setValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setValues({});
    }
  }, [open]);

  const setField = useCallback((id: string, v: string) => {
    setValues((p) => ({ ...p, [id]: v }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);
    setSaving(true);
    try {
      const res = await fetch(
        `/api/integrations/${encodeURIComponent(platformId)}/credentials`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fields: values }),
        },
      );
      if (!res.ok) {
        let msg = `Save failed (${res.status})`;
        try {
          const j = (await res.json()) as { message?: string };
          if (j.message) msg = j.message;
        } catch {
          /* ignore */
        }
        if (
          (res.status === 502 || res.status === 503 || res.status === 504) &&
          apiSetup
        ) {
          msg = `Could not reach apps/api (try ${apiSetup.defaultLocalApiUrl} — is the API running?). ${msg}`;
        }
        setSaveError(msg);
        return;
      }
      await onAfterSave?.();
      onClose();
    } catch {
      setSaveError("Network error while saving credentials.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label="Close panel"
        className={`fixed inset-0 z-[60] bg-slate-950/70 backdrop-blur-sm transition-opacity duration-200 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col border-l border-slate-800/90 bg-slate-950 shadow-2xl ring-1 ring-white/[0.04] transition-transform duration-200 ease-out ${
          open ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-800/80 px-4 py-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-sky-500/90">
              {mode === "connect" ? "Connect" : "Manage connection"}
            </p>
            <h2 id={titleId} className="text-lg font-semibold text-white">
              {platformName}
            </h2>
            <p className="mt-1 text-[11px] leading-snug text-slate-500">
              Reference: <span className="font-mono text-slate-400">{platformId}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-800/80 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {apiSetup && !apiSetup.apiUrlExplicit ? (
              <div className="rounded-lg border border-amber-500/25 bg-amber-950/20 p-3 text-[11px] leading-relaxed text-amber-100/90">
                <p className="font-semibold text-amber-200/95">Integration API fallback</p>
                <p className="mt-1 text-amber-100/85">
                  <span className="font-mono text-amber-200/90">API_URL</span> is not set in{" "}
                  <span className="font-mono">apps/dashboard/.env.local</span>. Using the local
                  default{" "}
                  <span className="font-mono text-amber-200/90">{apiSetup.defaultLocalApiUrl}</span>
                  . Add <span className="font-mono">API_URL=…</span> there to target your Fastify
                  API explicitly (required for non-local URLs; see README).
                </p>
              </div>
            ) : null}
            <div className="flex gap-2 rounded-lg border border-sky-500/20 bg-sky-950/20 p-3">
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-sky-400/80" />
              <p className="text-[11px] leading-relaxed text-sky-100/80">
                This form only calls same-origin{" "}
                <span className="font-mono text-sky-200/90">/api/integrations/…</span>; Next.js
                forwards the body to apps/api on the server. Secrets are never stored in the
                browser and are persisted{" "}
                <span className="font-medium text-sky-200">encrypted on the server only</span>.
              </p>
            </div>

            {fields.length === 0 ? (
              <p className="rounded-md border border-dashed border-slate-700/80 bg-slate-900/40 px-3 py-6 text-center text-[12px] text-slate-500">
                No credential fields configured for this platform in mock data.
              </p>
            ) : null}
            {fields.map((f) => (
              <label key={f.id} className="block">
                <span className="mb-1 block text-[11px] font-medium text-slate-400">
                  {f.label}
                </span>
                {f.type === "textarea" ? (
                  <textarea
                    name={f.id}
                    autoComplete="off"
                    rows={3}
                    placeholder={f.placeholder}
                    value={values[f.id] ?? ""}
                    onChange={(e) => setField(f.id, e.target.value)}
                    className="w-full rounded-md border border-slate-700/80 bg-slate-900/80 px-2.5 py-2 text-[13px] text-white placeholder:text-slate-600 focus:border-sky-500/50 focus:outline-none focus:ring-1 focus:ring-sky-500/30"
                  />
                ) : (
                  <input
                    name={f.id}
                    type={f.type}
                    autoComplete="off"
                    placeholder={f.placeholder}
                    value={values[f.id] ?? ""}
                    onChange={(e) => setField(f.id, e.target.value)}
                    className="w-full rounded-md border border-slate-700/80 bg-slate-900/80 px-2.5 py-2 text-[13px] text-white placeholder:text-slate-600 focus:border-sky-500/50 focus:outline-none focus:ring-1 focus:ring-sky-500/30"
                  />
                )}
                {f.hint ? (
                  <p className="mt-1 text-[10px] text-slate-500">{f.hint}</p>
                ) : null}
              </label>
            ))}
          </div>

          <div className="border-t border-slate-800/80 bg-slate-950/90 px-4 py-3">
            {saveError ? (
              <p
                className="mb-3 rounded-md border border-amber-500/25 bg-amber-950/20 px-2 py-1.5 text-[11px] text-amber-100/90"
                role="alert"
              >
                {saveError}
              </p>
            ) : (
              <p className="mb-3 text-[10px] text-slate-600">
                Submits to{" "}
                <code className="rounded bg-slate-900 px-1 text-slate-500">
                  POST /api/integrations/…/credentials
                </code>{" "}
                — server-side proxy to Fastify; credentials never leave your network edge except
                to your API.
              </p>
            )}
            <div className="flex gap-2">
              <button
                type="button"
                disabled={saving}
                onClick={onClose}
                className="flex-1 rounded-md border border-slate-700/80 py-2 text-[13px] font-medium text-slate-300 transition hover:bg-slate-800/80 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving || fields.length === 0}
                className="flex-1 rounded-md bg-sky-600 py-2 text-[13px] font-semibold text-white transition hover:bg-sky-500 disabled:opacity-50"
              >
                {saving ? "Saving…" : mode === "connect" ? "Connect & save" : "Save changes"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
