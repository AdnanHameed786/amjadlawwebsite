import type { CategoryId } from "./site";

export type AssistantMode = "menu" | "chat" | "voice";

export function openAssistant(mode: AssistantMode = "menu") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("alj:assistant", { detail: { mode } }));
}

export function searchServices(query: string, category: CategoryId | "all" = "all") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("alj:search", { detail: { query, category } }));
  document.getElementById("services")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function prefillCallback(service: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("alj:callback", { detail: { service } }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
