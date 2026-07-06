type HeroFigureProps = {
  className?: string;
} & React.SVGProps<SVGSVGElement>;

/**
 * The Last Engineer — stylized cyberpunk hero. Dark hair, confident
 * stance, laptop held like a shield, glowing code sword raised. Rim-lit
 * cyan on the right, magenta on the left, per the mood boards.
 * `[data-sword]` lets GSAP pulse the blade glow on arrival.
 */
export default function HeroFigure({ className, ...rest }: HeroFigureProps) {
  return (
    <svg viewBox="0 0 420 560" className={className} aria-hidden="true" {...rest}>
      <defs>
        <linearGradient id="blade-grad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#2ee6d6" />
          <stop offset="0.5" stopColor="#3efcec" />
          <stop offset="1" stopColor="#f5f5f0" />
        </linearGradient>
        <filter id="sword-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="soft-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* cape */}
      <g fill="#0a0e1a" stroke="#000" strokeWidth="4">
        <path d="M154 240 C122 320 118 420 96 502 C152 472 162 420 160 330 Z" />
        <path d="M266 240 C298 320 302 420 324 502 C268 472 258 420 260 330 Z" />
      </g>
      <path d="M100 494 C120 430 124 340 152 250" fill="none" stroke="#ff3d68" strokeWidth="3" opacity="0.7" />
      <path d="M320 494 C300 430 296 340 268 250" fill="none" stroke="#3efcec" strokeWidth="3" opacity="0.7" />

      {/* legs — black outline pass, then suit color */}
      <g fill="none" strokeLinecap="round">
        <path d="M192 360 C186 412 178 462 172 512" stroke="#000" strokeWidth="36" />
        <path d="M228 360 C238 412 250 462 258 512" stroke="#000" strokeWidth="36" />
        <path d="M192 360 C186 412 178 462 172 512" stroke="#0d1424" strokeWidth="27" />
        <path d="M228 360 C238 412 250 462 258 512" stroke="#0d1424" strokeWidth="27" />
      </g>
      {/* boots with cyan trim */}
      <g stroke="#000" strokeWidth="5">
        <rect x="148" y="506" width="56" height="28" rx="9" fill="#0a0e1a" />
        <rect x="236" y="506" width="56" height="28" rx="9" fill="#0a0e1a" />
      </g>
      <rect x="154" y="512" width="44" height="5" rx="2.5" fill="#2ee6d6" />
      <rect x="242" y="512" width="44" height="5" rx="2.5" fill="#2ee6d6" />

      {/* torso */}
      <path
        d="M150 232 C172 218 248 218 270 232 L262 330 C262 352 240 366 210 366 C180 366 158 352 158 330 Z"
        fill="#101a30"
        stroke="#000"
        strokeWidth="5"
      />
      {/* belt */}
      <rect x="172" y="350" width="76" height="15" rx="5" fill="#0a0e1a" stroke="#000" strokeWidth="4" />
      <rect x="202" y="353" width="16" height="9" rx="3" fill="#2ee6d6" />
      {/* chest emblem */}
      <rect x="184" y="252" width="52" height="42" rx="9" fill="#05070d" stroke="#000" strokeWidth="4" />
      <text
        x="210"
        y="282"
        textAnchor="middle"
        fontSize="24"
        fill="#3efcec"
        filter="url(#soft-glow)"
        style={{ fontFamily: "ui-monospace, Consolas, monospace", fontWeight: 700 }}
      >
        {"</>"}
      </text>

      {/* torso rim light */}
      <path d="M266 238 L259 328" stroke="#3efcec" strokeWidth="4" opacity="0.9" strokeLinecap="round" />
      <path d="M154 238 L161 328" stroke="#ff3d68" strokeWidth="4" opacity="0.9" strokeLinecap="round" />

      {/* right arm raised with the code sword */}
      <g fill="none" strokeLinecap="round">
        <path d="M260 252 C292 242 310 224 320 202" stroke="#000" strokeWidth="30" />
        <path d="M260 252 C292 242 310 224 320 202" stroke="#101a30" strokeWidth="22" />
      </g>
      <g data-sword>
        <g transform="rotate(-35 320 198)">
          {/* glow pass behind the blade */}
          <polygon
            points="310,192 330,192 325,58 320,44 315,58"
            fill="#2ee6d6"
            opacity="0.85"
            filter="url(#sword-glow)"
          />
          {/* blade */}
          <polygon
            points="312,190 328,190 324,60 320,46 316,60"
            fill="url(#blade-grad)"
            stroke="#000"
            strokeWidth="3"
          />
          {/* white energy core */}
          <line x1="320" y1="182" x2="320" y2="64" stroke="#f5f5f0" strokeWidth="3" opacity="0.9" />
          {/* crossguard, gem, grip */}
          <rect x="300" y="186" width="40" height="11" rx="5" fill="#0a0e1a" stroke="#000" strokeWidth="3" />
          <circle cx="320" cy="191.5" r="4.5" fill="#ff2e63" stroke="#000" strokeWidth="2" />
          <rect x="313" y="197" width="14" height="28" rx="6" fill="#0a0e1a" stroke="#000" strokeWidth="3" />
        </g>
      </g>
      {/* sword hand on top of the grip */}
      <circle cx="322" cy="200" r="13" fill="#d9a066" stroke="#000" strokeWidth="4" />

      {/* left arm holding the laptop shield */}
      <g fill="none" strokeLinecap="round">
        <path d="M160 252 C130 270 114 300 120 330" stroke="#000" strokeWidth="30" />
        <path d="M160 252 C130 270 114 300 120 330" stroke="#101a30" strokeWidth="22" />
      </g>
      <g transform="rotate(-10 128 365)">
        <rect x="76" y="300" width="104" height="130" rx="14" fill="#0a1020" stroke="#000" strokeWidth="6" />
        <rect
          x="85"
          y="309"
          width="86"
          height="112"
          rx="10"
          fill="none"
          stroke="#2ee6d6"
          strokeWidth="3"
          filter="url(#soft-glow)"
        />
        <circle cx="128" cy="365" r="22" fill="none" stroke="#2ee6d6" strokeWidth="3" />
        <text
          x="128"
          y="373"
          textAnchor="middle"
          fontSize="20"
          fill="#3efcec"
          style={{ fontFamily: "ui-monospace, Consolas, monospace", fontWeight: 700 }}
        >
          {"</>"}
        </text>
      </g>
      {/* shield hand */}
      <circle cx="121" cy="332" r="12" fill="#d9a066" stroke="#000" strokeWidth="4" />

      {/* neck + head */}
      <rect x="198" y="204" width="24" height="24" fill="#d9a066" stroke="#000" strokeWidth="4" />
      <circle cx="210" cy="170" r="42" fill="#d9a066" stroke="#000" strokeWidth="5" />
      {/* dark swept hair */}
      <path
        d="M168 168 C166 128 186 112 212 112 C240 112 254 130 252 162 C244 140 230 134 214 138 C196 142 176 146 168 168 Z"
        fill="#171320"
        stroke="#000"
        strokeWidth="4"
      />
      {/* determined brows + eyes */}
      <path d="M186 158 L204 164" stroke="#000" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M234 158 L216 164" stroke="#000" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="196" cy="172" r="3.5" fill="#05070d" />
      <circle cx="224" cy="172" r="3.5" fill="#05070d" />
      {/* confident smirk */}
      <path d="M196 192 Q212 200 228 190" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* face rim light */}
      <path d="M246 148 C252 166 250 186 240 198" stroke="#3efcec" strokeWidth="4" fill="none" opacity="0.9" strokeLinecap="round" />
      <path d="M174 148 C168 166 170 186 180 198" stroke="#ff3d68" strokeWidth="4" fill="none" opacity="0.9" strokeLinecap="round" />
    </svg>
  );
}
