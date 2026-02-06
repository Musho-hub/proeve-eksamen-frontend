"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  // Controls whether the mobile menu is open (shown) or closed (hidden).
  const [open, setOpen] = useState(false);

  // Current route path (updates when the user navigates).
  const pathname = usePathname();

  useEffect(() => {
    /**
     * Close the mobile menu whenever the route changes.
     * This prevents the menu staying open after clicking a navigation link.
     */
    setOpen(false);
  }, [pathname]);

  return (
    <header className="w-full">
      <div className="relative mx-auto flex max-w-4xl items-center justify-center px-6 py-8">
        {/* Logo positioned on the left */}
        <div className="absolute left-6">
          <Link href="/">
            <Image
              src="/images/brand/logo.png"
              alt="Leospa"
              width={80}
              height={28}
              priority
              className="object-contain"
            />
          </Link>
        </div>

        {/* Desktop navigation (hidden on small screens) */}
        <nav className="hidden items-center gap-8 text-sm font-medium uppercase tracking-wide lg:flex">
          <Link href="/" className="transition-colors hover:text-(--accent)">
            Home
          </Link>
          <Link
            href="/about"
            className="transition-colors hover:text-(--accent)"
          >
            About
          </Link>
          <Link
            href="/feature"
            className="transition-colors hover:text-(--accent)"
          >
            Feature
          </Link>
          <Link
            href="/service"
            className="transition-colors hover:text-(--accent)"
          >
            Service
          </Link>
          <Link
            href="/contact"
            className="transition-colors hover:text-(--accent)"
          >
            Contact
          </Link>
        </nav>

        {/**
         * Mobile menu button:
         * - Only visible on small screens (lg:hidden).
         * - aria-expanded reflects open/closed state for accessibility.
         * - The three spans animate into an "X" when open.
         */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="absolute right-6 inline-flex items-center justify-center rounded-md p-2 lg:hidden"
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1">
            <span
              className={`h-0.5 w-6 bg-(--accent) transition ${open ? "translate-y-1.5 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-6 bg-(--accent) transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-6 bg-(--accent) transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {open && (
        <div className="lg:hidden">
          {/**
           * Backdrop behind the menu:
           * - fixed inset-0 covers the screen
           * - clicking it closes the menu
           * - z-40 keeps it behind the actual menu (which is z-50)
           */}
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/20"
          />

          {/* Mobile dropdown panel */}
          <nav className="relative z-50 mx-6 mb-6 bg-white p-6 shadow-md">
            <div className="flex flex-col items-center gap-4 text-sm font-medium uppercase tracking-wide">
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
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
