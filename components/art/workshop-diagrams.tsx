import type { ReactNode } from 'react';
import { zones } from '../../content/fees';
import { Rivet } from './workshop-motifs';

/** Stamped aluminium Rating Plate with four rivets and B612 Mono fields. */
export function RatingPlate({
  title = 'BRASS DIAL APPLIANCE REPAIR · MPLS',
  model = 'WM3900HWA/01',
  serial = '904KWXY01482',
  volts = '120V',
  hz = '60Hz',
  amps = '12A',
  mfd = '2021-04',
  highlightModel = false,
  className = '',
  children,
}: {
  title?: string;
  model?: string;
  serial?: string;
  volts?: string;
  hz?: string;
  amps?: string;
  mfd?: string;
  highlightModel?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`rating-plate relative p-5 sm:p-6 ${className}`}>
      <Rivet className="absolute top-2.5 left-2.5 h-2.5 w-2.5" />
      <Rivet className="absolute top-2.5 right-2.5 h-2.5 w-2.5" />
      <Rivet className="absolute bottom-2.5 left-2.5 h-2.5 w-2.5" />
      <Rivet className="absolute bottom-2.5 right-2.5 h-2.5 w-2.5" />

      <div className="border-b border-steel-deep/50 pb-2 text-center font-mono text-[0.68rem] font-bold tracking-[0.14em] uppercase">
        {title}
      </div>

      {children ? (
        <div className="mt-3">{children}</div>
      ) : (
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 font-mono text-xs sm:text-sm">
          <div
            className={`col-span-2 flex items-baseline justify-between gap-2 border-b border-plate-line pb-2 ${
              highlightModel ? 'rounded-xs bg-brass/25 px-2 py-1 ring-1 ring-brass' : ''
            }`}
          >
            <dt className="font-bold tracking-wider text-muted">MOD.</dt>
            <dd className="font-bold tracking-wide text-ink">{model}</dd>
          </div>
          <div className="col-span-2 flex items-baseline justify-between gap-2 border-b border-plate-line pb-2">
            <dt className="font-bold tracking-wider text-muted">SER.</dt>
            <dd className="tracking-wide text-ink">{serial}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-muted">V</dt>
            <dd className="font-bold">{volts}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-muted">Hz</dt>
            <dd className="font-bold">{hz}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-muted">A</dt>
            <dd className="font-bold">{amps}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-muted">MFD</dt>
            <dd className="font-bold">{mfd}</dd>
          </div>
        </dl>
      )}
    </div>
  );
}

/** Concentric Zone Rings around a drawn Stone Arch Bridge arch silhouette. */
export function ZoneRingsDiagram({ className = 'w-full h-auto' }: { className?: string }) {
  const [z1, z2, z3] = zones;
  return (
    <svg
      role="img"
      aria-label={`Service zone rings centered on the Stone Arch Bridge: Zone 1 $${z1.callOut}, Zone 2 $${z2.callOut}, Zone 3 $${z3.callOut}`}
      viewBox="0 0 420 340"
      className={className}
      fill="none"
    >
      {/* Zone 3 outer ring */}
      <circle cx="210" cy="172" r="154" fill="var(--plate)" opacity="0.48" stroke="var(--steel-deep)" strokeWidth="1.8" strokeDasharray="6 4" />
      {/* Zone 2 middle ring */}
      <circle cx="210" cy="172" r="112" fill="var(--panel)" stroke="var(--steel-deep)" strokeWidth="1.8" />
      {/* Zone 1 inner ring */}
      <circle cx="210" cy="172" r="68" fill="var(--brass)" opacity="0.24" stroke="var(--brass-ink)" strokeWidth="2" />

      {/* Crosshair axis ticks */}
      <line x1="210" y1="10" x2="210" y2="334" stroke="var(--steel-deep)" strokeWidth="1" opacity="0.28" />
      <line x1="36" y1="172" x2="384" y2="172" stroke="var(--steel-deep)" strokeWidth="1" opacity="0.28" />

      {/* Stone Arch Bridge silhouette at center */}
      <g stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M164 176 H256 M168 176 V189 H176 A10 10 0 0 1 196 189 H202 A10 10 0 0 1 222 189 H228 A10 10 0 0 1 248 189 H252 V176"
          fill="var(--primary)"
        />
        {/* River ripple below arches */}
        <path d="M170 198 C185 194, 198 202, 212 198 C226 194, 238 202, 252 198" stroke="var(--steel-deep)" strokeWidth="1.4" />
      </g>

      <text x="210" y="164" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
        STONE ARCH
      </text>

      {/* Stamped Zone labels on the rings */}
      {/* Zone 1 */}
      <g transform="translate(210, 122)">
        <rect x="-48" y="-12" width="96" height="22" rx="2" fill="var(--panel)" stroke="var(--steel-deep)" strokeWidth="1.5" />
        <text x="0" y="2.5" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
          Z1 · ${z1.callOut}
        </text>
      </g>

      {/* Zone 2 */}
      <g transform="translate(210, 72)">
        <rect x="-50" y="-12" width="100" height="22" rx="2" fill="var(--panel)" stroke="var(--steel-deep)" strokeWidth="1.5" />
        <text x="0" y="2.5" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
          Z2 · ${z2.callOut}
        </text>
      </g>

      {/* Zone 3 */}
      <g transform="translate(210, 28)">
        <rect x="-52" y="-12" width="104" height="22" rx="2" fill="var(--panel)" stroke="var(--steel-deep)" strokeWidth="1.5" />
        <text x="0" y="2.5" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
          Z3 · ${z3.callOut}
        </text>
      </g>

      {/* Bottom ring caption */}
      <text x="210" y="314" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
        RIVER RING → CITY RING → METRO RING
      </text>
    </svg>
  );
}

