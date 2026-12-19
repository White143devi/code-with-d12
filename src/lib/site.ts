export const BRAND = {
  name: "CODE | WITH - D",
  short: "CW//D",
  tagline: "BUILDING WHAT'S NEXT.",
  supporting: "Where intelligent technology meets extraordinary digital experiences.",
  philosophy:
    "We transform ambitious ideas into intelligent digital products, automated business systems and scalable digital experiences.",
  whatsappNumber: "+91 9311470789",
  whatsappRaw: "919311470789",
  email: "hello@codewithd.studio",
  model: "Remote-first · Worldwide clientele · Digital delivery",
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${BRAND.whatsappRaw}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const BUDGETS = [
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $7,500",
  "$7,500 – $15,000",
  "$15,000 – $40,000",
  "$40,000+",
  "Not sure yet",
] as const;

export const TIMELINES = ["ASAP", "2 – 4 weeks", "1 – 2 months", "3 months+", "Exploring ideas"] as const;

export const NAV_LINKS = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "services", label: "Services", href: "/#services" },
  { id: "portfolio", label: "Portfolio", href: "/#portfolio" },
  { id: "process", label: "Process", href: "/#process" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;
