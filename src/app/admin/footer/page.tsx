"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import type { Footer } from "@/types/footer";

export default function AdminFooterPage() {
  // Footer data from the API (null until fetched).
  const [data, setData] = useState<Footer | null>(null);

  // UI state for async actions.
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Status messages shown in the UI.
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  /**
   * Fetches the current Footer values from the backend and stores it in state(data).
   * `finally` guarantees `loading` is turned off even if the request fails.
   */
  async function load() {
    setLoading(true);
    try {
      const res = await api.get<Footer>("/footer");
      setData(res.data);
    } finally {
      setLoading(false);
    }
  }

  // Load once on mount.
  useEffect(() => {
    load();
  }, []);

  /**
   * Sends the edited footer fields to the admin endpoint.
   * Uses FormData because the endpoint accepts multipart form payloads.
   */
  async function save() {
    if (!data) return;

    setSubmitting(true);
    setMsg(null);
    setErr(null);

    try {
      // Build a multipart payload with all footer fields.
      const fd = new FormData();
      fd.append("name", data.name);
      fd.append("cvr", data.cvr);
      fd.append("address", data.address);
      fd.append("zipncity", data.zipncity);
      fd.append("phone", data.phone);
      fd.append("email", data.email);
      fd.append("openinghours", data.openinghours);

      // Admin update route for footer content.
      await api.put("/footer/admin", fd);

      setMsg("Footer updated");

      // Reload so the UI matches what the server stored.
      await load();
    } catch (e: any) {
      // Prefer backend error text; fall back to generic error message.
      setErr(
        e?.response?.data?.error ||
          e?.response?.data?.message ||
          e?.message ||
          "Update failed",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900">Admin • Footer</h1>
      <p className="mt-3 text-gray-600">Edit footer company details.</p>

      {/* Feedback messages (only render if msg/err exists). */}
      {(msg || err) && (
        <div className="mt-6 flex gap-4">
          {msg && (
            <p className="border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {msg}
            </p>
          )}
          {err && (
            <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {err}
            </p>
          )}
        </div>
      )}

      {/* Guard: dont show the form until the footer data is loaded. */}
      {loading || !data ? (
        <p className="mt-8 text-gray-600">Loading…</p>
      ) : (
        <div className="mt-10 rounded-2xl bg-(--soft) p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {/* 
            * Generate inputs from a list:
            *   - Avoids repeating the same <input> code 6 times.
            *   - Each entry provides the field name (key) + placeholder label.
            */}
            {[
              ["name", "Company name"],
              ["cvr", "CVR"],
              ["address", "Address"],
              ["zipncity", "Zip & City"],
              ["phone", "Phone"],
              ["email", "Email"],
            ].map(([key, label]) => (
              <input
                key={key}
                /**
                 * Dynamic property access:
                 *   - `key` is a string like "name" or "email". 
                 *   - `(data as any)[key]` reads the matching field.
                 *   - `?? ""` prevents uncontrolled/controlled warnings if a value is missing.
                 */
                value={(data as any)[key] ?? ""}
                onChange={(e) =>
                    /**
                     * Immutable update:
                     *   - Copy the old object and replace only the field referenced by `key`.
                     *   - `as Footer` keeps TypeScript satisfied after using `[key]`.
                     */
                  setData((p) =>
                    p ? ({ ...p, [key]: e.target.value } as Footer) : p,
                  )
                }
                placeholder={label}
                className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-(--accent)"
              />
            ))}

            {/* Textarea for opening hours */}
            <textarea
              value={data.openinghours}
              onChange={(e) =>
                setData((p) => (p ? { ...p, openinghours: e.target.value } : p))
              }
              placeholder="Opening hours"
              rows={4}
              className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-(--accent) sm:col-span-2"
            />
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={save}
            className="mt-6 rounded-full bg-(--accent) px-7 py-3 text-sm font-semibold uppercase text-white hover:opacity-90 disabled:opacity-60"
          >
            {submitting ? "Saving…" : "Save"}
          </button>
        </div>
      )}
    </div>
  );
}
