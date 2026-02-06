"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import RichTextEditor from "@/components/admin/RichTextEditor";

// Type for the About data returned/updated by API.
type About = { _id: string; title: string; content: string; __v?: number };

export default function AdminAboutPage() {
  // About document being edited (null until fetched).
  const [data, setData] = useState<About | null>(null);

  // UI flags for async actions.
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Simple UI feedback messages.
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  /**
   * Fetches the current About values from the backend and stores it in state(data).
   * try/finally ensures `loading` is turned off even if the request fails.
   */
  async function load() {
    setLoading(true);
    try {
      const res = await api.get<About>("/about");
      setData(res.data);
    } finally {
      setLoading(false);
    }
  }

  // Fetch once when the page mounts.
  useEffect(() => {
    load();
  }, []);

  /**
   * Sends the edited about fields to the admin endpoint.
   * Uses FormData because the endpoint accepts multipart form payloads.
   */
  async function save() {
    if (!data) return;
    setSubmitting(true);
    setMsg(null);
    setErr(null);

    try {
      const fd = new FormData();
      fd.append("title", data.title);
      fd.append("content", data.content);

      // Update route for the About content.
      await api.put("/about/admin", fd);

      setMsg("About updated");

      // Reload to reflect the server-stored version after saving.
      await load();
    } catch (e: any) {
      // Prefer backend-provided error text; fall back to a generic message.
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
      <h1 className="text-4xl font-semibold text-gray-900">Admin • About</h1>
      <p className="mt-3 text-gray-600">Edit About title and HTML content.</p>
      
      {/* Status feedback area (only renders when msg/err is set). */}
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

      {/* Dont show the editor until the GET request has finished and data exists. */}
      {loading || !data ? (
        <p className="mt-8 text-gray-600">Loading…</p>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {/* Controlled input: state -> input value, and input -> state on change. */}
            <input
              value={data.title}
              onChange={(e) =>
                setData((p) => (p ? { ...p, title: e.target.value } : p))
              }
              className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-(--accent)"
            />

            <button
              type="button"
              disabled={submitting}
              onClick={save}
              className="rounded-full bg-(--accent) px-7 py-3 text-sm font-semibold uppercase text-white hover:opacity-90 disabled:opacity-60"
            >
              {submitting ? "Saving…" : "Save"}
            </button>
          </div>

          <div>
            {/* Controlled editor: stores the editor output in `data.content`. */}
            <RichTextEditor
              value={data.content}
              onChange={(v) => setData((p) => (p ? { ...p, content: v } : p))}
              rows={12}
            />
          </div>
        </div>
      )}
    </div>
  );
}
