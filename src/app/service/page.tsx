import type { Treatment } from "@/types/treatment";
import TreatmentsGrid from "@/components/service/TreatmentsGrid";

/**
 * Services page (server component).
 * Fetches treatments from the backend and passes them into TreatmentsGrid.
 */
export default async function ServicePage() {
  // Base API URL (env in production, localhost fallback for development).
  const base = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5029";

  /**
   * Fetch treatments directly from the backend.
   * cache: "no-store" ensures this page always shows the latest data (no caching).
   */
  const res = await fetch(`${base}/treatment`, { cache: "no-store" });

  /**
   * If the request failed, return a simple error state instead of breaking the page.
   * (Keeps the UI predictable during testing.)
   */
  if (!res.ok) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="text-4xl font-semibold text-gray-900">Services</h1>
        <p className="mt-4 text-red-600">
          Failed to get treatments (status: {res.status})
        </p>
      </div>
    );
  }

  // Parse JSON into a typed array (Treatment[]).
  const treatments: Treatment[] = await res.json();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="mt-4 text-4xl font-semibold text-gray-900">
          Treatments & Procedures
        </h1>
        <p className="mt-4 text-gray-600">
          Explore our full menu of treatments. Click “Read more” to see the full
          description.
        </p>
      </div>

      {/* Render the list using a dedicated component (keeps this page focused on data fetching). */}
      <div className="mt-12">
        <TreatmentsGrid treatments={treatments} />
      </div>
    </div>
  );
}
