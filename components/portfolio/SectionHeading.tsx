type SectionHeadingProps = {
  kicker: string;
  title: string;
  accent?: "cyan" | "magenta";
};

/** Comic-lettered section header shared by all portfolio sections. */
export default function SectionHeading({
  kicker,
  title,
  accent = "cyan",
}: SectionHeadingProps) {
  const accentClass = accent === "cyan" ? "text-neon" : "text-danger-bright";
  return (
    <header className="mb-10 md:mb-14">
      <p
        className={`font-comic tracking-[0.35em] text-sm md:text-base ${accentClass}`}
      >
        {kicker}
      </p>
      <h2 className="font-comic text-4xl md:text-6xl text-paper mt-1 [text-shadow:3px_3px_0_#000]">
        {title}
      </h2>
      <div
        className={`mt-3 h-1.5 w-24 rounded-full ${
          accent === "cyan" ? "bg-neon" : "bg-danger-bright"
        }`}
      />
    </header>
  );
}
