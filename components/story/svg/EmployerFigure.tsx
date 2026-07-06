type EmployerFigureProps = {
  className?: string;
  /** Visual variant: hairstyle / tie color / skin tone */
  variant?: 1 | 2 | 3;
} & React.SVGProps<SVGSVGElement>;

const VARIANTS = {
  1: { skin: "#d9a066", hair: "#171320", tie: "#ff2e63", shirt: "#131b30" },
  2: { skin: "#b07850", hair: "#2a2233", tie: "#2ee6d6", shirt: "#101724" },
  3: { skin: "#e8b884", hair: "#3d2b1f", tie: "#8b5cf6", shirt: "#151d33" },
} as const;

/**
 * Exhausted employer bust — phone clamped to ear, eye bags, sweat drop.
 * Three variants so the Chapter 2 panel reads as a crowd, not clones.
 */
export default function EmployerFigure({
  className,
  variant = 1,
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
