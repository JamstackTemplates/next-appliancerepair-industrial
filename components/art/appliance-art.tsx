import type { Appliance } from '../../content/appliances';

/** 28px engineering line-drawing pictogram for each of the 8 appliances. */
export function AppliancePictogram({
  id,
  className = 'w-7 h-7',
}: {
  id: string;
  className?: string;
}) {
  const stroke = {
    stroke: 'currentColor',
    strokeWidth: '1.75',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="none">
      {id === 'front-load-washer' && (
        <>
          <rect x="5" y="3" width="22" height="26" rx="2" {...stroke} />
          <line x1="5" y1="9" x2="27" y2="9" {...stroke} />
          <circle cx="9.5" cy="6" r="1.2" fill="currentColor" />
          <circle cx="22.5" cy="6" r="1.4" {...stroke} />
          <circle cx="16" cy="19" r="6.5" {...stroke} />
          <circle cx="16" cy="19" r="3.5" {...stroke} />
        </>
      )}
      {id === 'top-load-washer' && (
        <>
          <rect x="6" y="7" width="20" height="22" rx="1.5" {...stroke} />
          <path d="M6 7L8 3h16l2 4" {...stroke} />
          <line x1="10" y1="11" x2="22" y2="11" {...stroke} />
          <circle cx="21" cy="5.2" r="1" fill="currentColor" />
          <path d="M12 19c1.3-1.4 2.7 1.4 4 0s2.7 1.4 4 0" {...stroke} />
        </>
      )}
      {id === 'dryer' && (
        <>
          <rect x="5" y="4" width="22" height="25" rx="2" {...stroke} />
          <line x1="5" y1="10" x2="27" y2="10" {...stroke} />
          <circle cx="22" cy="7" r="1.4" {...stroke} />
          <rect x="9.5" y="13.5" width="13" height="12" rx="2" {...stroke} />
          <path d="M13 18c1-1.3 2 1.3 3 0M16 21c1-1.3 2 1.3 3 0" {...stroke} />
        </>
      )}
      {id === 'refrigerator' && (
        <>
          <rect x="7" y="3" width="18" height="26" rx="2" {...stroke} />
          <line x1="7" y1="18" x2="25" y2="18" {...stroke} />
          <line x1="16" y1="3" x2="16" y2="18" {...stroke} />
          <line x1="13.5" y1="9" x2="13.5" y2="14" {...stroke} />
          <line x1="18.5" y1="9" x2="18.5" y2="14" {...stroke} />
          <line x1="11" y1="21.5" x2="21" y2="21.5" {...stroke} />
        </>
      )}
      {id === 'dishwasher' && (
        <>
          <rect x="5" y="4" width="22" height="24" rx="1.5" {...stroke} />
          <line x1="5" y1="9.5" x2="27" y2="9.5" {...stroke} />
          <line x1="12" y1="6.8" x2="20" y2="6.8" {...stroke} />
          <path d="M10 15h12M11 21h10M13 15v6M16 15v6M19 15v6" {...stroke} />
        </>
      )}
      {id === 'range-oven' && (
        <>
          <rect x="5" y="6" width="22" height="23" rx="1.5" {...stroke} />
          <path d="M7 6V4h18v2" {...stroke} />
          <circle cx="9.5" cy="9" r="1" fill="currentColor" />
          <circle cx="13.5" cy="9" r="1" fill="currentColor" />
          <circle cx="18.5" cy="9" r="1" fill="currentColor" />
          <circle cx="22.5" cy="9" r="1" fill="currentColor" />
          <rect x="8.5" y="13" width="15" height="9.5" rx="1" {...stroke} />
          <line x1="8.5" y1="25.5" x2="23.5" y2="25.5" {...stroke} />
        </>
      )}
      {id === 'cooktop' && (
        <>
          <rect x="3" y="7" width="26" height="18" rx="2" {...stroke} />
          <circle cx="10.5" cy="13" r="3.2" {...stroke} />
          <circle cx="21.5" cy="13" r="2.4" {...stroke} />
          <circle cx="10.5" cy="20.5" r="2.2" {...stroke} />
          <circle cx="21.5" cy="19.5" r="3.2" {...stroke} />
        </>
      )}
      {id === 'otr-microwave' && (
        <>
          <rect x="3" y="8" width="26" height="16" rx="1.5" {...stroke} />
          <rect x="6" y="11" width="15" height="10" rx="1" {...stroke} />
          <line x1="24" y1="11.5" x2="26" y2="11.5" {...stroke} />
          <line x1="24" y1="15" x2="26" y2="15" {...stroke} />
          <line x1="24" y1="18.5" x2="26" y2="18.5" {...stroke} />
        </>
      )}
    </svg>
  );
}

