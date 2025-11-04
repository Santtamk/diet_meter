/**
 * Hero component
 * - Presents the main marketing message for the coming course
 * - Uses responsive Tailwind classes for layout and spacing
 */
export default function Hero() {
  return (
    <section className="w-full bg-transparent">
      <div className="mx-auto px-6 py-16 sm:py-24">
        <div className="grid gap-10 sm:grid-cols-2 sm:items-center">
          <div>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              A practical course to master the topic — coming soon
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-7 text-zinc-600">
              Join the waitlist to get notified when enrollment opens. Real projects,
              expert instructors, and an emphasis on building things that matter.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                id="enroll"
                href="#"
                className="inline-flex items-center justify-center rounded-md bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Join Waitlist
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-md border border-zinc-200 px-5 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
              >
                Learn more
              </a>
            </div>
          </div>

          {/* Illustration / placeholder image area - responsive */}
          <div className="flex items-center justify-center">
            <div className="h-56 w-full max-w-sm rounded-lg bg-gradient-to-br from-sky-100 to-emerald-50 p-6 sm:h-64">
              {/* In a real project replace with an Image component */}
              <div className="h-full w-full rounded-md bg-white/60" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
