type CaptionProps = {
  children: React.ReactNode;
  className?: string;
};

/** Comic narration box — cream card, heavy border, hard offset shadow. */
export default function Caption({ children, className = "" }: CaptionProps) {
  return (
    <div
      data-caption
      className={`comic-panel bg-bubble px-5 py-3 font-comic text-night text-2xl md:text-3xl tracking-wide shadow-[6px_6px_0_#000] ${className}`}
    >
      {children}
    </div>
  );
}
