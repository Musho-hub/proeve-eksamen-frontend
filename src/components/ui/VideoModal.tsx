"use client";

import Modal from "./Modal";

/**
 * Converts common YouTube URL formats into an embeddable URL for <iframe src="...">.
 * If the URL is not recognized as YouTube (or parsing fails), it returns the original URL.
 */
function toYoutubeEmbed(url: string) {
  try {
    // URL(...) parses the string and gives us hostname/path/query.
    const u = new URL(url);

    // Short YouTube links: https://youtu.be/<id>
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace("/", "");
      return id ? `https://www.youtube.com/embed/${id}` : url;
    }

    // Standard links: https://www.youtube.com/watch?v=<id>
    const v = u.searchParams.get("v");
    if (v) return `https://www.youtube.com/embed/${v}`;

    // If it's already an embed link, keep it.
    if (u.pathname.startsWith("/embed/")) return url;

    // Unknown YouTube format (or not YouTube) -> don’t break it, just return original.
    return url;
  } catch {
    // Invalid URL string -> return original so the caller can decide what to do.
    return url;
  }
}

export default function VideoModal({
  open,
  onClose,
  url,
  title = "Watch our story",
}: {
  // Controls whether the modal is shown.
  open: boolean;

  // Parent callback to close the modal.
  onClose: () => void;

  // Video URL from your data (supports multiple YouTube formats via toYoutubeEmbed()).
  url: string;

  // Optional heading for the modal header.
  title?: string;
}) {
  // Compute the embed URL once per render based on the incoming url prop.
  const embedUrl = toYoutubeEmbed(url);

  return (
    /**
     * Reuses the generic Modal component:
     * - Modal handles backdrop click, Escape key, scroll lock, header layout.
     * - VideoModal supplies the body containing the responsive video frame.
     */
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      maxWidthClass="max-w-4xl"
    >
      {/* aspect-video keeps the container in a 16:9 shape no matter the screen size */}
      <div className="relative aspect-video w-full bg-black">
        {/**
         * Only render the iframe when open:
         * - prevents the video from loading/playing in the background when the modal is closed
         * - also avoids keeping the player alive after closing
         */}
        {open && (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={embedUrl}
            title="YouTube video player"
            // allow controls which browser features the embedded player can use
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        )}
      </div>
    </Modal>
  );
}
