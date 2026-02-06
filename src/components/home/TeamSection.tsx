"use client";

import Image from "next/image";
import { useEffect } from "react";
import useRequestData from "@/hooks/useRequestData";
import type { TeamMember } from "@/types/team";
import SocialLinks from "../ui/SocialLinks";
import { apiImage } from "@/lib/baseUrl";
import RequestState from "../ui/RequestState";

export default function TeamSection() {
  /**
   * Loads team members from the backend.
   * Admin side controls these via the team admin page (create/edit/delete).
   */
  const { makeRequest, data, loading, error } = useRequestData<TeamMember[]>();

  useEffect(() => {
    // Fetch team list when the component mounts.
    makeRequest("/team");
  }, [makeRequest]);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mt-4 text-3xl font-semibold text-gray-900 sm:text-4xl">
            Experienced Team
          </h2>
          <p className="mt-4 text-gray-600">
            Meet our experienced therapists — ready to give you the best
            treatment.
          </p>
        </div>

        {/* Standardized loading/error UI */}
        <RequestState loading={loading} error={error} className="text-sm" />

        {data?.length ? (
          <div className="mt-12 grid gap-8 gap-y-24 grid-cols-1 lg:grid-cols-3">
            {data.map((m) => {
              const imgUrl = apiImage(`/images/team/${m.image}`);

              return (
                <article key={m._id} className="group relative">
                  <div className="relative h-96 w-full bg-gray-100">
                    <Image
                      src={imgUrl}
                      alt={`${m.firstname} ${m.lastname}`}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>

                  {/**
                   * Hover-reveal info card:
                   * - positioned at the bottom of the image (absolute)
                   * - uses max-height + group-hover to expand on hover
                   * - social icons start hidden (opacity/translate) and fade/slide in on hover
                   */}
                  <div
                    className="
                      absolute left-4 right-4 -bottom-10
                      overflow-hidden bg-white/95 backdrop-blur
                      transition-all duration-500
                      max-h-30 group-hover:max-h-60
                      shadow-sm
                    "
                  >
                    <div className="px-5 py-4 text-center">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {m.firstname} {m.lastname}
                      </h3>
                      <p className="mt-1 text-sm text-gray-600">{m.role}</p>

                      <div
                        className="
                          mt-4 flex justify-center gap-3
                          opacity-0 translate-y-2
                          transition-all duration-500
                          group-hover:opacity-100 group-hover:translate-y-0
                        "
                      >
                        {/* Variant switches SocialLinks styling to the bordered "team" version */}
                        <SocialLinks variant="team" />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
