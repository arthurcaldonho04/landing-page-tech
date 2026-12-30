const paths = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  moon: <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  left: <path d="m15 5-7 7 7 7" />,
  right: <path d="m9 5 7 7-7 7" />,
  up: <path d="M12 19V5M5 12l7-7 7 7" />,
  copy: <><rect x="9" y="9" width="11" height="11" rx="2.500" /><path d="M5 15H4.500A1.500 1.500 0 0 1 3 13.500v-9A1.500 1.500 0 0 1 4.500 3h9A1.500 1.500 0 0 1 15 4.500V5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2.500" /><path d="m3.500 7 8.500 6 8.500-6" /></>,
  pin: <><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.500" /></>,
  check: <path className="draw-check" d="m5 12.500 4.500 4.500L19 7.500" />,
  cap: <><path d="M12 5 1.500 10 12 15l10.500-5Z" /><path d="M6 12.500V17c1.700 1.400 3.700 2 6 2s4.300-.6 6-2v-4.500" /></>,
  download: <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />,
  zoomIn: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4M11 8v6M8 11h6" /></>,
  zoomOut: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4M8 11h6" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5.500 5 12.500 0 18-5-5.500-5-12.500 0-18Z" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  linkedin: <path d="M7 10v7M7 7v.01M11 17v-7M11 13c0-3.500 6-4.200 6 0v4" />,
  github: <path d="M9 19c-4 1.300-4-2-6-2.500M15 21v-3.400c0-1 .1-1.400-.5-2 2.800-.3 5.500-1.400 5.500-6a4.700 4.700 0 0 0-1.300-3.200 4.300 4.300 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.900 5.400 3.200 5.400 3.200a4.300 4.300 0 0 0-.1 3.200A4.700 4.700 0 0 0 4 9.600c0 4.600 2.700 5.700 5.500 6-.6.6-.6 1.200-.5 2V21" />,
  instagram: <><rect x="4" y="4" width="16" height="16" rx="4.500" /><circle cx="12" cy="12" r="3.700" /><path d="M16.500 7.500v.01" /></>,
}

export type IconName = keyof typeof paths

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      {paths[name]}
    </svg>
  )
}
