import { z } from "zod";

/**
 * Zod schema for validating the appointment form.
 * Used client-side before sending the booking to the backend.
 */
export const appointmentSchema = z.object({
  // Require at least 2 characters so empty/1-letter names fail validation.
  name: z.string().min(2, "Name must be at least 2 characters"),

  // Email must have a valid email format.
  // (This message is shown in the UI when validation fails.)
  email: z.email("Enter a valid email"),

  // Simple length check for phone number (format rules are kept minimal).
  phone: z.string().min(6, "Phone is too short"),

  // date/time come from <input type="date"> and <input type="time"> (strings).
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),

  // Optional free-text notes.
  notes: z.string().optional(),

  // Treatment is required (stores the selected treatment id from the dropdown).
  treatment: z.string().min(1, "Please select a service"),
});

/**
 * TypeScript type generated from the schema.
 * Keeps form state type in sync with the validation rules.
 */
export type AppointmentFormValues = z.infer<typeof appointmentSchema>;
