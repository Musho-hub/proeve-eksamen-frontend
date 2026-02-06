import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero section: intro text + primary/secondary cta */}
      <section className="relative overflow-hidden py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h1 className="mt-4 text-4xl font-semibold text-gray-900 sm:text-5xl">
            A calm place for beauty & wellbeing
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-gray-600">
            We combine modern beauty treatments with a relaxed spa atmosphere.
            This page uses dummy content — the goal is a consistent design
            style.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/service"
              className="rounded-full bg-(--accent) px-7 py-3 text-sm font-semibold uppercase text-white hover:opacity-90"
            >
              View services
            </Link>
            <Link
              href="/#appointment" // "/#appointment" go to homepage, then scroll to id='appointment'
              className="rounded-full border px-7 py-3 text-sm font-semibold uppercase text-gray-800 hover:border-(--accent) hover:text-(--accent)"
            >
              Book appointment
            </Link>
          </div>
        </div>
      </section>

      {/* Split section: static image + explanation text */}
      <section className="bg-(--soft) py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl bg-gray-100">
            <img
              src="/images/ui/deco/appointment-img.jpg"
              alt="About"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <h2 className="mt-4 text-3xl font-semibold text-gray-900 sm:text-4xl">
              Inspired by calm, built for results
            </h2>
            <p className="mt-5 leading-7 text-gray-700">
              At Leospa we believe self-care should feel simple. Our treatments
              are designed to help you relax while supporting healthy skin and
              body. From facials and body wraps to waxing and massage — we focus
              on a clean, professional experience.
            </p>
            <p className="mt-4 leading-7 text-gray-700">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
              dignissim, leo a cursus tristique, sapien elit posuere odio, nec
              efficitur urna neque at lorem. Vivamus vitae placerat ipsum.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/feature"
                className="rounded-full border px-7 py-3 text-xs font-semibold uppercase text-gray-800 hover:border-(--accent) hover:text-(--accent)"
              >
                View events
              </Link>
              <Link
                href="/#appointment"
                className="rounded-full bg-(--accent) px-7 py-3 text-xs font-semibold uppercase text-white hover:opacity-90"
              >
                Book a visit
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values section: card grid layout */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mt-4 text-3xl font-semibold text-gray-900 sm:text-4xl">
              Our values
            </h2>
            <p className="mt-4 text-gray-600">
              A simple set of principles that guide how we work — and how we
              treat you.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-2xl bg-(--soft) p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">
                Quality
              </p>
              <h3 className="mt-3 text-xl font-semibold text-gray-900">
                Professional treatments
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-700">
                We focus on clean routines and safe techniques. Our team stays
                updated with best practices and product knowledge.
              </p>
            </article>

            <article className="rounded-2xl bg-(--soft) p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">
                Comfort
              </p>
              <h3 className="mt-3 text-xl font-semibold text-gray-900">
                Calm atmosphere
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-700">
                A spa visit should feel like a break. Soft colors, warm service,
                and a relaxed environment from start to finish.
              </p>
            </article>

            <article className="rounded-2xl bg-(--soft) p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">
                Care
              </p>
              <h3 className="mt-3 text-xl font-semibold text-gray-900">
                You come first
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-700">
                We tailor each treatment to your needs. Whether it’s your first
                visit or your monthly routine — we make it easy.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
