type BugMonsterProps = {
  className?: string;
  /** Mirror the monster horizontally for variety */
  flip?: boolean;
} & React.SVGProps<SVGSVGElement>;

/**
 * Purple "bug monster" — the recurring villain motif. Perched on buildings
 * in Chapter 1, faded out by the success wave in Chapter 3.
 */
export default function BugMonster({
  className,
  flip = false,
  ...rest
}: BugMonsterProps) {
  return (
    <svg
      viewBox="0 0 120 104"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <g transform={flip ? "scale(-1,1) translate(-120,0)" : undefined}>
        {/* legs */}
        <g stroke="#000" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M34 66 L14 78 L10 94" />
          <path d="M36 76 L22 90 L24 100" />
          <path d="M86 66 L106 78 L110 94" />
          <path d="M84 76 L98 90 L96 100" />
        </g>
        <g stroke="#000" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M34 66 L14 78 L10 94" stroke="#6d28d9" strokeWidth="2.5" />
          <path d="M86 66 L106 78 L110 94" stroke="#6d28d9" strokeWidth="2.5" />
        </g>
        {/* antennae */}
        <path
          d="M46 26 C40 14 34 12 28 8"
          stroke="#000"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M74 26 C80 14 86 12 92 8"
          stroke="#000"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="27" cy="7" r="5" fill="#8b5cf6" stroke="#000" strokeWidth="3" />
        <circle cx="93" cy="7" r="5" fill="#8b5cf6" stroke="#000" strokeWidth="3" />
        {/* body */}
        <ellipse
          cx="60"
          cy="66"
          rx="34"
          ry="26"
          fill="#6d28d9"
          stroke="#000"
          strokeWidth="5"
        />
        {/* body segment stripes */}
        <path
          d="M32 72 Q60 84 88 72"
          stroke="#000"
          strokeWidth="3"
          fill="none"
          opacity="0.6"
        />
        {/* head */}
        <circle cx="60" cy="38" r="22" fill="#8b5cf6" stroke="#000" strokeWidth="5" />
        {/* glowing eyes */}
        <circle cx="51" cy="36" r="7" fill="#ff2e63" stroke="#000" strokeWidth="3" />
        <circle cx="69" cy="36" r="7" fill="#ff2e63" stroke="#000" strokeWidth="3" />
        <circle cx="53" cy="34" r="2" fill="#f5f5f0" />
        <circle cx="71" cy="34" r="2" fill="#f5f5f0" />
        {/* fangs */}
        <path d="M52 54 L56 62 L60 54 Z" fill="#f5f5f0" stroke="#000" strokeWidth="2.5" />
        <path d="M62 54 L66 62 L70 54 Z" fill="#f5f5f0" stroke="#000" strokeWidth="2.5" />
      </g>
    </svg>
  );
}
