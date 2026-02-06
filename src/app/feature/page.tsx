import Link from "next/link";

// Local data model for one event card.
type EventItem = {
  id: string; // used for React keys + anchor targets (#id)
  date: string;
  title: string;
  subtitle: string;
  description: string;
  location: string;
  time: string;
  image: string; // local in /public/images/...
  tag: string; // short category label shown on the image
};

/**
 * Static dataset for this page.
 * The `id` values:
 *   - the top “quick links” use href={`#${id}`}
 *   - each event section uses id={id}
 */
const events: EventItem[] = [
  {
    id: "event-1",
    date: "Friday • 18:30",
    title: "Glow Night",
    subtitle: "Skincare talk + product demo",
    description:
      "Join an evening of glow routines, product testing, and a mini facial workshop. Light refreshments included.",
    location: "Leospa Lounge",
    time: "18:30–20:30",
    image: "/images/ui/deco/appointment-img.jpg",
    tag: "Beauty",
  },
  {
    id: "event-2",
    date: "Saturday • 10:00",
    title: "Morning Reset",
    subtitle: "Breathwork + stretch session",
    description:
      "A calm start to your weekend. Breathwork, gentle stretching, and a guided relaxation session in our spa room.",
    location: "Studio Room",
    time: "10:00–11:15",
    image: "/images/ui/deco/appointment-img.jpg",
    tag: "Wellness",
  },
  {
    id: "event-3",
    date: "Wednesday • 17:00",
    title: "Mini Makeover",
    subtitle: "Quick tips for everyday look",
    description:
      "Get pro tips for an easy everyday makeup routine. Includes a Q&A and a mini color match session.",
    location: "Beauty Bar",
    time: "17:00–18:15",
    image: "/images/ui/deco/appointment-img.jpg",
    tag: "Makeup",
  },
  {
    id: "event-4",
    date: "Sunday • 09:00",
    title: "Spa Run & Reward",
    subtitle: "5K run + spa gift prizes",
    description:
      "A fun 5K community run with prizes and spa discounts. Finish with refreshments and recovery tips.",
    location: "Meet outside Leospa",
    time: "09:00–11:00",
    image: "/images/ui/deco/appointment-img.jpg",
    tag: "Community",
  },
];

export default function FeaturePage() {
  return (
    // id="top" is used by the “Back to top” links further down.
    <div className="bg-white" id="top">
      <section className="relative overflow-hidden py-20">
        {/* Decorative image: pointer-events-none so it never blocks clicks. */}
        <img
          src="/images/ui/deco/leaf.png"
          alt=""
          className="pointer-events-none absolute left-0 top-10 -z-10 h-96 opacity-30"
        />
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h1 className="mt-4 text-4xl font-semibold text-gray-900 sm:text-5xl">
            SPA & Beauty Experiences
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-gray-600">
            Discover upcoming events designed to inspire and refresh.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {/* Link for internal routes. */}
            <Link
              href="/#appointment"
              className="rounded-full bg-(--accent) px-7 py-3 text-sm font-semibold uppercase text-white hover:opacity-90"
            >
              Book a visit
            </Link>
            <Link
              href="/service"
              className="rounded-full border px-7 py-3 text-sm font-semibold uppercase text-gray-800 hover:border-(--accent) hover:text-(--accent)"
            >
              View services
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {/*
             * “Quick jump” links:
             *   - Uses normal <a> because these are in-page anchors
             *   - Each one scrolls to the matching <section id={e.id}> below.
             */}
            {events.map((e) => (
              <a
                key={e.id}
                href={`#${e.id}`}
                className="rounded-full border bg-white px-5 py-2 text-xs font-semibold uppercase text-gray-800 hover:border-(--accent) hover:text-(--accent)"
              >
                {e.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-(--soft) py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">
              Upcoming events
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-gray-900 sm:text-4xl">
              Highlights
            </h2>
            <p className="mt-4 text-gray-600">
              Click an event to read details. Content is dummy text — layout is
              the focus.
            </p>
          </div>

          <div className="mt-14 space-y-10">
            {/*
             * Render each event as its own <section> with id=event.id.
             * makes the top “quick jump” anchor links work.
             */}
            {events.map((e) => (
              <section
                key={e.id}
                id={e.id}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="grid gap-8 lg:grid-cols-3">
                  {/* Image */}
                  <div className="relative lg:col-span-1">
                    <img
                      src={e.image}
                      alt={e.title}
                      className="h-72 w-full object-cover lg:h-full"
                    />
                    {/* Tag badge: positioned on top of the image. */}
                    <div className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-800">
                      {e.tag}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 lg:col-span-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">
                      {e.date}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-gray-900">
                      {e.title}
                    </h3>
                    <p className="mt-2 text-gray-600">{e.subtitle}</p>

                    <div className="mt-6 grid gap-3 text-sm text-gray-700 sm:grid-cols-2">
                      <p>
                        <span className="font-semibold text-gray-900">
                          Time:
                        </span>{" "}
                        {e.time}
                      </p>
                      <p>
                        <span className="font-semibold text-gray-900">
                          Location:
                        </span>{" "}
                        {e.location}
                      </p>
                    </div>

                    <p className="mt-6 leading-7 text-gray-700">
                      {/* Per-event description + extra filler text for layout. */}
                      {e.description} Lorem ipsum dolor sit amet, consectetur
                      adipiscing elit. Sed dignissim, leo a cursus tristique,
                      sapien elit posuere odio, nec efficitur urna neque at
                      lorem. Vivamus vitae placerat ipsum. Suspendisse potenti.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                      <Link
                        href="/#appointment"
                        className="rounded-full bg-(--accent) px-6 py-3 text-xs font-semibold uppercase text-white hover:opacity-90"
                      >
                        Book a visit
                      </Link>
                      <Link
                        href="/service"
                        className="rounded-full border px-6 py-3 text-xs font-semibold uppercase text-gray-800 hover:border-(--accent) hover:text-(--accent)"
                      >
                        View services
                      </Link>
                      <a
                        href="#top"
                        className="rounded-full border px-6 py-3 text-xs font-semibold uppercase text-gray-800 hover:border-(--accent) hover:text-(--accent)"
                      >
                        Back to top
                      </a>
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