/** Clock-face dial showing first 30 minutes shaded brass and 15-minute labour ticks at $36. */
export function DiagnosisClockDiagram({
  labourRate,
  className = 'w-full max-w-xs h-auto',
}: {
  labourRate: number;
  className?: string;
}) {
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg
      role="img"
      aria-label={`Diagnosis clock: first 30 minutes included in call-out, then $${labourRate} per 15 minutes after quote approval`}
      viewBox="0 0 280 280"
      className={className}
      fill="none"
    >
      <circle cx="140" cy="140" r="120" fill="var(--panel)" stroke="var(--steel-deep)" strokeWidth="2.2" />
      {/* First 30 minutes shaded brass (12 o'clock to 6 o'clock) */}
      <path d="M140 140 L140 32 A108 108 0 0 1 140 248 Z" fill="var(--brass)" opacity="0.32" />
      {/* 15-minute ticks */}
      {ticks.map((deg, idx) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        const inner = idx % 3 === 0 ? 94 : 102;
        const x1 = 140 + Math.cos(rad) * inner;
        const y1 = 140 + Math.sin(rad) * inner;
        const x2 = 140 + Math.cos(rad) * 114;
        const y2 = 140 + Math.sin(rad) * 114;
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--ink)"
            strokeWidth={idx % 3 === 0 ? '2.5' : '1.4'}
            strokeLinecap="round"
          />
        );
      })}
      {/* Labels */}
      <text x="184" y="135" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-display)" fontSize="34" fontWeight="850">
        30M
      </text>
      <text x="184" y="154" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
        INCLUDED
      </text>

      <text x="90" y="102" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
        +${labourRate}
      </text>
      <text x="90" y="116" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="8.5">
        45-60M
      </text>

      <text x="90" y="180" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
        +${labourRate}
      </text>
      <text x="90" y="194" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="8.5">
        30-45M
      </text>

      {/* Clock hands */}
      <line x1="140" y1="140" x2="140" y2="52" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
      <line x1="140" y1="140" x2="140" y2="210" stroke="var(--primary)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="140" cy="140" r="7" fill="var(--brass)" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}

/** 404 Error F4-04 console with blinking seven-segment display, open drum door and single odd sock. */
export function ErrorConsoleArt({ className = 'w-full max-w-md h-auto' }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Washer control console displaying blinking error code F4-04 with an open drum door and a single odd sock inside"
      viewBox="0 0 420 320"
      className={className}
      fill="none"
    >
      {/* Washer cabinet */}
      <rect x="46" y="20" width="248" height="284" rx="8" fill="var(--panel)" stroke="var(--ink)" strokeWidth="2.2" />
      {/* Control console top */}
      <rect x="46" y="20" width="248" height="72" rx="6" fill="var(--plate)" stroke="var(--ink)" strokeWidth="2.2" />
      {/* Seven-segment error readout */}
      <rect x="64" y="34" width="128" height="44" rx="4" fill="#141A18" stroke="var(--steel-deep)" strokeWidth="2" />
      <text
        x="128"
        y="65"
        textAnchor="middle"
        fill="var(--lamp)"
        fontFamily="var(--font-mono)"
        fontSize="26"
        fontWeight="700"
        letterSpacing="3"
        className="error-blink"
      >
        F4-04
      </text>
      {/* Brass program dial on console */}
      <circle cx="242" cy="56" r="20" fill="var(--brass)" stroke="var(--ink)" strokeWidth="2" />
      <line x1="242" y1="40" x2="242" y2="56" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />

      {/* Open drum opening */}
      <circle cx="170" cy="196" r="74" fill="var(--plate)" stroke="var(--ink)" strokeWidth="2.2" />
      <circle cx="170" cy="196" r="56" fill="var(--steel-deep)" opacity="0.22" stroke="var(--ink)" strokeWidth="2" />

      {/* Single odd striped sock resting inside the drum */}
      <g stroke="var(--ink)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M150 184 L162 180 L170 212 C173 220, 188 220, 198 226 C204 230, 200 242, 189 240 L162 232 C154 229, 152 222, 150 214 Z"
          fill="var(--alert)"
        />
        <line x1="152" y1="191" x2="164" y2="188" stroke="var(--panel)" strokeWidth="2.4" />
        <line x1="154" y1="198" x2="166" y2="195" stroke="var(--panel)" strokeWidth="2.4" />
      </g>

      {/* Swung-open porthole door on right */}
      <ellipse cx="326" cy="196" rx="46" ry="74" fill="var(--panel)" stroke="var(--ink)" strokeWidth="2.2" />
      <ellipse cx="326" cy="196" rx="28" ry="52" fill="var(--plate)" stroke="var(--ink)" strokeWidth="1.8" />
    </svg>
  );
}
