export type WtEvent = {
  id: number;
  date: string;
  time: string;
  type: "visit" | "whatsapp_click" | "form_submit" | "call_click" | "service_click" | "area_click";
  label: string;
  detail?: string;
};

const KEY = "wt_analytics_events";
const VISIT_KEY = "wt_visit_counted_session";

export function getEvents(): WtEvent[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}

export function trackEvent(type: WtEvent["type"], label: string, detail?: string) {
  try {
    const now = new Date();
    const ev: WtEvent = {
      id: now.getTime() + Math.random(),
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      type, label, detail,
    };
    const list = getEvents();
    list.unshift(ev);
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, 2000)));
  } catch {}
}

export function trackVisitOnce() {
  try {
    if (sessionStorage.getItem(VISIT_KEY)) return;
    sessionStorage.setItem(VISIT_KEY, "1");
    const ref = document.referrer ? `Referrer: ${document.referrer}` : "Direct / WhatsApp / Social visit";
    trackEvent("visit", "Website Visit", `${window.innerWidth < 640 ? "Mobile" : "Desktop"} · ${ref}`);
  } catch {}
}
