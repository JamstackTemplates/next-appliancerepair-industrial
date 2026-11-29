import type { ReactNode } from 'react';
import { openingHours, publicPhone } from '../content/business';
import { formatClock12 } from '../lib/hours';
import { OpenBadge } from './open-badge';
import { TimeZoneNote } from './time-zone-note';

function AddressLine({ children }: { children: ReactNode }) {
  return <span className="block">{children}</span>;
}

export const workshopAddress: ReactNode = (
  <>
    <AddressLine>Two blocks from the Stone Arch Bridge</AddressLine>
    <AddressLine>Minneapolis, MN</AddressLine>
  </>
);

export function WorkshopHours({ compact = false }: { compact?: boolean }) {
  if (!openingHours.length) return null;

  return (
    <>
      {publicPhone && (
        <div className="mt-3 rounded-ui border border-plate-line bg-paper px-3 py-2">
          <OpenBadge hours={openingHours} className="text-ink" />
        </div>
      )}
      <dl className={compact
        ? 'mt-4 divide-y divide-plate-line font-mono text-xs'
        : 'mt-5 divide-y divide-plate-line font-mono text-sm'}>
        {openingHours.map(({ day, opens, closes }) => (
          <div key={day} className={compact ? 'flex justify-between py-1.5' : 'flex justify-between py-2'}>
            <dt className="font-bold text-ink">{day}</dt>
            <dd className={opens ? 'text-ink' : 'text-muted'}>
              {opens && closes ? formatClock12(opens) + ' – ' + formatClock12(closes) : 'Closed'}
            </dd>
          </div>
        ))}
      </dl>
      <TimeZoneNote />
    </>
  );
}
