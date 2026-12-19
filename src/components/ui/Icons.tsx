import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const IconNeural = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="2.4" />
    <circle cx="4.6" cy="6.4" r="1.6" />
    <circle cx="19.4" cy="6.4" r="1.6" />
    <circle cx="4.6" cy="17.6" r="1.6" />
    <circle cx="19.4" cy="17.6" r="1.6" />
    <path d="M6 7.4 10 10.6M18 7.4 14 10.6M6 16.6 10 13.4M18 16.6 14 13.4" />
  </svg>
);

export const IconCode = (p: P) => (
  <svg {...base} {...p}>
    <path d="M8.4 7.6 3.8 12l4.6 4.4M15.6 7.6 20.2 12l-4.6 4.4" />
    <path d="M13.4 4.8 10.6 19.2" />
  </svg>
);

export const IconTerminal = (p: P) => (
  <svg {...base} {...p}>
    <rect x="2.8" y="4.4" width="18.4" height="15.2" rx="2.2" />
    <path d="M6.4 9.6 9 12l-2.6 2.4M11.6 14.8h5.4" />
  </svg>
);

export const IconFlow = (p: P) => (
  <svg {...base} {...p}>
    <rect x="2.6" y="3.4" width="6.2" height="5" rx="1.4" />
    <rect x="15.2" y="3.4" width="6.2" height="5" rx="1.4" />
    <rect x="8.9" y="15.6" width="6.2" height="5" rx="1.4" />
    <path d="M5.7 8.4v3.2a2 2 0 0 0 2 2h8.6a2 2 0 0 0 2-2V8.4M12 13.6v2" />
  </svg>
);

export const IconMegaphone = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 10.4v3.2a1.6 1.6 0 0 0 1.6 1.6h1.8L18 20V4L7.4 8.8H5.6A1.6 1.6 0 0 0 4 10.4Z" />
    <path d="M7.6 15.2 9 20.4M20.4 9.2a3.6 3.6 0 0 1 0 5.6" />
  </svg>
);

export const IconTarget = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.4" />
    <circle cx="12" cy="12" r="4.6" />
    <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
    <path d="M12 1.8v2.4M12 19.8v2.4M1.8 12h2.4M19.8 12h2.4" />
  </svg>
);

export const IconLayers = (p: P) => (
  <svg {...base} {...p}>
    <path d="m12 3.4 8.6 4.4L12 12.2 3.4 7.8Z" />
    <path d="m3.4 12.2 8.6 4.4 8.6-4.4M3.4 16.4 12 20.8l8.6-4.4" />
  </svg>
);

export const IconCart = (p: P) => (
  <svg {...base} {...p}>
    <path d="M2.8 4.2h2.6l2.2 10.2h9.6l2-7.2H6.4" />
    <circle cx="9" cy="19" r="1.5" />
    <circle cx="17" cy="19" r="1.5" />
  </svg>
);

export const IconWallet = (p: P) => (
  <svg {...base} {...p}>
    <rect x="2.8" y="5.6" width="18.4" height="13" rx="2.4" />
    <path d="M2.8 10h18.4M16.4 14.4h1.8" />
  </svg>
);

export const IconBuilding = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 20.4V6.2l7-2.8v17M11 20.4h9V10l-9-2.6" />
    <path d="M6.8 9.4h1.4M6.8 13h1.4M6.8 16.6h1.4M14.4 13.2h2.6M14.4 16.8h2.6" />
  </svg>
);

export const IconPulse = (p: P) => (
  <svg {...base} {...p}>
    <path d="M2.8 12.4h4l2-5.2 3 10.4 2.4-6.2 1.6 3h5" />
  </svg>
);

export const IconKanban = (p: P) => (
  <svg {...base} {...p}>
    <rect x="2.8" y="3.6" width="5.2" height="16.8" rx="1.4" />
    <rect x="9.4" y="3.6" width="5.2" height="11.4" rx="1.4" />
    <rect x="16" y="3.6" width="5.2" height="14.4" rx="1.4" />
  </svg>
);

export const IconArrow = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4.6 12h14.2M13.4 6.4 19 12l-5.6 5.6" />
  </svg>
);

