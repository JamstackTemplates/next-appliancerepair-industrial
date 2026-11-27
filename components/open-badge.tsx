'use client';

import { useEffect, useState } from 'react';
import { phoneLineStatus, type OpeningHours, type PhoneLineStatus } from '../lib/hours';
import { site } from '../lib/site';

const NEUTRAL: PhoneLineStatus = {
  state: 'unknown',
  label: 'Mon–Fri 7:30–5:30 · Sat 8:00–12:00',
};

/**
 * Live phone-line status badge.
 * Neutral static/no-JS output; browser computes in America/Chicago and refreshes every minute.
 */
export function OpenBadge({
  hours,
  className = '',
}: {
  hours: readonly OpeningHours[];
  className?: string;
}) {
  const [status, setStatus] = useState<PhoneLineStatus>(NEUTRAL);

  useEffect(() => {
    const update = () => setStatus(phoneLineStatus(hours, site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-xs font-bold tracking-wide ${className}`}
      data-status={status.state}
    >
      <span className="lamp-dot shrink-0" data-lit={status.state === 'open' ? 'true' : 'false'} aria-hidden="true" />
      <span>{status.label}</span>
    </span>
  );
}

/** Compact indicator lamp for the header phone readout; lights up when phone line is open. */
export function HeaderPhoneLamp({ hours }: { hours: readonly OpeningHours[] }) {
  const [status, setStatus] = useState<PhoneLineStatus>({ state: 'unknown', label: 'Phone line hours' });

  useEffect(() => {
    const update = () => setStatus(phoneLineStatus(hours, site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  return (
    <span
      className="lamp-dot shrink-0"
      data-lit={status.state === 'open' ? 'true' : 'false'}
      title={status.label}
      aria-label={status.label}
    />
  );
}
