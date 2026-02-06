import type { Recommendation } from "@/types/recommendation";
import Link from "next/link";

/**
 * Server page (async) that fetches recommendations and renders them.
 * No "use client" -> runs on the server by default in Next.js App Router.
 */
export default async function RecommendationPage() {
  // Base API URL (env in production, localhost fallback for development).
  const base = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5029";

  /**
   * Fetch recommendations directly from the backend.
   * cache: "no-store" ensures this page always shows the latest data (no caching).
   */
  const res = await fetch(`${base}/recommendation`, { cache: "no-store" });

  /**
   * If the request failed, render a simple error state instead of crashing the page.
   * res.status included for the HTTP status code during testing.
   */
  if (!res.ok) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="text-3xl font-semibold text-gray-900">
          Recommendations
        </h1>
        <p className="mt-4 text-red-600">
          Kunne ikke hente data (status: {res.status})
        </p>
      </div>
    );
  }

  // Parse JSON into a typed array (Recommendation[]).
  const data: Recommendation[] = await res.json();

  /**
   * Sort newest first by `created`.
   * - Spread into a new array so it doesnt mutate `data` (keeps intent clear).
   * - new Date(...).getTime() turns the date string into a number to compare.
   */
  const sorted = [...data].sort(
    (a, b) => new Date(b.created).getTime() - new Date(a.created).getTime(),
  );

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-gray-900">
          Recommendations
        </h1>
        {/* Internal navigation back to home. */}
        <Link href="/" className="text-sm font-semibold hover:text-(--accent)">
          ← Back
        </Link>
      </div>

      <div className="mt-10 space-y-6">
        {sorted.map((r) => (
          // key uses the database id so React can track each item reliably.
          <article
            key={r._id}
            className="rounded-2xl border bg-white p-6 shadow-sm"
          >
            {/* Quote content */}
            <p className="text-gray-700">“{r.content}”</p>
            
            {/* Name + title (title rendered as lighter secondary text) */}
            <p className="mt-4 font-semibold text-gray-900">
              {r.name}{" "}
              <span className="font-normal text-gray-600">— {r.title}</span>
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
