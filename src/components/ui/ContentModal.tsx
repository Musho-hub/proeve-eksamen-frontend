"use client";

import Modal from "./Modal";

export default function ContentModal({
  open,
  onClose,
  title,
  html,
}: {
  // Controls whether the modal is shown.
  open: boolean;

  // Parent callback to close the modal (Modal uses this for backdrop/Escape/close button).
  onClose: () => void;

  // Heading shown in the Modal header.
  title: string;

  // HTML string to render as the modal content.
  html: string;
}) {
  return (
    /**
     * Reuses the generic Modal component:
     * - Modal handles: backdrop click, Escape key, scroll lock, header layout.
     * - ContentModal only supplies the body content (HTML).
     */
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      maxWidthClass="max-w-2xl"
    >
      {/**
       * Scrollable content area:
       * - max height prevents the modal from going off screen.
       * - overflow-auto creates an inner scrollbar if content is long.
       */}
      <div className="max-h-[70vh] overflow-auto p-6">
        <div
          className="text-sm leading-7 text-gray-700"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </Modal>
  );
}
