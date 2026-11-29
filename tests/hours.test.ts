import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAYS, openingLabel, parseOpeningHours, phoneLineStatus, validateHours, type OpeningHours } from '../lib/hours.ts';

const hours: OpeningHours[] = DAYS.map(day => day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' });
const at = (date: string, zone = 'America/New_York') => openingLabel(hours, zone, new Date(date));

test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(at('2026-11-17T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-17T22:00:00Z'), 'Closed · opens Wednesday at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed · opens Wednesday at 09:00');
});

test('closed weekdays and week wrap find the next service', () => {
  assert.equal(at('2026-11-16T18:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(at('2026-11-15T23:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed · see opening hours');
});

test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(at('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(at('2026-03-08T12:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-03-08T13:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-01T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-01T14:00:00Z'), 'Open now · until 17:00');
});

test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00']) {
    assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, opens } : x)), /Tuesday/);
  }
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, closes: undefined } : x)), /Tuesday/);
});

const repairHours = parseOpeningHours('Mo-Fr 07:30–17:30; Sa 08:00–12:00');
const chicago = (iso: string) => phoneLineStatus(repairHours, 'America/Chicago', new Date(iso));

test('opening schedules accept projected day-by-day hours and an empty schedule', () => {
  assert.deepEqual(parseOpeningHours(''), []);
  const projected = parseOpeningHours('Mo 08:30–17:00; We 10:00–18:30');
  assert.deepEqual(projected[0], { day: 'Monday', opens: '08:30', closes: '17:00' });
  assert.deepEqual(projected[1], { day: 'Tuesday' });
  assert.deepEqual(projected[2], { day: 'Wednesday', opens: '10:00', closes: '18:30' });
  assert.throws(() => parseOpeningHours('Mo-Tu 08:30–17:00; Tu 10:00–18:30'), /Tuesday/);
});

test('Phone-line boundaries in America/Chicago', () => {
  // Friday Nov 20, 2026 (CST, UTC-6): 17:29 open, 17:30 closed -> opens Saturday 8:00 am
  assert.deepEqual(chicago('2026-11-20T23:29:00Z'), {
    state: 'open',
    label: 'Phone line open, closes 5:30 pm',
  });
  assert.deepEqual(chicago('2026-11-20T23:30:00Z'), {
    state: 'closed',
    label: 'Closed, opens Saturday 8:00 am',
  });

  // Saturday Nov 21, 2026 (CST, UTC-6): 11:59 open, 12:00 closed -> opens Monday 7:30 am
  assert.deepEqual(chicago('2026-11-21T17:59:00Z'), {
    state: 'open',
    label: 'Phone line open, closes 12:00 pm',
  });
  assert.deepEqual(chicago('2026-11-21T18:00:00Z'), {
    state: 'closed',
    label: 'Closed, opens Monday 7:30 am',
  });

  // Sunday Nov 22, 2026: closed all day -> opens Monday 7:30 am
  assert.deepEqual(chicago('2026-11-22T15:00:00Z'), {
    state: 'closed',
    label: 'Closed, opens Monday 7:30 am',
  });

  // Monday Nov 23, 2026 (CST, UTC-6): 07:29 closed today, 07:30 open
  assert.deepEqual(chicago('2026-11-23T13:29:00Z'), {
    state: 'closed',
    label: 'Closed, opens today 7:30 am',
  });
  assert.deepEqual(chicago('2026-11-23T13:30:00Z'), {
    state: 'open',
    label: 'Phone line open, closes 5:30 pm',
  });
});

test('Phone-line hours across March and November America/Chicago DST transitions', () => {
  // Spring forward: Sunday March 8, 2026 (CST -> CDT, UTC-5).
  // Saturday March 7 (CST, UTC-6): 08:00 local = 14:00Z, 12:00 local = 18:00Z
  assert.equal(chicago('2026-03-07T14:00:00Z').state, 'open');
  assert.equal(chicago('2026-03-07T18:00:00Z').state, 'closed');
  // Monday March 9 (CDT, UTC-5): 07:29 local = 12:29Z, 07:30 local = 12:30Z
  assert.equal(chicago('2026-03-09T12:29:00Z').state, 'closed');
  assert.deepEqual(chicago('2026-03-09T12:30:00Z'), {
    state: 'open',
    label: 'Phone line open, closes 5:30 pm',
  });

  // Fall back: Sunday November 1, 2026 (CDT -> CST, UTC-6).
  // Saturday October 31 (CDT, UTC-5): 08:00 local = 13:00Z, 12:00 local = 17:00Z
  assert.equal(chicago('2026-10-31T13:00:00Z').state, 'open');
  assert.equal(chicago('2026-10-31T17:00:00Z').state, 'closed');
  // Monday November 2 (CST, UTC-6): 07:29 local = 13:29Z, 07:30 local = 13:30Z
  assert.equal(chicago('2026-11-02T13:29:00Z').state, 'closed');
  assert.deepEqual(chicago('2026-11-02T13:30:00Z'), {
    state: 'open',
    label: 'Phone line open, closes 5:30 pm',
  });
});
