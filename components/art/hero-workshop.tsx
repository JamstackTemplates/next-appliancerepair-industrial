import type { CSSProperties } from 'react';
import { asset } from '../../lib/paths';

const HERO_ALT =
  'Illustrated exploded view of a front-load washer under repair on a steel workbench: drum bearing, door gasket, drain pump, drive belt and control board with numbered callouts, a polished brass program dial, an analogue multimeter and a roll of brass-handled screwdrivers';

/**
 * Home hero artwork: the front-load bench teardown as a rendered illustration.
 * Daylight workshop (public/hero-light.webp) in light mode and the same scene under an
 * amber after-hours lamp (public/hero-dark.webp) in dark mode. The `.hero-art` rules in
 * app/tailwind.input.css swap the pair for both the system preference and the manual toggle,
 * so only the active theme's image is downloaded. The page text carries all information.
 */
export function HeroWorkshop({ className = '' }: { className?: string }) {
  const style = {
    '--hero-light': `url("${asset('/hero-light.webp')}")`,
    '--hero-dark': `url("${asset('/hero-dark.webp')}")`,
  } as CSSProperties;
  return <div role="img" aria-label={HERO_ALT} className={`hero-art ${className}`} style={style} />;
}
