type WarningTriangleProps = {
  className?: string;
} & React.SVGProps<SVGSVGElement>;

/** Small red hazard sign scattered around the Chapter 1 skyline. */
export default function WarningTriangle({
  className,
  ...rest
}: WarningTriangleProps) {
  return (
    <svg viewBox="0 0 100 92" className={className} aria-hidden="true" {...rest}>
      <path
        d="M50 8 L94 82 L6 82 Z"
        fill="#ff3b30"
        stroke="#000"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <rect x="45.5" y="32" width="9" height="26" rx="4.5" fill="#05070d" />
      <circle cx="50" cy="70" r="5.5" fill="#05070d" />
    </svg>
  );
}
