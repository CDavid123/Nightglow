// Icons Astryx does not ship. Each is a plain SVG component, the form
// Astryx's Icon accepts for anything outside its own list.

import type {SVGProps} from 'react';

/** Three bars of different heights: the stats button. */
export function StatsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" {...props}>
      <path d="M6 20v-6M12 20V4M18 20v-10" />
    </svg>
  );
}
