"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import useRequestData from "@/hooks/useRequestData";
import type { Recommendation } from "@/types/recommendation";
import { apiImage } from "@/lib/baseUrl";
import RequestState from "../ui/RequestState";

export default function RecommendationsSlider() {
  /**
   * Loads a small list of recommendations from the backend.
   * This component rotates through them like a simple slider/carousel.
   */
  const { makeRequest, data, loading, error } =
    useRequestData<Recommendation[]>();

  // Current slide index (0..slides.length-1).
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Fetch 3 recommendations (endpoint includes the count in the URL).
    makeRequest("/recommendation/antal/3");
  }, [makeRequest]);

  // Normalize to an array so the rest of the component can rely on `slides.length`.
  const slides = data ?? [];

  // The recommendation currently being shown.
  const current = slides[index];

  /**
   * When paused is true (mouse over), the auto-rotation stops.
   * This prevents the slide changing while the user is reading.
   */
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    // Don't start the timer unless we actually have slides and we're not paused.
    if (!slides.length || paused) return;

    /**
     * Auto-advance:
     * - every 5 seconds, move to the next index
     * - modulo keeps the index looping back to 0 at the end
     */
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5000);

    // Cleanup: remove interval when slides change, paused changes, or component unmounts.
    return () => clearInterval(id);
  }, [slides.length, paused]);

  return (
    <div
      // Pause rotation while the user hovers the slider area.
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <section className="bg-(--soft) py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <img
            src="/images/ui/icons/quote.png"
            alt=""
            className="mx-auto h-10 w-10 opacity-80"
          />

          {/* Standardized loading/error UI */}
          <RequestState loading={loading} error={error} className="text-sm" />

          {current && (
            /**
             * Whole slide is clickable:
             * Link to the full recommendation page.
             */
            <Link href="/recommendation" className="group block">
              <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-gray-700 transition group-hover:text-gray-900">
                “{current.content}”
              </p>

              <div className="mt-8 flex flex-col items-center gap-6">
                <Image
                  src={apiImage(`/images/recommendation/${current.image}`)}
                  alt={current.name}
                  width={56}
                  height={56}
                  unoptimized
                  className="h-14 w-14 rounded-full object-cover"
                />

                <div className="flex gap-1 items-center justify-center">
                  <p className="font-semibold text-gray-900">{current.name},</p>
                  <p className="text-sm text-gray-600">{current.title}</p>
                </div>
              </div>
            </Link>
          )}

          {/**
           * Dots navigation:
           * Only show if there is more than one slide.
           */}
          {slides.length > 1 && (
            <div className="mt-10 flex items-center justify-center gap-3">
              <div className="flex gap-2">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    className={`h-2.5 w-2.5 rounded-full ${
                      i === index
                        ? "bg-(--accent)"
                        : "bg-(--accent)/50 hover:bg-(--accent)/70"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
