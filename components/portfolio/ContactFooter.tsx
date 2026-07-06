import type { contact as ContactData } from "@/lib/data";

/** Contact footer — the "send up the signal" closer. */
export default function ContactFooter({
  contact,
}: {
  contact: typeof ContactData;
}) {
  return (
    <footer
      id="contact"
      className="relative border-t-4 border-black bg-night halftone px-4 py-16 md:px-12 md:py-24 scroll-mt-14"
    >
      <div className="mx-auto max-w-6xl text-center">
        <p className="font-comic tracking-[0.35em] text-sm md:text-base text-neon">
          NEED A RESCUE?
        </p>
        <h2 className="font-comic text-4xl md:text-6xl text-paper mt-2 [text-shadow:3px_3px_0_#000,0_0_24px_rgba(46,230,214,0.4)]">
          SEND UP THE SIGNAL
        </h2>

        <div className="mt-8 flex flex-col items-center gap-3">
          <a
            href={`mailto:${contact.email}`}
            className="comic-panel inline-block bg-neon px-6 py-3 font-comic text-xl md:text-2xl tracking-wider text-night shadow-[6px_6px_0_#000] transition-transform hover:-translate-y-0.5 hover:bg-neon-bright"
          >
            {contact.email}
          </a>
          <a
            href={`tel:${contact.phone}`}
            className="text-paper/85 font-medium hover:text-neon"
          >
            {contact.phone}
          </a>
          <p className="text-sm text-paper/60">{contact.location}</p>
        </div>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {/* TODO: replace placeholder hrefs with real profile URLs */}
          {contact.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                className="comic-panel border-[3px] inline-block bg-panel px-4 py-1.5 font-comic tracking-wider text-neon hover:text-neon-bright hover:-translate-y-0.5 transition-transform"
              >
                {social.label.toUpperCase()}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-xs text-paper/50">
          © {new Date().getFullYear()} {contact.name} — {contact.role}. Drawn in
          SVG, animated with GSAP, shipped with Next.js.
        </p>
      </div>
    </footer>
  );
}
