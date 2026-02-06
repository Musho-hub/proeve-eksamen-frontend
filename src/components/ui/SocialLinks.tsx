"use client";

import SimpleIconSvg from "./SimpleIcon";
import { siFacebook, siX, siVimeo, siInstagram } from "simple-icons";

type Variant = "footer" | "team";

type Props = {
  // Controls styling so the same component can be reused in multiple sections.
  variant?: Variant;
  className?: string;
};

/**
 * Static list of social links used by the component.
 * `as const` keeps literal types (name/href/icon) and prevents accidental mutation.
 */
const socials = [
  { name: "Facebook", href: "#", icon: siFacebook },
  { name: "Instagram", href: "#", icon: siInstagram },
  { name: "Vimeo", href: "#", icon: siVimeo },
  { name: "X", href: "#", icon: siX },
] as const;

export default function SocialLinks({
  variant = "footer",
  className = "",
}: Props) {
  /**
   * Variant-based styling:
   * - footer: simple icon buttons (no border)
   * - team: bordered circular icons (used in team cards)
   */
  const aClass =
    variant === "footer"
      ? "inline-flex items-center justify-center p-2 transition hover:text-(--accent)"
      : "inline-flex items-center justify-center rounded-full border border-(--muted) p-2 hover:border-(--accent) hover:text-(--accent)";

  // Match icon sizing to where it's used.
  const iconClass = variant === "footer" ? "h-6 w-6" : "h-5 w-5";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socials.map((s) => (
        <a
          key={s.name}
          href={s.href}
          target="_blank"
          rel="noreferrer" // prevents the new tab from getting access to the opener window
          aria-label={s.name} // accessible name since the visible content is only an icon
          className={aClass}
          title={s.name} // tooltip on hover
        >
          {/* SimpleIconSvg renders the actual SVG string and lets control its color */}
          <SimpleIconSvg icon={s.icon} className={iconClass} />
        </a>
      ))}
    </div>
  );
}
