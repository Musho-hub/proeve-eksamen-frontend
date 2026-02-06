"use client";

import { useState } from "react";
import Image from "next/image";
import type { Treatment } from "@/types/treatment";
import ContentModal from "../ui/ContentModal";
import { apiImage } from "@/lib/baseUrl";
import { htmlToText, truncate } from "@/lib/text";

export default function TreatmentsGrid({
  treatments,
}: {
  // Treatments are fetched in the Service page and passed down to this component.
  treatments: Treatment[];
}) {

  /**
   * Modal state:
   * - open: whether the modal UI is visible
   * - active: which treatment's content is shown in the modal
   *
   * Keeping `active` as the whole Treatment object means the modal has everything it needs
   * (title + HTML) without having to look it up again.
   */
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Treatment | null>(null);

  // Opens modal for the selected treatment.
  const openModal = (t: Treatment) => {
    setActive(t);
    setOpen(true);
  };

  // Closes modal and clears selected treatment.
  const closeModal = () => {
    setOpen(false);
    setActive(null);
  };

  return (
    <>
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {treatments.map((t) => {
          const imgUrl = apiImage(`/images/treatment/${t.image}`);

          /**
           * Card preview text:
           * - t.content is HTML (from RichTextEditor in the admin area)
           * - For a preview, we strip HTML tags and then truncate the plain text
           */
          const excerpt = truncate(htmlToText(t.content), 150);

          return (
            <article
              key={t._id}
              className="group overflow-hidden p-4 shadow-sm inset-shadow-sm transition hover:shadow-md"
            >
              <div className="relative h-56 w-full bg-gray-100">
                {/*
                 * next/image:
                 * - `fill` makes the image cover the parent.
                 * - `unoptimized` avoids Next.js image optimization (useful when images come
                 *   from your API server and you don’t want to configure remotePatterns).
                 * - `sizes` helps the browser choose the right size for responsive layouts.
                 */}
                <Image
                  src={imgUrl}
                  alt={t.title}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="p-6 text-center">
                <h2 className="text-xl font-semibold text-gray-900">
                  {t.title}
                </h2>
                <p className="mt-3 text-sm text-gray-600">{excerpt}</p>

                <button
                  type="button"
                  onClick={() => openModal(t)}
                  className="mt-6 inline-block rounded-full outline-0 px-6 py-2 text-sm uppercase font-semibold bg-gray-800 text-white group-hover:bg-(--accent)"
                >
                  Read more
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/**
       * Only render the modal when a treatment is selected.
       * - `open` controls visibility/animation inside the modal component
       * - `active` provides the title + the HTML content to display
       */}
      {active && (
        <ContentModal
          open={open}
          onClose={closeModal}
          title={active.title}
          html={active.content}
        />
      )}
    </>
  );
}
