type EmployerFigureProps = {
  className?: string;
  /** Visual variant: hairstyle / tie color / skin tone */
  variant?: 1 | 2 | 3;
  /** Default (pre-rescue) expression */
  mood?: "angry" | "disappointed" | "shouting";
} & React.SVGProps<SVGSVGElement>;

const VARIANTS = {
  1: { skin: "#d9a066", hair: "#171320", tie: "#ff2e63", shirt: "#131b30" },
  2: { skin: "#b07850", hair: "#2a2233", tie: "#2ee6d6", shirt: "#101724" },
  3: { skin: "#e8b884", hair: "#3d2b1f", tie: "#8b5cf6", shirt: "#151d33" },
} as const;

/**
 * Exhausted employer bust — phone clamped to ear.
 * Three variants so the trio reads as a crowd, not clones, each with its
 * own `mood`. Renders both expressions stacked:
 * - `[data-face-grumpy]` — the mood face (visible by default)
 * - `[data-face-wow]`    — wide-eyed awe (opacity 0; GSAP fades it in when
 *   the hero lands)
 */
export default function EmployerFigure({
  className,
  variant = 1,
  mood = "shouting",
  ...rest
}: EmployerFigureProps) {
  const v = VARIANTS[variant];
  const flipHair = variant === 2;

  return (
    <svg viewBox="0 0 220 240" className={className} aria-hidden="true" {...rest}>
      {/* shoulders / suit */}
      <path
        d="M30 240 C30 190 62 168 110 168 C158 168 190 190 190 240 Z"
        fill={v.shirt}
        stroke="#000"
        strokeWidth="5"
      />
      {/* collar + tie */}
      <path d="M96 172 L110 192 L124 172" fill="none" stroke="#f5f5f0" strokeWidth="5" />
      <path
        d="M104 190 L110 184 L116 190 L112 226 L108 226 Z"
        fill={v.tie}
        stroke="#000"
        strokeWidth="3"
      />
      {/* neck */}
      <rect x="96" y="140" width="28" height="34" fill={v.skin} stroke="#000" strokeWidth="4" />
      {/* head */}
      <circle cx="110" cy="100" r="46" fill={v.skin} stroke="#000" strokeWidth="5" />
      {/* hair */}
      <path
        d={
          flipHair
            ? "M64 96 C64 56 90 46 112 48 C140 50 156 66 156 88 C140 74 128 70 116 72 C96 76 74 74 64 96 Z"
            : "M64 92 C66 58 88 46 110 46 C134 46 154 60 156 92 C146 72 132 66 110 68 C88 70 72 76 64 92 Z"
        }
        fill={v.hair}
        stroke="#000"
        strokeWidth="4"
      />
      {/* mood face — visible by default; GSAP crossfades to the wow face */}
      <g data-face-grumpy>
        {mood === "angry" && (
          <>
            {/* brows knitted hard inward */}
            <path d="M82 80 L102 90" stroke="#000" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M138 80 L118 90" stroke="#000" strokeWidth="4.5" strokeLinecap="round" />
            {/* narrowed glare */}
            <path d="M86 98 L100 98" stroke="#000" strokeWidth="4" strokeLinecap="round" />
            <path d="M120 98 L134 98" stroke="#000" strokeWidth="4" strokeLinecap="round" />
            {/* clenched frown */}
            <path d="M96 133 Q110 123 124 133" stroke="#000" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            {/* comic anger mark on the temple */}
            <g stroke="#ff2e63" strokeWidth="3" strokeLinecap="round">
              <path d="M72 62 Q76 66 72 70" fill="none" />
              <path d="M80 58 Q84 62 80 66" fill="none" />
            </g>
          </>
        )}
        {mood === "disappointed" && (
          <>
            {/* fallen brows — inner ends lifted */}
            <path d="M84 90 L102 83" stroke="#000" strokeWidth="4" strokeLinecap="round" />
            <path d="M136 90 L118 83" stroke="#000" strokeWidth="4" strokeLinecap="round" />
            {/* heavy downcast lids */}
            <path d="M84 97 Q92 103 100 97" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M120 97 Q128 103 136 97" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
            {/* small sad mouth — corners drooping */}
            <path d="M100 133 Q110 125 120 133" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
            {/* sigh drop */}
            <path
              d="M158 74 C164 84 166 90 160 94 C154 90 152 82 158 74 Z"
              fill="#2ee6d6"
              stroke="#000"
              strokeWidth="2.5"
            />
          </>
        )}
        {mood === "shouting" && (
          <>
            {/* tired eyes — heavy lids + bags */}
            <path d="M84 96 Q92 100 100 96" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M120 96 Q128 100 136 96" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M86 106 Q92 110 98 106" stroke="#000" strokeWidth="2.5" fill="none" opacity="0.55" strokeLinecap="round" />
            <path d="M122 106 Q128 110 134 106" stroke="#000" strokeWidth="2.5" fill="none" opacity="0.55" strokeLinecap="round" />
            {/* worried brows */}
            <path d="M82 84 L102 88" stroke="#000" strokeWidth="4" strokeLinecap="round" />
            <path d="M138 84 L118 88" stroke="#000" strokeWidth="4" strokeLinecap="round" />
            {/* open frown — mid-shout into the phone */}
            <path
              d="M96 126 Q110 120 124 126 Q118 138 102 138 Q98 132 96 126 Z"
              fill="#40111c"
              stroke="#000"
              strokeWidth="3.5"
            />
            {/* sweat drop */}
            <path
              d="M158 74 C164 84 166 90 160 94 C154 90 152 82 158 74 Z"
              fill="#2ee6d6"
              stroke="#000"
              strokeWidth="2.5"
            />
          </>
        )}
      </g>
      {/* wow face — hidden until the hero lands */}
      <g data-face-wow opacity="0">
        {/* brows shot up */}
        <path d="M82 76 Q92 68 102 74" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M138 76 Q128 68 118 74" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* saucer eyes */}
        <circle cx="92" cy="94" r="9" fill="#f5f0e6" stroke="#000" strokeWidth="3" />
        <circle cx="128" cy="94" r="9" fill="#f5f0e6" stroke="#000" strokeWidth="3" />
        <circle cx="92" cy="94" r="3.5" fill="#05070d" />
        <circle cx="128" cy="94" r="3.5" fill="#05070d" />
        {/* jaw-drop mouth */}
        <ellipse cx="110" cy="130" rx="11" ry="13" fill="#40111c" stroke="#000" strokeWidth="3.5" />
        {/* amazement sparks */}
        <path d="M66 62 L66 74 M60 68 L72 68" stroke="#2ee6d6" strokeWidth="3" strokeLinecap="round" />
        <path d="M152 56 L152 66 M147 61 L157 61" stroke="#2ee6d6" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* arm raising the phone */}
      <path
        d="M178 240 C186 200 178 168 156 140"
        fill="none"
        stroke={v.shirt}
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path
        d="M178 240 C186 200 178 168 156 140"
        fill="none"
        stroke="#000"
        strokeWidth="30"
        strokeLinecap="round"
        opacity="0.9"
        style={{ paintOrder: "stroke" }}
      />
      <path
        d="M178 240 C186 200 178 168 156 140"
        fill="none"
        stroke={v.shirt}
        strokeWidth="24"
        strokeLinecap="round"
      />
      {/* hand */}
      <circle cx="156" cy="136" r="14" fill={v.skin} stroke="#000" strokeWidth="4" />
      {/* phone against the ear */}
      <rect
        x="146"
        y="92"
        width="26"
        height="52"
        rx="7"
        transform="rotate(-14 159 118)"
        fill="#0a0e1a"
        stroke="#000"
        strokeWidth="4"
      />
      <rect
        x="150"
        y="98"
        width="18"
        height="36"
        rx="3"
        transform="rotate(-14 159 118)"
        fill="#2ee6d6"
        opacity="0.5"
      />
    </svg>
  );
}
