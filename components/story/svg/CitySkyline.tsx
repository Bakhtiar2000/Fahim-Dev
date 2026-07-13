type CitySkylineProps = {
  className?: string;
} & React.SVGProps<SVGSVGElement>;

/**
 * Layered cyberpunk skyline. Three silhouette depths, lit-window patterns,
 * neon signage bars and blinking antenna beacons (`[data-blink]`).
 * Anchored to the bottom of the viewport via preserveAspectRatio.
 */
export default function CitySkyline({ className, ...rest }: CitySkylineProps) {
  return (
    <svg
      viewBox="0 0 1440 560"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <defs>
        {/* window grids */}
        <pattern id="win-cyan" width="18" height="26" patternUnits="userSpaceOnUse">
          <rect width="18" height="26" fill="transparent" />
          <rect x="4" y="6" width="7" height="11" fill="#2ee6d6" opacity="0.55" />
        </pattern>
        <pattern id="win-magenta" width="20" height="28" patternUnits="userSpaceOnUse">
          <rect width="20" height="28" fill="transparent" />
          <rect x="5" y="7" width="7" height="11" fill="#ff2e63" opacity="0.5" />
        </pattern>
        <linearGradient id="sky-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.12" />
          <stop offset="1" stopColor="#05070d" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* distant haze */}
      <rect x="0" y="0" width="1440" height="560" fill="url(#sky-haze)" />

      {/* back layer — far silhouettes */}
      <g fill="#0b101e">
        <rect x="-20" y="210" width="150" height="350" />
        <rect x="150" y="150" width="110" height="410" />
        <rect x="300" y="240" width="130" height="320" />
        <rect x="470" y="120" width="90" height="440" />
        <rect x="600" y="200" width="140" height="360" />
        <rect x="790" y="90" width="100" height="470" />
        <rect x="930" y="230" width="120" height="330" />
        <rect x="1090" y="160" width="100" height="400" />
        <rect x="1230" y="220" width="150" height="340" />
        <rect x="1400" y="140" width="80" height="420" />
        {/* spires */}
        <rect x="512" y="80" width="8" height="50" />
        <rect x="836" y="50" width="6" height="46" />
      </g>

      {/* mid layer */}
      <g>
        <g fill="#0e1526" stroke="#000" strokeWidth="4">
          <rect x="60" y="280" width="150" height="280" />
          <rect x="280" y="320" width="120" height="240" />
          <rect x="430" y="250" width="110" height="310" />
          <rect x="640" y="300" width="150" height="260" />
          <rect x="860" y="260" width="120" height="300" />
          <rect x="1050" y="310" width="140" height="250" />
          <rect x="1260" y="270" width="130" height="290" />
        </g>
        <rect x="72" y="292" width="126" height="248" fill="url(#win-magenta)" />
        <rect x="442" y="262" width="86" height="288" fill="url(#win-cyan)" />
        <rect x="872" y="272" width="96" height="278" fill="url(#win-cyan)" />
        <rect x="1272" y="282" width="106" height="268" fill="url(#win-magenta)" />
      </g>

      {/* front layer — dark hulks with signage */}
      <g>
        <g fill="#070b14" stroke="#000" strokeWidth="5">
          <rect x="-40" y="380" width="220" height="180" />
          <rect x="220" y="420" width="180" height="140" />
          <rect x="480" y="360" width="160" height="200" />
          <rect x="700" y="430" width="200" height="130" />
          <rect x="960" y="390" width="170" height="170" />
          <rect x="1190" y="430" width="180" height="130" />
          <rect x="1390" y="380" width="120" height="180" />
        </g>
        {/* windows on front hulks */}
        <rect x="492" y="372" width="136" height="180" fill="url(#win-cyan)" opacity="0.9" />
        <rect x="972" y="402" width="146" height="150" fill="url(#win-magenta)" opacity="0.9" />

        {/* neon signage bars */}
        <rect x="30" y="400" width="90" height="12" rx="4" fill="#2ee6d6" opacity="0.9" />
        <rect x="250" y="440" width="12" height="70" rx="4" fill="#ff2e63" opacity="0.9" />
        <rect x="740" y="446" width="110" height="10" rx="4" fill="#8b5cf6" opacity="0.9" />
        <rect x="1230" y="448" width="14" height="60" rx="4" fill="#2ee6d6" opacity="0.85" />

        {/* antennas with blinking beacons */}
        <line x1="560" y1="360" x2="560" y2="300" stroke="#000" strokeWidth="5" />
        <line x1="560" y1="360" x2="560" y2="302" stroke="#1a2338" strokeWidth="2.5" />
        <circle data-blink cx="560" cy="298" r="6" fill="#ff2e63" />
        <line x1="1040" y1="390" x2="1040" y2="336" stroke="#000" strokeWidth="5" />
        <line x1="1040" y1="390" x2="1040" y2="338" stroke="#1a2338" strokeWidth="2.5" />
        <circle data-blink cx="1040" cy="332" r="6" fill="#2ee6d6" />
      </g>

      {/* street glow line */}
      <rect x="0" y="552" width="1440" height="8" fill="#2ee6d6" opacity="0.25" />
    </svg>
  );
}
