"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo } from "react";
import useRequestData from "@/hooks/useRequestData";
import type { Treatment } from "@/types/treatment";
import { apiImage } from "@/lib/baseUrl";
import { htmlToText, truncate } from "@/lib/text";
import RequestState from "../ui/RequestState";

export default function PopularProcedures() {
  /**
   * Fetches the treatment list from the backend.
   * Admin side controls these via the treatment admin page.
   */
  const { makeRequest, data, loading, error } = useRequestData<Treatment[]>();

  useEffect(() => {
    // Fetch treatments when the component mounts.
    makeRequest("/treatment");
  }, [makeRequest]);

  /**
   * Only show 3 cards on the home page.
   * useMemo keeps this derived list tied to `data` (recomputes only when data changes).
   */
  const firstThree = useMemo(() => (data ? data.slice(0, 3) : []), [data]);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mt-4 text-3xl font-semibold text-gray-900 sm:text-4xl">
            Popular Procedures
          </h2>
          <p className="mt-4 text-gray-600">
            We offer a selection of relaxing treatments. Choose one that fits
            you.
          </p>
        </div>

        {/* Standardized loading/error UI */}
        <RequestState loading={loading} error={error} className="text-sm" />

        {firstThree.length > 0 && (
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {firstThree.map((t) => {
              /**
               * Build image URL from:
               * - base API URL
               * - backend image folder for treatments
               * - filename stored in the treatment
               */
              const imgUrl = apiImage(`/images/treatment/${t.image}`);

              /**
               * Preview text:
               * - t.content is HTML (from RichTextEditor)
               * - strip tags -> truncate for a short excerpt
               */
              const excerpt = truncate(htmlToText(t.content), 170);

              return (
                <section
                  key={t._id}
                  className="group overflow-hidden p-4 shadow-sm inset-shadow-sm transition hover:shadow-md"
                >
                  <div className="relative h-70 w-full bg-gray-100">
                    <Image
                      src={imgUrl}
                      alt={t.title}
                      fill
                      unoptimized
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>

                  <article className="p-6 text-center">
                    <h3 className="text-xl font-semibold text-gray-900">
                      {t.title}
                    </h3>

                    <p className="mt-3 text-sm text-gray-600">{excerpt}</p>

                    {/* Goes to the full services page where all treatments are listed */}
                    <Link
                      href="/service"
                      className="mt-6 inline-block rounded-full px-6 py-2 text-sm uppercase font-semibold bg-gray-800 text-white group-hover:bg-(--accent)"
                    >
                      Read more
                    </Link>
                  </article>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
