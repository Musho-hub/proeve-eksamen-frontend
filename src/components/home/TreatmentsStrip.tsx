"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import useRequestData from "@/hooks/useRequestData";
import type { Treatment } from "@/types/treatment";
import { apiImage } from "@/lib/baseUrl";
import RequestState from "../ui/RequestState";

/**
 * Returns `count` random items from an array.
 * Implementation detail: shuffles a copy using a Fisher–Yates style swap loop, then slices.
 */
function pickRandom<T>(arr: T[], count: number) {
  const copy = [...arr]; // copy so we don't mutate the original array from state
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]]; // swap
  }
  return copy.slice(0, count);
}

export default function TreatmentsStrip() {
  /**
   * Fetch treatments from the backend.
   * This strip then displays a random selection as image tiles.
   */
  const { makeRequest, data, loading, error } = useRequestData<Treatment[]>();

  // The 4 selected treatments we actually render in this strip.
  const [randomFour, setRandomFour] = useState<Treatment[]>([]);

  useEffect(() => {
    // Fetch treatments when the component mounts.
    makeRequest("/treatment");
  }, [makeRequest]);

  useEffect(() => {
    /**
     * When treatments arrive, pick 4 random ones.
     * This runs again if `data` changes (e.g. new treatments added from admin).
     */
    if (data?.length) {
      setRandomFour(pickRandom(data, 4));
    }
  }, [data]);

  return (
    <section className="py-6">
      {/* Standardized loading/error UI */}
      <RequestState loading={loading} error={error} className="px-6 text-sm" />

      {/* Empty state (only when not loading and no error) */}
      {!loading && !error && randomFour.length === 0 && (
        <p className="px-6 text-sm text-gray-500">No treatments available.</p>
      )}

      <div className="grid grid-cols-2 gap-1 md:grid-cols-4">
        {randomFour.map((t) => {
          const imgUrl = apiImage(`/images/treatment/${t.image}`);

          return (
            <Link
              key={t._id}
              href="/service"
              className="group relative block aspect-3/4 overflow-hidden"
              aria-label={`Go to services from ${t.title}`}
            >
              <Image
                src={imgUrl}
                alt={t.title}
                fill
                unoptimized
                className="object-cover transition-transform duration-300"
                sizes="(max-width: 768px) 50vw, 25vw"
              />

              {/* Hover overlay tint */}
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-(--accent)/50" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
