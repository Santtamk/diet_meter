/**
 * NavBar component
 * - Simple responsive navbar using Tailwind utilities
 * - Kept as a server component (no client-side state) for simplicity
 */
export default function NavBar() {
  return (
    <header className="w-full bg-transparent !text-black">
      <div className="mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo / Brand */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-md bg-gradient-to-br from-emerald-500 to-sky-500" />
          <span className="text-lg font-semibold">CourseName</span>
        </div>

        {/* Navigation links - hidden on very small screens */}
        <nav className="hidden gap-6 md:flex">
          <a href="#about" className="text-sm font-medium text-zinc-700 hover:text-zinc-900">
            About
          </a>
          <a href="#curriculum" className="text-sm font-medium text-zinc-700 hover:text-zinc-900">
            Curriculum
          </a>
          <a href="#faq" className="text-sm font-medium text-zinc-700 hover:text-zinc-900">
            FAQ
          </a>
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3 ">
          <a
            href="#enroll"
            className="hidden rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 md:inline-block"
          >
            Join Waitlist
          </a>
          {/* Mobile simple menu icon (non-interactive placeholder) */}
          <button
            aria-label="open menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-200 md:hidden"
          >
            <span className="block h-0.5 w-5 bg-zinc-700" />
            <span className="mt-1 block h-0.5 w-5 bg-zinc-700" />
          </button>
        </div>
      </div>
    </header>
  );
}
