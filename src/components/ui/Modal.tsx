"use client";

import { useEffect } from "react";

export default function Modal({
  open,
  onClose,
  title,
  children,
  maxWidthClass = "max-w-2xl",
}: {
  // Controls whether the modal is rendered/shown.
  open: boolean;

  // Parent callback to close the modal (parent owns the state).
  onClose: () => void;

  // Optional heading text in the modal header.
  title?: string;

  // Modal body content (component uses <Modal> puts content here).
  children: React.ReactNode;

  // Lets the caller control modal width via Tailwind classes (default max-w-2xl).
  maxWidthClass?: string;
}) {
  useEffect(() => {
    // Only attach listeners / lock scroll while the modal is open.
    if (!open) return;

    // Close modal on Escape key.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    /**
     * Scroll lock:
     * - Store previous body overflow style so we can restore it on cleanup.
     * - Set overflow hidden to prevent the page behind the modal from scrolling.
     */
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Cleanup runs when modal closes or component unmounts.
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]); // Re-run effect when open changes or onClose reference changes.

  // When closed, render nothing (modal is not in the DOM).
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {/**
       * Backdrop button:
       * - Covers the whole screen behind the modal.
       * - It's a <button> so it’s keyboard-focusable + accessible.
       * - Clicking it triggers onClose (click outside to close).
       */}
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 bg-black/40"
      />

      {/**
       * Modal panel:
       * - relative + z-10 ensures it sits above the backdrop.
       * - maxWidthClass is injected so different pages can choose the size.
       */}
      <div
        className={`relative z-10 w-full ${maxWidthClass} overflow-hidden rounded-2xl bg-white shadow-lg`}
      >
        {/* Header row: optional title + close button */}
        <div className="flex items-center justify-between border-b px-5 py-4">
          <p className="text-sm font-semibold text-gray-900">{title}</p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-3 py-1 text-sm font-semibold hover:text-(--accent)"
          >
            x
          </button>
        </div>

        {/* Body content provided by the component that uses <Modal> */}
        {children}
      </div>
    </div>
  );
}
