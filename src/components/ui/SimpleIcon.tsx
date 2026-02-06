"use client";

import type { SimpleIcon } from "simple-icons";

/**
 * simple-icons returns SVG markup as a string (icon.svg).
 * This helper forces the SVG to use `currentColor` so Tailwind text colors can control it.
 */
function toCurrentColor(svg: string) {
  // Replace any explicit fill="..." in the SVG paths/shapes with fill="currentColor".
  let out = svg.replace(/fill="[^"]*"/g, 'fill="currentColor"');

  // Ensure the <svg> element itself also has fill="currentColor".
  out = out.replace("<svg", '<svg fill="currentColor"');
  return out;
}

export default function SimpleIconSvg({
  icon,
  className = "h-5 w-5",
}: {
  // `SimpleIcon` is the type used by the simple-icons package (contains .svg, title, hex, etc.).
  icon: SimpleIcon;
  className?: string;
}) {
  return (
    <span
      className={className}
      aria-hidden="true"
      /**
       * Inject the SVG string as HTML because simple-icons provides raw markup.
       * toCurrentColor(...) makes sure the icon color follows CSS `color` (text-* classes).
       */
      dangerouslySetInnerHTML={{ __html: toCurrentColor(icon.svg) }}
    />
  );
}
