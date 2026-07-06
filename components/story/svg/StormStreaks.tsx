type StormStreaksProps = {
  className?: string;
} & React.SVGProps<SVGSVGElement>;

/**
 * Diagonal cyan/magenta light streaks — the dramatic rim-light rays of the
 * mood boards. Each streak carries `[data-streak]` so GSAP can drift them.
 */
export default function StormStreaks({ className, ...rest }: StormStreaksProps) {
  return (
    <svg
      viewBox="0 0 1440 560"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <defs>
        <linearGradient id="streak-cyan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3efcec" stopOpacity="0.55" />
          <stop offset="1" stopColor="#3efcec" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="streak-magenta" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff3d68" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ff3d68" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform="rotate(-24 720 280)">
        <rect data-streak x="140" y="-120" width="14" height="460" rx="7" fill="url(#streak-cyan)" />
        <rect data-streak x="330" y="-180" width="8" height="380" rx="4" fill="url(#streak-magenta)" />
        <rect data-streak x="520" y="-100" width="20" height="520" rx="10" fill="url(#streak-cyan)" opacity="0.7" />
        <rect data-streak x="760" y="-160" width="10" height="420" rx="5" fill="url(#streak-magenta)" />
        <rect data-streak x="950" y="-120" width="16" height="480" rx="8" fill="url(#streak-cyan)" opacity="0.8" />
        <rect data-streak x="1180" y="-180" width="9" height="400" rx="4.5" fill="url(#streak-magenta)" opacity="0.8" />
        <rect data-streak x="1330" y="-90" width="13" height="440" rx="6.5" fill="url(#streak-cyan)" opacity="0.6" />
      </g>
    </svg>
  );
}
