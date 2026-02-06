"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import type { AppointmentPayload } from "@/types/appointment";
import type { Treatment } from "@/types/treatment";
import { appointmentSchema } from "@/lib/validation/appointment";

/**
 * Field-level errors keyed by form field name.
 * Example: { email: "Invalid email", date: "Required" }
 */
type FieldErrors = Partial<Record<keyof AppointmentPayload, string>>;

export default function AppointmentSection() {
  // Treatments are loaded to populate the "SELECT SERVICE" dropdown.
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [loadingTreatments, setLoadingTreatments] = useState(false);

  // Controlled form state (each input reads from / writes to this object).
  const [form, setForm] = useState<AppointmentPayload>({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    notes: "",
    treatment: "",
  });

  // UI state for submit + feedback.
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  /**
   * fieldErrors: current validation messages per field
   * touched: tracks which fields the user has visited (so we don’t show errors immediately)
   */
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof AppointmentPayload, boolean>>
  >({});

  useEffect(() => {
    // Fetch treatments once so the dropdown can show real services.
    (async () => {
      try {
        setLoadingTreatments(true);
        const res = await api.get<Treatment[]>("/treatment");
        setTreatments(res.data);
      } catch (e: any) {
        console.error(e);
      } finally {
        setLoadingTreatments(false);
      }
    })();
  }, []);

  /**
   * Validates the full form using appointmentSchema (Zod).
   * Returns an object mapping field -> message (one message per field).
   */
  function validate(nextForm: AppointmentPayload): FieldErrors {
    const parsed = appointmentSchema.safeParse(nextForm);
    if (parsed.success) return {};

    const fe: FieldErrors = {};

    // Convert Zod issues array into { fieldName: "message" }.
    for (const issue of parsed.error.issues) {
      const key = issue.path?.[0] as keyof AppointmentPayload | undefined;

      // Only store the first error per field (prevents multiple messages stacking).
      if (key && !fe[key]) fe[key] = issue.message;
    }
    return fe;
  }

  /**
   * One change handler for inputs/select/textarea.
   * Uses the input "name" attribute to decide which field to update.
   */
  function onChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = e.target;

    setForm((prev) => {
      // Immutable update: copy old form and replace only the changed field.
      const next = { ...prev, [name]: value } as AppointmentPayload;

      // Live validation: update fieldErrors as the user types/changes values.
      setFieldErrors(validate(next));

      return next;
    });
  }

  /**
   * Marks a field as "touched" so its error can be shown.
   * (Used on blur, not on first render.)
   */
  function onBlur(name: keyof AppointmentPayload) {
    setTouched((t) => ({ ...t, [name]: true }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Clear old messages before a new submit attempt.
    setSuccessMsg(null);
    setErrorMsg(null);

    // Validate before sending anything to the backend.
    const nextErrors = validate(form);
    setFieldErrors(nextErrors);

    // Mark everything as touched so all missing/invalid fields show their messages on submit.
    setTouched({
      name: true,
      email: true,
      phone: true,
      date: true,
      time: true,
      notes: true,
      treatment: true,
    });

    // Block submit if there are validation errors.
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);

    try {
      /**
       * Build FormData payload for the appointment endpoint.
       * (Matches the backend route expecting multipart/form-data.)
       */
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("email", form.email);
      fd.append("phone", form.phone);
      fd.append("date", form.date);

      /**
       * Time normalization:
       * <input type="time"> usually returns "HH:MM".
       * This converts it to "HH:MM:SS" when it's missing seconds.
       */
      const time = form.time.length === 5 ? `${form.time}:00` : form.time;
      fd.append("time", time);

      // Notes is optional; backend still receives an empty string if not provided.
      fd.append("notes", form.notes ?? "");

      // treatment stores the selected Treatment _id from the dropdown.
      fd.append("treatment", form.treatment);

      await api.post("/appointment/", fd);

      // Success: show message + reset form and validation UI.
      setSuccessMsg("Thanks! Your appointment has been sent.");
      setForm({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        notes: "",
        treatment: "",
      });
      setTouched({});
      setFieldErrors({});
    } catch (err: any) {
      // Prefer backend message; fall back to a generic message.
      const msg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        err?.message ||
        "Something went wrong.";
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="appointment" className="py-20">
      <div className="grid grid-cols-1 items-stretch lg:grid-cols-5">
        {/* Decorative/illustration image (desktop only). */}
        <div className="relative col-span-2 hidden overflow-hidden bg-gray-100 lg:block">
          <img
            src="/images/ui/deco/appointment-img.jpg"
            alt="Appointment"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex items-center bg-(--soft) col-span-1 lg:col-span-3">
          {/* Form uses controlled inputs + onSubmit handler above. */}
          <form
            onSubmit={onSubmit}
            className="w-full lg:w-3/4 px-16 py-20 space-y-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  onBlur={() => onBlur("name")}
                  placeholder="NAME"
                  className="w-full py-3 border-b-2 border-(--muted)/30 text-sm focus:outline-2 outline-(--muted) focus:border-(--accent)/0"
                />
                {/* Only show error after the field has been touched. */}
                <div className="mt-2 min-h-6">
                  {touched.name && fieldErrors.name ? (
                    <span className="text-xs text-red-700">
                      {fieldErrors.name}
                    </span>
                  ) : null}
                </div>
              </div>
              <div>
                <input
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  onBlur={() => onBlur("email")}
                  placeholder="EMAIL ADDRESS"
                  type="email"
                  className="w-full py-3 border-b-2 border-(--muted)/30 text-sm focus:outline-2 outline-(--muted) focus:border-(--accent)/0"
                />
                <div className="mt-2 min-h-6">
                  {touched.email && fieldErrors.email ? (
                    <span className="text-xs text-red-700">
                      {fieldErrors.email}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={onChange}
                  onBlur={() => onBlur("phone")}
                  placeholder="PHONE NUMBER"
                  className="w-full py-3 border-b-2 border-(--muted)/30 text-sm focus:outline-2 outline-(--muted) focus:border-(--accent)/0"
                />
                <div className="mt-2 min-h-6">
                  {touched.phone && fieldErrors.phone ? (
                    <span className="text-xs text-red-700">
                      {fieldErrors.phone}
                    </span>
                  ) : null}
                </div>
              </div>
              <div>
                <select
                  name="treatment"
                  value={form.treatment}
                  onChange={onChange}
                  onBlur={() => onBlur("treatment")}
                  className={`w-full py-3 border-b-2 border-(--muted)/30 text-sm focus:outline-2 outline-(--muted) focus:border-(--accent)/0
                              ${form.treatment ? "text-gray-700" : "text-gray-400"}
                          `}
                >
                  <option value="" disabled>
                    SELECT SERVICE
                  </option>

                  {/* While loading, show a disabled option instead of an empty list. */}
                  {loadingTreatments ? (
                    <option disabled>Loading treatments...</option>
                  ) : (
                    treatments.map((t) => (
                      <option key={t._id} value={t._id}>
                        {t.title}
                      </option>
                    ))
                  )}
                </select>
                <div className="mt-2 min-h-6">
                  {touched.treatment && fieldErrors.treatment ? (
                    <span className="text-xs text-red-700">
                      {fieldErrors.treatment}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <input
                  name="date"
                  value={form.date}
                  onChange={onChange}
                  onBlur={() => onBlur("date")}
                  type="date"
                  className={`w-full py-3 border-b-2 border-(--muted)/30 text-sm focus:outline-2 outline-(--muted) focus:border-(--accent)/0
                        ${form.date ? "text-gray-700" : "text-gray-400"}
                    `}
                />
                <div className="mt-2 min-h-6">
                  {touched.date && fieldErrors.date ? (
                    <span className="text-xs text-red-700">
                      {fieldErrors.date}
                    </span>
                  ) : null}
                </div>
              </div>
              <div>
                <input
                  name="time"
                  value={form.time}
                  onChange={onChange}
                  onBlur={() => onBlur("time")}
                  type="time"
                  className={`w-full py-3 text-(--muted) border-b-2 border-(--muted)/30 text-sm focus:outline-2 outline-(--muted) focus:border-(--accent)/0
                        ${form.time ? "text-gray-700" : "text-gray-400"}
                    `}
                />
                <div className="mt-2 min-h-6">
                  {touched.time && fieldErrors.time ? (
                    <span className="text-xs text-red-700">
                      {fieldErrors.time}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div>
              <textarea
                name="notes"
                value={form.notes}
                onChange={onChange}
                onBlur={() => onBlur("notes")}
                placeholder="YOUR NOTES"
                rows={4}
                className="w-full py-3 border-b-2 border-(--muted)/30 text-sm focus:outline-2 outline-(--muted) focus:border-(--accent)/0 resize-none"
              />
              <div className="mt-2 min-h-6">
                {touched.notes && fieldErrors.notes ? (
                  <span className="text-xs text-red-700">
                    {fieldErrors.notes}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="flex gap-5">
              <button
                type="submit"
                disabled={submitting}
                className="rounded-full  bg-(--accent) uppercase px-7 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
              >
                {submitting ? "Sending…" : "Make an appointment"}
              </button>

              {/* Submit feedback messages */}
              {errorMsg && (
                <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {errorMsg}
                </p>
              )}

              {successMsg && (
                <p className="border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                  {successMsg}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
