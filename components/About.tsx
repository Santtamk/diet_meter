/**
 * About section
 * - Simple two-column layout on larger viewports, stacked on mobile
 */
export default function About() {
  return (
    <section id="about" className="w-full border-t border-zinc-100 bg-transparent">
      <div className="mx-auto  px-6 py-16 sm:py-20">
        <div className="grid gap-10 sm:grid-cols-2 sm:items-start">
          <div>
            <h2 className="text-2xl font-semibold text-zinc-900">About the course</h2>
            <p className="mt-4 text-zinc-600">
              This course is designed to take you from basics to practical competence
              with hands-on projects, weekly lessons, and community feedback.
            </p>
          </div>

          <div>
            <ul className="space-y-3 text-zinc-700">
              <li>• 8-week curriculum with guided projects</li>
              <li>• Live Q&A sessions and recorded lessons</li>
              <li>• Peer review and final capstone project</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
