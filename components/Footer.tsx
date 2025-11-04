/**
 * Footer component
 * - Small footer with links and copyright. Kept lightweight.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full border-t border-zinc-100 bg-transparent">
      <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-zinc-600">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>© {year} CourseName. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">
              Terms
            </a>
            <a href="#" className="hover:underline">
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