export const IconArrowUpRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M7 17 17 7M8.6 7H17v8.4" />
  </svg>
);

export const IconChevron = (p: P) => (
  <svg {...base} {...p}>
    <path d="m8.4 5.6 6.4 6.4-6.4 6.4" />
  </svg>
);

export const IconPlus = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconClose = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 6 18 18M18 6 6 18" />
  </svg>
);

export const IconCheck = (p: P) => (
  <svg {...base} {...p}>
    <path d="m4.8 12.6 4.6 4.4L19.2 7" />
  </svg>
);

export const IconWhatsapp = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.54 3.76 1.48 5.32L2 22.4l5.36-1.64a9.86 9.86 0 0 0 4.68 1.2h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.47 2 12.04 2Zm5.75 14.06c-.24.68-1.4 1.32-1.94 1.36-.53.05-1.03.24-3.46-.72-2.94-1.16-4.8-4.2-4.95-4.4-.14-.2-1.18-1.57-1.18-3s.75-2.12 1.02-2.41c.26-.29.57-.36.76-.36l.55.01c.17 0 .41-.07.64.49.24.57.8 1.97.87 2.11.07.15.12.32.02.51-.1.2-.53.86-.77 1.13-.14.16-.29.33-.12.62.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.45.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.2-.29.39-.24.65-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
  </svg>
);

export const IconMail = (p: P) => (
  <svg {...base} {...p}>
    <rect x="2.8" y="5" width="18.4" height="14" rx="2.2" />
    <path d="m3.6 7 8.4 6 8.4-6" />
  </svg>
);

export const IconPhone = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6.2 3.4h3l1.5 3.8-2 1.4a11.4 11.4 0 0 0 5.7 5.7l1.4-2 3.8 1.5v3a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.2 5.6a2 2 0 0 1 2-2.2Z" />
  </svg>
);

export const IconGlobe = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="M3.6 12h16.8M12 3.4c2.2 2.4 3.4 5.4 3.4 8.6s-1.2 6.2-3.4 8.6c-2.2-2.4-3.4-5.4-3.4-8.6S9.8 5.8 12 3.4Z" />
  </svg>
);

export const IconBolt = (p: P) => (
  <svg {...base} {...p}>
    <path d="M13.4 2.8 5 13.6h5.6L10 21.2l8.6-11h-5.8Z" />
  </svg>
);

export const IconShield = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 2.8 4.6 5.8v5.6c0 4.4 3 8.3 7.4 9.8 4.4-1.5 7.4-5.4 7.4-9.8V5.8Z" />
    <path d="m9 12 2.2 2.2L15.4 10" />
  </svg>
);

export const IconSparkle = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3.2 13.8 9 19.6 10.8 13.8 12.6 12 18.4 10.2 12.6 4.4 10.8 10.2 9Z" />
    <path d="M18.4 16.2 19.2 18.6 21.6 19.4 19.2 20.2 18.4 22.6 17.6 20.2 15.2 19.4 17.6 18.6Z" />
  </svg>
);

export const IconCompass = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="m14.8 9.2-1.6 4.6-4.6 1.6 1.6-4.6Z" />
  </svg>
);

export const IconCube = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 2.8 20.4 7v10L12 21.2 3.6 17V7Z" />
    <path d="M3.6 7 12 11.4 20.4 7M12 11.4v9.8" />
  </svg>
);

export const IconMenu = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3.6 8h16.8M3.6 16h11" />
  </svg>
);

export const IconSearch = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="10.8" cy="10.8" r="6.4" />
    <path d="m15.6 15.6 4 4" />
  </svg>
);

export const IconClock = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="M12 7v5.2l3.4 2" />
  </svg>
);

export const IconUsers = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="9.4" cy="8.4" r="3.4" />
    <path d="M3.4 19.4c.6-3.2 3-5 6-5s5.4 1.8 6 5" />
    <path d="M16.2 5.6a3.2 3.2 0 0 1 0 6.2M18 14.8c2 .7 3.2 2.3 3.6 4.6" />
  </svg>
);