/**
 * Detailed front elevation drawing for each of the 8 appliances.
 * Doors/drawers/lids are drawn open to expose the rating plate, with a pulsing
 * hotspot ring placed at `appliance.plate.hotspot` (% of viewBox).
 */
export function ApplianceElevation({
  appliance,
  className = 'w-full h-auto',
  showCalloutLabel = true,
}: {
  appliance: Appliance;
  className?: string;
  showCalloutLabel?: boolean;
}) {
  const hx = (appliance.plate.hotspot.x / 100) * 280;
  const hy = (appliance.plate.hotspot.y / 100) * 320;

  return (
    <svg
      role="img"
      aria-label={`${appliance.name} front elevation showing rating plate location`}
      viewBox="0 0 280 320"
      className={className}
      fill="none"
    >
      <defs>
        <pattern id={`ht-${appliance.id}`} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.85" fill="var(--steel-deep)" opacity="0.22" />
        </pattern>
      </defs>

      {/* Floor / workbench baseline */}
      <line x1="20" y1="296" x2="260" y2="296" stroke="var(--steel-deep)" strokeWidth="2" strokeLinecap="round" />

      {appliance.id === 'front-load-washer' && (
        <g stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="52" y="36" width="176" height="258" rx="6" fill="var(--panel)" />
          <rect x="52" y="36" width="176" height="46" rx="4" fill="var(--plate)" />
          {/* Detergent drawer slightly pulled */}
          <rect x="64" y="46" width="54" height="24" rx="2" fill="var(--panel)" />
          <line x1="74" y1="58" x2="108" y2="58" />
          {/* Control dial */}
          <circle cx="146" cy="59" r="13" fill="var(--brass)" />
          <line x1="146" y1="49" x2="146" y2="59" />
          {/* Status buttons */}
          <rect x="174" y="51" width="42" height="16" rx="2" fill="var(--steel-deep)" />
          {/* Porthole opening */}
          <circle cx="140" cy="176" r="64" fill="var(--plate)" />
          <circle cx="140" cy="176" r="48" fill={`url(#ht-${appliance.id})`} />
          <circle cx="140" cy="176" r="48" />
          {/* Open porthole door swung right */}
          <ellipse cx="222" cy="176" rx="22" ry="62" fill="var(--panel)" />
          <ellipse cx="222" cy="176" rx="12" ry="44" fill="var(--plate)" />
          {/* Kick-plate filter flap */}
          <rect x="178" y="256" width="36" height="26" rx="2" fill="var(--plate)" />
          {/* Rating plate strip inside frame */}
          <rect x="172" y="138" width="14" height="20" rx="1.5" fill="var(--brass-hi)" />
        </g>
      )}

      {appliance.id === 'top-load-washer' && (
        <g stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Raised lid swung up */}
          <path d="M62 110 L76 34 H204 L218 110 Z" fill="var(--plate)" />
          <rect x="86" y="46" width="108" height="48" rx="3" fill="var(--panel)" />
          {/* Control console */}
          <rect x="58" y="96" width="164" height="26" rx="2" fill="var(--plate)" />
          <circle cx="140" cy="109" r="8" fill="var(--brass)" />
          {/* Main cabinet */}
          <rect x="54" y="122" width="172" height="172" rx="4" fill="var(--panel)" />
          {/* Open tub rim perspective */}
          <ellipse cx="140" cy="146" rx="64" ry="18" fill={`url(#ht-${appliance.id})`} />
          <ellipse cx="140" cy="146" rx="64" ry="18" />
          {/* Agitator post */}
          <path d="M133 142 L136 154 H144 L147 142 Z" fill="var(--plate)" />
          {/* Rating plate on rear rim */}
          <rect x="134" y="96" width="22" height="10" rx="1" fill="var(--brass-hi)" />
        </g>
      )}

      {appliance.id === 'dryer' && (
        <g stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="56" y="36" width="168" height="258" rx="5" fill="var(--panel)" />
          <rect x="56" y="36" width="168" height="44" rx="4" fill="var(--plate)" />
          <circle cx="140" cy="58" r="12" fill="var(--brass)" />
          <circle cx="186" cy="58" r="7" fill="var(--panel)" />
          <circle cx="94" cy="58" r="7" fill="var(--panel)" />
          {/* Open drum cavity */}
          <rect x="84" y="106" width="112" height="114" rx="12" fill="var(--plate)" />
          <circle cx="140" cy="164" r="46" fill={`url(#ht-${appliance.id})`} />
          <circle cx="140" cy="164" r="46" />
          {/* Lint filter slot */}
          <rect x="112" y="206" width="56" height="10" rx="2" fill="var(--panel)" />
          {/* Swung-open square door on left */}
          <path d="M84 106 L34 118 V212 L84 220 Z" fill="var(--panel)" />
          <path d="M74 120 L46 128 V200 L74 206 Z" fill="var(--plate)" />
          {/* Rating plate on left cabinet frame */}
          <rect x="90" y="164" width="14" height="22" rx="1.5" fill="var(--brass-hi)" />
        </g>
      )}

      {appliance.id === 'refrigerator' && (
        <g stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Main fridge body */}
          <rect x="58" y="28" width="164" height="266" rx="5" fill="var(--panel)" />
          {/* Open fresh-food interior */}
          <rect x="68" y="38" width="144" height="156" rx="2" fill={`url(#ht-${appliance.id})`} />
          <rect x="68" y="38" width="144" height="156" rx="2" />
          {/* Interior shelves */}
          <line x1="70" y1="84" x2="210" y2="84" strokeWidth="2.2" />
          <line x1="70" y1="126" x2="210" y2="126" strokeWidth="2.2" />
          {/* Crisper bins */}
          <rect x="74" y="152" width="62" height="36" rx="2" fill="var(--panel)" />
          <rect x="144" y="152" width="62" height="36" rx="2" fill="var(--panel)" />
          {/* Swung-open right door */}
          <path d="M212 34 L256 22 V198 L212 192 Z" fill="var(--plate)" />
          <line x1="220" y1="76" x2="248" y2="70" />
          <line x1="220" y1="126" x2="248" y2="122" />
          {/* Bottom freezer drawer */}
          <rect x="66" y="204" width="148" height="82" rx="3" fill="var(--plate)" />
          <line x1="104" y1="222" x2="176" y2="222" strokeWidth="3" />
          {/* Rating plate on upper-left interior wall */}
          <rect x="71" y="92" width="12" height="22" rx="1" fill="var(--brass-hi)" />
        </g>
      )}

      {appliance.id === 'dishwasher' && (
        <g stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Cabinet frame under counter */}
          <line x1="36" y1="42" x2="244" y2="42" strokeWidth="3" />
          <rect x="56" y="44" width="168" height="250" rx="3" fill="var(--panel)" />
          {/* Tub interior */}
          <rect x="68" y="56" width="144" height="150" rx="2" fill={`url(#ht-${appliance.id})`} />
          <rect x="68" y="56" width="144" height="150" rx="2" />
          {/* Upper & lower dish racks */}
          <line x1="76" y1="104" x2="204" y2="104" />
          <line x1="76" y1="158" x2="204" y2="158" />
          <path d="M96 86v18M116 86v18M136 86v18M156 86v18M176 86v18" strokeWidth="1.3" />
          {/* Tilted-open front door */}
          <path d="M56 206 L34 268 H246 L224 206 Z" fill="var(--plate)" />
          <rect x="108" y="232" width="64" height="16" rx="2" fill="var(--panel)" />
          {/* Rating plate on right inner door/tub rim */}
          <rect x="200" y="104" width="11" height="24" rx="1" fill="var(--brass-hi)" />
        </g>
      )}

      {appliance.id === 'range-oven' && (
        <g stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Backguard control panel */}
          <rect x="54" y="34" width="172" height="36" rx="3" fill="var(--plate)" />
          <rect x="116" y="44" width="48" height="16" rx="2" fill="var(--steel-deep)" />
          <circle cx="76" cy="52" r="6" fill="var(--brass)" />
          <circle cx="96" cy="52" r="6" fill="var(--brass)" />
          <circle cx="184" cy="52" r="6" fill="var(--brass)" />
          <circle cx="204" cy="52" r="6" fill="var(--brass)" />
          {/* Range body */}
          <rect x="54" y="70" width="172" height="224" rx="3" fill="var(--panel)" />
          {/* Oven door with window */}
          <rect x="66" y="84" width="148" height="130" rx="3" fill="var(--plate)" />
          <line x1="88" y1="96" x2="192" y2="96" strokeWidth="3" />
          <rect x="86" y="114" width="108" height="74" rx="3" fill={`url(#ht-${appliance.id})`} />
          <rect x="86" y="114" width="108" height="74" rx="3" />
          {/* Storage drawer pulled open at bottom */}
          <rect x="66" y="224" width="148" height="62" rx="2" fill="var(--steel-deep)" opacity="0.2" />
          <path d="M62 246 H218 L230 288 H50 Z" fill="var(--plate)" />
          <line x1="106" y1="262" x2="174" y2="262" strokeWidth="2.5" />
          {/* Rating plate on left drawer frame */}
          <rect x="70" y="246" width="16" height="16" rx="1" fill="var(--brass-hi)" />
        </g>
      )}

      {appliance.id === 'cooktop' && (
        <g stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Countertop slab */}
          <rect x="26" y="86" width="228" height="16" rx="2" fill="var(--plate)" />
          {/* Cooktop glass + burners */}
          <path d="M48 86 L62 56 H218 L232 86 Z" fill="var(--panel)" />
          <ellipse cx="102" cy="70" rx="22" ry="8" fill="var(--brass)" />
          <ellipse cx="178" cy="70" rx="22" ry="8" fill="var(--brass)" />
          {/* Under-cabinet with doors swung open */}
          <rect x="44" y="102" width="192" height="192" fill="var(--panel)" />
          <rect x="54" y="112" width="172" height="172" fill={`url(#ht-${appliance.id})`} />
          {/* Underside burner box */}
          <rect x="76" y="102" width="128" height="44" rx="2" fill="var(--plate)" />
          {/* Gas/power conduit */}
          <path d="M182 146 V220 H212" strokeDasharray="4 3" />
          {/* Open cabinet doors */}
          <path d="M44 102 L14 114 V282 L44 294 Z" fill="var(--plate)" />
          <path d="M236 102 L266 114 V282 L236 294 Z" fill="var(--plate)" />
          {/* Rating plate on underside of burner box + copy */}
          <rect x="122" y="198" width="36" height="22" rx="2" fill="var(--brass-hi)" />
          <line x1="140" y1="146" x2="140" y2="196" strokeDasharray="3 3" />
        </g>
      )}

      {appliance.id === 'otr-microwave' && (
        <g stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Upper kitchen cabinets */}
          <rect x="34" y="34" width="212" height="62" fill="var(--plate)" />
          <line x1="140" y1="34" x2="140" y2="96" />
          {/* Microwave chassis */}
          <rect x="38" y="96" width="204" height="122" rx="3" fill="var(--panel)" />
          {/* Vent grille along top */}
          <rect x="46" y="102" width="188" height="14" rx="1" fill="var(--plate)" />
          {/* Open cavity */}
          <rect x="52" y="124" width="132" height="84" rx="2" fill={`url(#ht-${appliance.id})`} />
          <rect x="52" y="124" width="132" height="84" rx="2" />
          {/* Turntable */}
          <ellipse cx="118" cy="196" rx="44" ry="7" fill="var(--panel)" />
          {/* Keypad on right */}
          <rect x="192" y="124" width="40" height="84" rx="2" fill="var(--plate)" />
          <rect x="198" y="132" width="28" height="14" rx="1" fill="var(--steel-deep)" />
          {/* Swung-open door to the left */}
          <path d="M52 124 L12 114 V216 L52 208 Z" fill="var(--plate)" />
          {/* Rating plate on left inner frame */}
          <rect x="58" y="146" width="14" height="24" rx="1.5" fill="var(--brass-hi)" />
        </g>
      )}

      {/* Pulsing brass/amber hotspot indicator */}
      <g transform={`translate(${hx}, ${hy})`}>
        <circle r="21" fill="var(--lamp)" opacity="0.22" className="hotspot-pulse" />
        <circle r="13" fill="none" stroke="var(--alert)" strokeWidth="2.2" className="hotspot-pulse" />
        <circle r="5.5" fill="var(--lamp)" stroke="var(--ink)" strokeWidth="1.75" />
      </g>

      {showCalloutLabel && (
        <g>
          <rect x="12" y="266" width="114" height="22" rx="2" fill="var(--panel)" stroke="var(--steel-deep)" strokeWidth="1.4" />
          <text
            x="20"
            y="281"
            fill="var(--ink)"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
            fontWeight="700"
          >
            PLATE LOCATION
          </text>
        </g>
      )}
    </svg>
  );
}
