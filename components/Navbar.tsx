"use client";

const LINKS = [
  { id: "case-files", label: "CASE FILES" },
  { id: "chronicles", label: "CHRONICLES" },
  { id: "skills", label: "SKILLS" },
  { id: "education", label: "EDUCATION" },
  { id: "contact", label: "CONTACT" },
];

function scrollToId(id?: string) {
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
    .matches
    ? ("auto" as const)
    : ("smooth" as const);
  if (!id) {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  // scroll-mt-* on each section keeps headings clear of this fixed bar
  document.getElementById(id)?.scrollIntoView({ behavior });
}

/**
 * Fixed top navbar. Plain anchors keep it working without JS; the click
 * handler upgrades them to smooth scrolling (instant under reduced motion).
 */
export default function Navbar() {
  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 top-0 z-40 border-b-4 border-black bg-night/85 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-6xl items-center gap-4 overflow-x-auto px-4 py-2 md:px-8">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            scrollToId();
          }}
          className="font-comic text-lg tracking-wider text-neon whitespace-nowrap hover:text-neon-bright"
        >
          FAHIM.DEV
        </a>
        <div className="ml-auto flex items-center gap-4 md:gap-6">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(link.id);
              }}
              className="font-comic text-sm md:text-base tracking-wider text-paper/80 whitespace-nowrap hover:text-neon"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
