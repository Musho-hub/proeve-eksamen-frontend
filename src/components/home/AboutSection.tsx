"use client";

import Link from "next/link";
import { useEffect } from "react";
import useRequestData from "@/hooks/useRequestData";
import type { About } from "@/types/about";
import RequestState from "../ui/RequestState";

export default function AboutSection() {
  /**
   * useRequestData handles:
   * - loading/error state
   * - storing the last successful response in `data`
   */
  const { makeRequest, data, loading, error } = useRequestData<About>();

  useEffect(() => {
    // Fetch the About content when this section mounts.
    makeRequest("/about");
  }, [makeRequest]); // makeRequest is stable (useCallback), so this runs once on mount.

  return (
    <section className="relative py-20">
      {/* Decorative images (not interactive, hidden on small screens). */}
      <img
        src="/images/ui/deco/jasmine.png"
        alt=""
        className="pointer-events-none absolute right-10 top-10 -z-10 hidden h-24 opacity-80 lg:block"
      />
      <img
        src="/images/ui/deco/china-rose.png"
        alt=""
        className="pointer-events-none absolute left-10 bottom-6 -z-10 hidden h-20 opacity-80 lg:block"
      />

      <div className="mx-auto max-w-3xl px-6 text-center">
        <img
          src="/images/ui/deco/butterfly.png"
          alt=""
          className="mx-auto h-10 w-10 opacity-90"
        />

        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">
          About our spa center
        </p>

        {/* Standardized loading/error UI */}
        <RequestState loading={loading} error={error} className="text-sm" />

        {data && (
          <>
            <h2 className="mt-5 text-3xl font-semibold text-gray-900 sm:text-4xl">
              {data.title}
            </h2>

            <div
              className="prose prose-sm mx-auto mt-6 max-w-2xl text-gray-600 prose-strong:text-gray-900"
              dangerouslySetInnerHTML={{ __html: data.content }}
            />

            <Link
              href="/feature"
              className="mt-10 inline-block rounded-full bg-(--accent) px-7 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              Read more
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
