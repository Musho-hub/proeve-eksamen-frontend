"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import useRequestData from "@/hooks/useRequestData";
import type { Footer } from "@/types/footer";
import SocialLinks from "../ui/SocialLinks";

export default function Footer() {
  /**
   * Loads footer content (company info + opening hours) from the backend.
   * Admin side updates the same fields via the footer admin page.
   */
  const { makeRequest, data, loading, error } = useRequestData<Footer>();

  useEffect(() => {
    // Fetch footer data when the component mounts.
    makeRequest("/footer");
  }, [makeRequest]);

  // Current year for the copyright line.
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 bg-(--soft)">
      <div className="mx-auto max-w-6xl px-6 py-14 text-center">
        {/* Logo links back to the homepage */}
        <Link
          href="/"
          className="inline-block text-xl font-semibold tracking-wide"
        >
          <Image
            src="/images/brand/logo.png"
            alt="Leospa"
            width={80}
            height={28}
            priority
            className="object-contain"
          />
        </Link>

        {/* Footer navigation (hidden on small screens) */}
        <nav className="mt-6 hidden md:flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-gray-700">
          <Link href="/" className="hover:text-(--accent)">
            Home
          </Link>
          <Link href="/about" className="hover:text-(--accent)">
            About
          </Link>
          <Link href="/feature" className="hover:text-(--accent)">
            Feature
          </Link>
          <Link href="/service" className="hover:text-(--accent)">
            Service
          </Link>
          <Link href="/contact" className="hover:text-(--accent)">
            Contact
          </Link>
        </nav>

        {/* Social icons (footer variant uses the simpler icon style) */}
        <div className="mt-6 flex justify-center">
          <SocialLinks variant="footer" />
        </div>

        {/* Request state UI */}
        {loading && <p className="mt-6 text-sm text-gray-500">Loading…</p>}
        {error && <p className="mt-6 text-sm text-red-600">{error}</p>}

        {data && (
          <section className="mt-6">
            <p>{data.name}</p>
            <p>
              {data.address}, {data.zipncity}
            </p>
            <p>{data.openinghours}</p>
            <p>
              {data.email}, {data.phone}
            </p>
            <p className="mt-5 text-xs text-gray-500">
              © {year} {data.name}. All rights reserved.
            </p>
          </section>
        )}
      </div>
    </footer>
  );
}
