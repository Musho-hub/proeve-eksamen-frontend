"use client";

import { useEffect, useMemo, useState } from "react";
import useRequestData from "@/hooks/useRequestData";
import type { Hero as HeroType } from "@/types/hero";
import VideoModal from "../ui/VideoModal";
import RequestState from "../ui/RequestState";

export default function Hero() {
  /**
   * Loads hero items from the backend.
   * Admin side controls these via the hero admin page (create/edit/delete + show=true).
   */
  const { makeRequest, data, loading, error } = useRequestData<HeroType[]>();

  // Controls whether the VideoModal is visible.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Fetch hero list when the component mounts.
    makeRequest("/hero");
  }, [makeRequest]);

  /**
   * Choose which hero to display:
   * - Prefer the one where show === true
   * - Fallback: show the first hero in the array (if none is marked show=true)
   *
   * useMemo keeps this selection tied to `data` (recomputes only when data changes).
   */
  const hero = useMemo(() => data?.find((h) => h.show) ?? data?.[0], [data]);

  return (
    <section className="relative overflow-hidden py-30">
      <div className="mx-auto flex max-w-6xl items-center gap-10 px-6 pb-16 pt-2">
        <div>
          {/* Standardized loading/error UI */}
          <RequestState loading={loading} error={error} className="text-sm" />

          {hero && (
            <>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">
                {hero.title1}
              </p>

              <h1 className="mt-4 text-4xl font-semibold leading-tight text-gray-900 sm:text-5xl">
                {hero.title2}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600">
                {hero.content}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                {/* In-page anchor jump to the appointment section on the same page */}
                <a
                  href="#appointment"
                  className="rounded-full bg-(--accent) px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
                >
                  Reserve now
                </a>

                {/* Opens the video modal */}
                <button
                  onClick={() => setOpen(true)}
                  className="text-sm font-semibold text-gray-800 hover:text-rose-500 cursor-pointer outline-0"
                >
                  Watch our story →
                </button>

                {/**
                 * Only render the VideoModal if:
                 * - the hero has a link (URL), and
                 * - `open` decides whether it is currently visible
                 */}
                {hero?.link && (
                  <VideoModal
                    open={open}
                    onClose={() => setOpen(false)}
                    url={hero.link}
                  />
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
