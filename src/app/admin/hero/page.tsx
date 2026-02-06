"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import type { Hero } from "@/types/hero";

type HeroForm = {
  title1: string;
  title2: string;
  content: string;
  link: string;
};

export default function AdminHeroPage() {
  // List of hero items from the API.
  const [items, setItems] = useState<Hero[]>([]);

  // UI state for async actions.
  const [loading, setLoading] = useState(true);

  // Status messages shown in the UI.
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  /**
   * Form state for creating a new hero.
   * Kept separate from edit state so create inputs don't change while editing an item.
   */
  const [createForm, setCreateForm] = useState<HeroForm>({
    title1: "",
    title2: "",
    content: "",
    link: "",
  });

  /**
   * Editing state:
   *   - `editingId` decides which hero row is currently in "edit mode".
   *   - `editForm` holds the temporary values while editing.
   */
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<HeroForm>({
    title1: "",
    title2: "",
    content: "",
    link: "",
  });

  /**
   * Fetches the current hero list from the backend and stores it in `items`.
   * `finally` guarantees `loading` is turned off even if the request fails.
   */
  async function load() {
    setLoading(true);
    try {
      const res = await api.get<Hero[]>("/hero");
      setItems(res.data);
    } finally {
      setLoading(false);
    }
  }

  // Load once on mount.
  useEffect(() => {
    load();
  }, []);

  // Clears previous success/error messages before a new action (create/edit/delete).
  function resetMessages() {
    setMsg(null);
    setErr(null);
  }

  /**
   * Create a new hero using values from `createForm`.
   * Uses FormData because the endpoint accepts multipart form payloads.
   */
  async function createHero() {
    resetMessages();
    try {
      const fd = new FormData();
      fd.append("title1", createForm.title1);
      fd.append("title2", createForm.title2);
      fd.append("content", createForm.content);
      fd.append("link", createForm.link);

      await api.post("/hero/admin", fd);

      setMsg("Hero created");

      // Reset the create form so the inputs become empty after success.
      setCreateForm({ title1: "", title2: "", content: "", link: "" });

      // Reload to show the new hero in the list.
      await load();
    } catch (e: any) {
      setErr(
        e?.response?.data?.error ||
          e?.response?.data?.message ||
          e?.message ||
          "Create failed",
      );
    }
  }

  /**
   * Switch a specific hero row into edit mode.
   * Copies the existing values into `editForm` so inputs start pre-filled.
   */
  function startEdit(h: Hero) {
    resetMessages();
    setEditingId(h._id);
    setEditForm({
      title1: h.title1,
      title2: h.title2,
      content: h.content,
      link: h.link,
    });
  }

  // Exit edit mode and clear edit form values.
  function cancelEdit() {
    setEditingId(null);
    setEditForm({ title1: "", title2: "", content: "", link: "" });
  }

  /**
   * Save the edited values for one hero.
   *   - Uses the current `editForm` state.
   *   - On success: exits edit mode and reloads the list.
   */
  async function saveEdit(id: string) {
    resetMessages();
    try {
      const fd = new FormData();
      fd.append("title1", editForm.title1);
      fd.append("title2", editForm.title2);
      fd.append("content", editForm.content);
      fd.append("link", editForm.link);

      await api.put(`/hero/admin/${id}`, fd);
      setMsg("Hero updated");
      cancelEdit();
      await load();
    } catch (e: any) {
      setErr(
        e?.response?.data?.error ||
          e?.response?.data?.message ||
          e?.message ||
          "Update failed",
      );
    }
  }

  /**
   * Delete a hero.
   *   - Uses confirm() to prevent accidental deletes.
   *   - On success: reloads the list.
   */
  async function remove(id: string) {
    resetMessages();
    if (!confirm("Delete this hero?")) return;
    try {
      await api.delete(`/hero/admin/${id}`);
      setMsg("Hero deleted");
      await load();
    } catch (e: any) {
      setErr(
        e?.response?.data?.error ||
          e?.response?.data?.message ||
          e?.message ||
          "Delete failed",
      );
    }
  }

  /**
   * Mark one hero as the "active" one (show=true).
   * The UI hides the button when `h.show` is already true.
   */
  async function setActive(id: string) {
    resetMessages();
    try {
      await api.patch(`/hero/admin/${id}`);
      setMsg("Active hero updated (show=true)");
      await load();
    } catch (e: any) {
      setErr(
        e?.response?.data?.error ||
          e?.response?.data?.message ||
          e?.message ||
          "PATCH failed",
      );
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900">Admin • Hero</h1>
      <p className="mt-3 text-gray-600">
        Create/edit/delete heroes and choose which one has show=true.
      </p>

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

      {/* Create */}
      <section className="mt-10 rounded-2xl bg-(--soft) p-8">
        <h2 className="text-xl font-semibold text-gray-900">Create new hero</h2>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {/* Controlled inputs: each onChange updates only one field in createForm */}
          <input
            value={createForm.title1}
            onChange={(e) =>
              setCreateForm((p) => ({ ...p, title1: e.target.value }))
            }
            placeholder="Title 1"
            className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-(--accent)"
          />
          <input
            value={createForm.title2}
            onChange={(e) =>
              setCreateForm((p) => ({ ...p, title2: e.target.value }))
            }
            placeholder="Title 2"
            className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-(--accent)"
          />
          <input
            value={createForm.link}
            onChange={(e) =>
              setCreateForm((p) => ({ ...p, link: e.target.value }))
            }
            placeholder="Link (youtube, etc.)"
            className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-(--accent) sm:col-span-2"
          />
          <textarea
            value={createForm.content}
            onChange={(e) =>
              setCreateForm((p) => ({ ...p, content: e.target.value }))
            }
            placeholder="Content"
            rows={4}
            className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-(--accent) sm:col-span-2"
          />
        </div>

        <button
          type="button"
          onClick={createHero}
          className="mt-6 rounded-full bg-(--accent) px-7 py-3 text-sm font-semibold uppercase text-white hover:opacity-90"
        >
          Create
        </button>
      </section>

      {/* List */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-gray-900">All heroes</h2>

        {loading ? (
          <p className="mt-6 text-gray-600">Loading…</p>
        ) : (
          <div className="mt-6 space-y-6">
            {items.map((h) => {
              // Only the hero with id === editingId renders the edit form.
              const isEditing = editingId === h._id;

              return (
                <article
                  key={h._id}
                  className="rounded-2xl bg-white p-6 shadow-sm"
                >
                  {!isEditing ? (
                    <>
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">
                            {h.show ? "Active (show=true)" : "Inactive"}
                          </p>
                          <h3 className="mt-2 text-xl font-semibold text-gray-900">
                            {h.title1}
                          </h3>
                          <p className="text-gray-600">{h.title2}</p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                          {/* Only show "Set active" for inactive heroes. */}
                          {!h.show && (
                            <button
                              type="button"
                              onClick={() => setActive(h._id)}
                              className="rounded-full bg-(--accent) px-5 py-2 text-xs font-semibold uppercase text-white hover:opacity-90"
                            >
                              Set active
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => startEdit(h)}
                            className="rounded-full border px-5 py-2 text-xs font-semibold uppercase hover:border-(--accent) hover:text-(--accent)"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => remove(h._id)}
                            className="rounded-full border px-5 py-2 text-xs font-semibold uppercase text-red-700 hover:border-red-300"
                          >
                            Delete
                          </button>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-7 text-gray-700">
                        {h.content}
                      </p>
                      <p className="mt-3 text-sm text-gray-600">
                        Link: <span className="break-all">{h.link}</span>
                      </p>
                    </>
                  ) : (
                    <>
                      {/* Edit form for this hero (controlled inputs bound to editForm). */}
                      <div className="grid gap-5 sm:grid-cols-2">
                        <input
                          value={editForm.title1}
                          onChange={(e) =>
                            setEditForm((p) => ({
                              ...p,
                              title1: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-(--accent)"
                        />
                        <input
                          value={editForm.title2}
                          onChange={(e) =>
                            setEditForm((p) => ({
                              ...p,
                              title2: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-(--accent)"
                        />
                        <input
                          value={editForm.link}
                          onChange={(e) =>
                            setEditForm((p) => ({ ...p, link: e.target.value }))
                          }
                          className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-(--accent) sm:col-span-2"
                        />
                        <textarea
                          value={editForm.content}
                          onChange={(e) =>
                            setEditForm((p) => ({
                              ...p,
                              content: e.target.value,
                            }))
                          }
                          rows={4}
                          className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-(--accent) sm:col-span-2"
                        />
                      </div>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => saveEdit(h._id)}
                          className="rounded-full bg-(--accent) px-6 py-2 text-xs font-semibold uppercase text-white hover:opacity-90"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="rounded-full border px-6 py-2 text-xs font-semibold uppercase hover:border-(--accent) hover:text-(--accent)"
                        >
                          Cancel
                        </button>
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
