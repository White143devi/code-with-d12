export const SERVICE_SELECTED = "cwd:select-service";

export function selectService(title: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(SERVICE_SELECTED, { detail: title }));
  const target = document.getElementById("contact");
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
}
