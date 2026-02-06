"use client";

import { useRef } from "react";

type Props = {
  // Current HTML string (controlled by the parent component).
  value: string;

  // Parent setter for updating the HTML string.
  onChange: (v: string) => void;

  placeholder?: string;
  rows?: number;
};

export default function RichTextEditor({
  value,
  onChange,
  placeholder = "Write content…",
  rows = 8,
}: Props) {
  /**
   * Ref to the <textarea> element so we can:
   * - read selectionStart/selectionEnd (selected text)
   * - update the selection after inserting/wrapping tags
   */
  const ref = useRef<HTMLTextAreaElement | null>(null);

  /**
   * Wraps the currently selected text with HTML tags.
   * Example: wrap("<b>", "</b>") turns selected text into <b>selected</b>.
   */
  const wrap = (before: string, after: string) => {
    const el = ref.current;
    if (!el) return;

    // Selection range in the textarea.
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;

    // Build new string: [before] + selected text + [after].
    const selected = value.slice(start, end);
    const next =
      value.slice(0, start) + before + selected + after + value.slice(end);

    // Update parent state.
    onChange(next);

    /**
     * After React updates the value, restore focus and selection.
     * requestAnimationFrame waits until the next paint so the textarea value is updated first.
     */
    requestAnimationFrame(() => {
      el.focus();
      // Select the original text again (now inside the added tags).
      el.setSelectionRange(start + before.length, end + before.length);
    });
  };

  /**
   * Inserts raw text at the cursor position, replacing any selected range.
   * Example: insert("<br />") inserts a line break tag.
   */
  const insert = (text: string) => {
    const el = ref.current;
    if (!el) return;

    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;

    // Replace selection with `text`.
    const next = value.slice(0, start) + text + value.slice(end);
    onChange(next);

    // Move cursor to the end of the inserted text.
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + text.length, start + text.length);
    });
  };

  return (
    <div className="space-y-3">
      {/* Toolbar: buttons call wrap()/insert() to help generate HTML quickly */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => wrap("<b>", "</b>")}
          className="rounded border px-3 py-1 text-xs font-semibold hover:border-(--accent)"
        >
          Bold
        </button>
        <button
          type="button"
          onClick={() => wrap("<i>", "</i>")}
          className="rounded border px-3 py-1 text-xs font-semibold hover:border-(--accent)"
        >
          Italic
        </button>
        <button
          type="button"
          onClick={() => insert("<br />")}
          className="rounded border px-3 py-1 text-xs font-semibold hover:border-(--accent)"
        >
          Line break
        </button>
        <button
          type="button"
          onClick={() => wrap("<p>", "</p>")}
          className="rounded border px-3 py-1 text-xs font-semibold hover:border-(--accent)"
        >
          Paragraph
        </button>
        <button
          type="button"
          onClick={() => wrap("<ul><li>", "</li></ul>")}
          className="rounded border px-3 py-1 text-xs font-semibold hover:border-(--accent)"
        >
          List
        </button>
      </div>

      {/* Controlled textarea: source of truth is `value` from the parent */}
      <textarea
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full rounded-xl border bg-white p-4 text-sm outline-none focus:border-(--accent)"
      />

      {/* Live preview of the HTML that will be saved and rendered elsewhere */}
      <div className="rounded-xl border bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">
          Preview
        </p>
        <div
          className="mt-3 text-sm leading-7 text-gray-700"
          // Renders the current HTML string so admin can see what it will look like.
          dangerouslySetInnerHTML={{ __html: value }}
        />
      </div>
    </div>
  );
}
