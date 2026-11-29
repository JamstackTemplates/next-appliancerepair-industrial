import { appliances } from '../../content/appliances';
import { wordmark } from '../../content/business';

export const DETENT_ANGLES = [-135, -90, -45, 0, 45, 90, 135, 180] as const;

export function BrassDialLogo({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className} fill="none">
      <circle cx="20" cy="20" r="18" fill="var(--primary)" stroke="var(--steel-deep)" strokeWidth="1.75" />
      <circle cx="20" cy="20" r="14" fill="var(--brass)" stroke="var(--ink)" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="11.5" fill="none" stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="2 2.4" />
      <path d="M20 7.5L23.2 15.2H16.8L20 7.5Z" fill="var(--ink)" />
      <circle cx="20" cy="20" r="6" fill="var(--brass-hi)" stroke="var(--ink)" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="2.2" fill="var(--primary)" />
    </svg>
  );
}

/**
 * Signature Brass Program Dial SVG.
 * Center is (160, 160) in a 320x320 viewBox.
 * When `pointerAngle` is passed, rotates the brass pointer directly via inline style;
 * otherwise `pointerClassName` (e.g. `home-dial-pointer`) can drive CSS-only rotation.
 */
export function BrassDialFace({
  pointerAngle,
  pointerClassName = '',
  showBezelLabels = false,
  className = 'w-full h-auto',
  activeIndex,
}: {
  pointerAngle?: number;
  pointerClassName?: string;
  showBezelLabels?: boolean;
  className?: string;
  activeIndex?: number;
}) {
  const initials = (wordmark.match(/[\p{L}\p{N}]+/gu) ?? [])
    .slice(0, 2).map(word => Array.from(word)[0]).join('').toUpperCase();
  const knurlTicks = Array.from({ length: 48 }, (_, i) => i * 7.5);
  const cx = 160;
  const cy = 160;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 320"
      className={className}
      fill="none"
    >
      <defs>
        <pattern id="bd-halftone" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.9" fill="var(--steel-deep)" opacity="0.22" />
        </pattern>
      </defs>

      {/* Outer cast housing ring */}
      <circle cx={cx} cy={cy} r="154" fill="var(--plate)" stroke="var(--steel-deep)" strokeWidth="2.2" />
      <circle cx={cx} cy={cy} r="147" fill="url(#bd-halftone)" />
      <circle cx={cx} cy={cy} r="134" fill="var(--panel)" stroke="var(--steel-deep)" strokeWidth="1.75" />

      {/* Four mounting rivets on bezel */}
      {[
        [38, 38],
        [282, 38],
        [38, 282],
        [282, 282],
      ].map(([rx, ry], idx) => (
        <g key={idx}>
          <circle cx={rx} cy={ry} r="5" fill="var(--plate)" stroke="var(--steel-deep)" strokeWidth="1.5" />
          <line x1={rx - 3} y1={ry - 1} x2={rx + 3} y2={ry + 1} stroke="var(--steel-deep)" strokeWidth="1.3" />
        </g>
      ))}

      {/* Engraved detent ticks around bezel */}
      {DETENT_ANGLES.map((deg, idx) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        const x1 = cx + Math.cos(rad) * 108;
        const y1 = cy + Math.sin(rad) * 108;
        const x2 = cx + Math.cos(rad) * 124;
        const y2 = cy + Math.sin(rad) * 124;
        const dotX = cx + Math.cos(rad) * 130;
        const dotY = cy + Math.sin(rad) * 130;
        const isActive = activeIndex === idx;
        return (
          <g key={deg}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isActive ? 'var(--brass-ink)' : 'var(--steel-deep)'}
              strokeWidth={isActive ? '3' : '2'}
              strokeLinecap="round"
            />
            <circle
              cx={dotX}
              cy={dotY}
              r={isActive ? '4.2' : '2.8'}
              fill={isActive ? 'var(--lamp)' : 'var(--brass)'}
              stroke="var(--ink)"
              strokeWidth="1.2"
            />
          </g>
        );
      })}

      {/* Optional compact bezel numbers 01..08 */}
      {showBezelLabels &&
        appliances.map((item, idx) => {
          const deg = DETENT_ANGLES[idx];
          const rad = ((deg - 90) * Math.PI) / 180;
          const lx = cx + Math.cos(rad) * 141;
          const ly = cy + Math.sin(rad) * 141;
          return (
            <text
              key={item.id}
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="central"
              fill="var(--ink)"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
              fontWeight="700"
            >
              0{idx + 1}
            </text>
          );
        })}

      {/* Knurled brass outer knob */}
      <circle cx={cx} cy={cy} r="96" fill="var(--brass)" stroke="var(--ink)" strokeWidth="2.2" />
      {/* Two-stop flat highlight arc on brass */}
      <path
        d="M90 95 A96 96 0 0 1 225 92 L205 114 A68 68 0 0 0 112 116 Z"
        fill="var(--brass-hi)"
        opacity="0.62"
      />
      {/* Knurling hatch around outer rim */}
      {knurlTicks.map(deg => {
        const rad = (deg * Math.PI) / 180;
        const x1 = cx + Math.cos(rad) * 86;
        const y1 = cy + Math.sin(rad) * 86;
        const x2 = cx + Math.cos(rad) * 95;
        const y2 = cy + Math.sin(rad) * 95;
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--ink)"
            strokeWidth="1.3"
            opacity="0.55"
          />
        );
      })}

      {/* Inner recessed brass ring */}
      <circle cx={cx} cy={cy} r="76" fill="var(--brass)" stroke="var(--ink)" strokeWidth="1.8" />
      <circle cx={cx} cy={cy} r="66" fill="var(--brass-hi)" stroke="var(--ink)" strokeWidth="1.5" />

      {/* Rotating pointer assembly */}
      <g
        className={pointerClassName}
        style={
          pointerAngle !== undefined
            ? {
                transform: `rotate(${pointerAngle}deg)`,
                transformOrigin: `${cx}px ${cy}px`,
                transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
              }
            : undefined
        }
      >
        {/* Knurled pointer bar */}
        <path
          d="M160 54 L173 92 L168 188 L152 188 L147 92 Z"
          fill="var(--primary)"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Pointer tip accent */}
        <path d="M160 60 L166 80 H154 Z" fill="var(--lamp)" />
        {/* Grip flutes */}
        <line x1="156" y1="98" x2="156" y2="176" stroke="var(--on-primary)" strokeWidth="1.3" opacity="0.5" />
        <line x1="164" y1="98" x2="164" y2="176" stroke="var(--on-primary)" strokeWidth="1.3" opacity="0.5" />
      </g>

      {/* Center cap with business monogram */}
      <circle cx={cx} cy={cy} r="32" fill="var(--panel)" stroke="var(--ink)" strokeWidth="2.2" />
      <circle cx={cx} cy={cy} r="27" fill="none" stroke="var(--brass)" strokeWidth="1.8" />
      <text
        x={cx}
        y={cy + 2}
        textAnchor="middle"
        dominantBaseline="central"
        fill="var(--ink)"
        fontFamily="var(--font-script)"
        fontSize="24"
      >
        {initials}
      </text>
    </svg>
  );
}
