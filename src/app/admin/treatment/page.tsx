"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import RichTextEditor from "@/components/admin/RichTextEditor";
import type { Treatment } from "@/types/treatment";
import { apiImage } from "@/lib/baseUrl";

type FormState = {
  title: string;
  content: string;
  imageFile: File | null; // local file chosen in <input type="file"> (not the existing server filename)
};

export default function AdminTreatmentPage() {
  /**
   * Base URL used to build the public image src for each treatment card.
   * (This is used only for displaying images in this admin page.)
   */

  // List of treatments from the API.
  const [items, setItems] = useState<Treatment[]>([]);

  // UI state for async actions.
  const [loading, setLoading] = useState(true);

  // Status messages shown in the UI.
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  /**
   * Create/edit are kept separate:
   *   - createForm controls the "create new treatment" inputs
   *   - editForm controls the inputs for the currently edited card
   */
  const [createForm, setCreateForm] = useState<FormState>({
    title: "",
    content: "",
    imageFile: null,
  });

  // Which treatment card is currently in edit mode.
  const [editingId, setEditingId] = useState<string | null>(null);

  const [editForm, setEditForm] = useState<FormState>({
    title: "",
    content: "",
    imageFile: null,
  });

  /**
   * Fetches the current treatment list from the backend and stores it in `items`.
   * `finally` guarantees `loading` is turned off even if the request fails.
   */
  async function load() {
    setLoading(true);
    try {
      const res = await api.get<Treatment[]>("/treatment");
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
   * Create a new treatment using values from `createForm`.
   * Uses FormData because the endpoint accepts multipart form payloads.
   */
  async function createTreatment() {
    resetMessages();
    try {
      const fd = new FormData();
      fd.append("title", createForm.title);
      fd.append("content", createForm.content);

      // Only append "image" if the user selected a file (otherwise backend just gets text fields).
      if (createForm.imageFile) fd.append("image", createForm.imageFile);

      await api.post("/treatment/admin", fd);

      setMsg("Treatment created");

      // Reset the create form so the inputs become empty after success.
      setCreateForm({ title: "", content: "", imageFile: null });

      // Reload to show the new treatment in the list.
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
   * Switch a specific treatment card into edit mode.
   * Copies the existing values into `editForm` so inputs start pre-filled.
   */
  function startEdit(t: Treatment) {
    resetMessages();
    setEditingId(t._id);
    setEditForm({
      title: t.title,
      content: t.content,

      // Start as null: user only uploads a new image if they pick a file.
      imageFile: null,
    });
  }

  // Exit edit mode and clear edit form values.
  function cancelEdit() {
    setEditingId(null);
    setEditForm({ title: "", content: "", imageFile: null });
  }

  /**
   * Save the edited values for one treatment.
   *   - Uses the current `editForm` state.
   *   - If no new file is selected, `image` is not appended (backend keeps existing image).
   */
  async function saveEdit(id: string) {
    resetMessages();
    try {
      const fd = new FormData();
      fd.append("title", editForm.title);
      fd.append("content", editForm.content);

      // Only upload an image if the admin selected a new file.
      if (editForm.imageFile) fd.append("image", editForm.imageFile);

      await api.put(`/treatment/admin/${id}`, fd);
      setMsg("Treatment updated");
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
   * Delete a treatment.
   *   - Uses confirm() to prevent accidental deletes.
   *   - On success: reloads the list.
   */
  async function remove(id: string) {
    resetMessages();
    if (!confirm("Delete this treatment?")) return;
    try {
      await api.delete(`/treatment/admin/${id}`);
      setMsg("Treatment deleted");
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

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-gray-900">
        Admin • Treatments
      </h1>
      <p className="mt-3 text-gray-600">
        Create, edit, and delete treatments (multipart + rich text).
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
        <h2 className="text-xl font-semibold text-gray-900">
          Create new treatment
        </h2>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <input
              value={createForm.title}
              onChange={(e) =>
                setCreateForm((p) => ({ ...p, title: e.target.value }))
              }
              placeholder="Title"
              className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-(--accent)"
            />

            <input
              type="file"
              accept="image/*"
              /**
               * e.target.files is a FileList. Take the first file (or null if none).
               * Storing the File in state lets it attach it to FormData on submit.
               */
              onChange={(e) =>
                setCreateForm((p) => ({
                  ...p,
                  imageFile: e.target.files?.[0] ?? null,
                }))
              }
              className="w-full rounded-xl border bg-white px-4 py-3 text-sm"
            />

            <button
              type="button"
              onClick={createTreatment}
              className="rounded-full bg-(--accent) px-7 py-3 text-sm font-semibold uppercase text-white hover:opacity-90"
            >
              Create
            </button>
          </div>

          <div>
            {/* Controlled editor: stores the editor output in `createForm.content`. */}
            <RichTextEditor
              value={createForm.content}
              onChange={(v) => setCreateForm((p) => ({ ...p, content: v }))}
              placeholder="Content (HTML allowed)…"
              rows={10}
            />
          </div>
        </div>
      </section>

      {/* List */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-gray-900">All treatments</h2>

        {loading ? (
          <p className="mt-6 text-gray-600">Loading…</p>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((t) => {
              const imgUrl = apiImage(`/images/treatment/${t.image}`);

              // Only the treatment with id === editingId renders the edit form.
              const isEditing = editingId === t._id;

              return (
                <article
                  key={t._id}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                  <div className="h-44 w-full bg-gray-100">
                    <img
                      src={imgUrl}
                      alt={t.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="p-6">
                    {!isEditing ? (
                      <>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {t.title}
                        </h3>
                        <div
                          className="mt-3 line-clamp-4 text-sm text-gray-600"
                          dangerouslySetInnerHTML={{ __html: t.content }}
                        />
                        <div className="mt-6 flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={() => startEdit(t)}
                            className="rounded-full border px-5 py-2 text-xs font-semibold uppercase hover:border-(--accent) hover:text-(--accent)"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => remove(t._id)}
                            className="rounded-full border px-5 py-2 text-xs font-semibold uppercase text-red-700 hover:border-red-300"
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <input
                          value={editForm.title}
                          onChange={(e) =>
                            setEditForm((p) => ({
                              ...p,
                              title: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-(--accent)"
                        />
                        <div className="mt-4">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              setEditForm((p) => ({
                                ...p,
                                imageFile: e.target.files?.[0] ?? null,
                              }))
                            }
                            className="w-full rounded-xl border bg-white px-4 py-3 text-sm"
                          />
                          {/* No file chosen => no "image" field in FormData => backend keeps current image */}
                          <p className="mt-2 text-xs text-gray-500">
                            Leave empty to keep current image.
                          </p>
                        </div>

                        <div className="mt-4">
                          {/* Controlled editor: stores the editor output in `editForm.content`. */}
                          <RichTextEditor
                            value={editForm.content}
                            onChange={(v) =>
                              setEditForm((p) => ({ ...p, content: v }))
                            }
                            rows={8}
                          />
                        </div>

                        <div className="mt-6 flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={() => saveEdit(t._id)}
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
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
