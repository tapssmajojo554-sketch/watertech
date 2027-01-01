import { useEffect, useState } from "react";
import { Lock, LogOut, MessageCircle, Phone, Trash2, Inbox, Wrench, MapPin, Clock, Eye, Users, MousePointerClick, Send, TrendingUp, Download, Eraser } from "lucide-react";
import { verifyAdmin, isAdminSession, setAdminSession } from "@/lib/adminAuth";
import { getEvents, type WtEvent } from "@/lib/analytics";

type Enquiry = { id: number; date: string; name: string; phone: string; area: string; service: string; message: string; status: string };

const KEY = "wt_enquiries";
const WA = (n: string) => `https://wa.me/263${n.replace(/\s/g, "").replace(/^0/, "")}`;
const pct = (a: number, b: number) => b > 0 ? `${((a / b) * 100).toFixed(1)}%` : "—";

export default function Admin() {
  const [authed, setAuthed] = useState(isAdminSession());
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [items, setItems] = useState<Enquiry[]>([]);
  const [events, setEvents] = useState<WtEvent[]>([]);
  const [filter, setFilter] = useState("All");
  const [tab, setTab] = useState<"enquiries" | "activity">("enquiries");

  const load = () => {
    try { setItems(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { setItems([]); }
    setEvents(getEvents());
  };
  useEffect(() => { if (authed) load(); }, [authed]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setError("");
    const ok = await verifyAdmin(user, pass);
    setBusy(false);
    if (ok) { setAdminSession(true); setAuthed(true); setPass(""); } else setError("Incorrect username or password.");
  };

  const update = (list: Enquiry[]) => { localStorage.setItem(KEY, JSON.stringify(list)); setItems(list); };
  const setStatus = (id: number, status: string) => update(items.map((x) => x.id === id ? { ...x, status } : x));
  const remove = (id: number) => { if (confirm("Delete this enquiry?")) update(items.filter((x) => x.id !== id)); };
  const logout = () => { setAdminSession(false); setAuthed(false); window.location.href = "/"; };

  const exportCSV = () => {
    const rows = [["Date", "Time", "Type", "Label/Button", "Message / Details"], ...events.map((e) => [e.date, e.time, e.type, e.label, e.detail || ""])];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "watertech-dashboard-report.csv"; a.click();
  };
  const clearActivity = () => { if (confirm("Clear ALL activity stats (visits & clicks)? Enquiries stay.")) { localStorage.removeItem("wt_analytics_events"); load(); } };

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#071a3a] flex items-center justify-center px-4 py-10">
        <form onSubmit={login} className="bg-white rounded-3xl shadow-2xl p-7 sm:p-9 w-full max-w-md">
          <img src="/images/logo.png" alt="Water Tech" className="h-16 w-auto mx-auto object-contain" />
          <h1 className="font-display font-extrabold text-2xl text-[#0b2a5b] text-center mt-4 flex items-center justify-center gap-2"><Lock className="w-5 h-5 text-orange-500" /> Admin Login</h1>
          <p className="text-center text-sm text-slate-500 mt-1">WaterTech Dashboard — authorised access only</p>
          <label className="block mt-6 text-sm font-bold text-slate-700">Username</label>
          <input value={user} onChange={(e) => setUser(e.target.value)} autoComplete="username" required className="mt-1.5 w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Enter username" />
          <label className="block mt-4 text-sm font-bold text-slate-700">Password</label>
          <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} autoComplete="current-password" required className="mt-1.5 w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Enter password" />
          {error && <p className="mt-3 bg-red-50 text-red-600 font-semibold text-sm px-4 py-2.5 rounded-xl">{error}</p>}
          <button disabled={busy} className="mt-6 w-full bg-[#0b2a5b] hover:bg-[#123a75] disabled:opacity-60 text-white font-extrabold py-3.5 rounded-full transition">{busy ? "Checking…" : "Enter Dashboard"}</button>
          <a href="/" className="block text-center text-sm font-semibold text-slate-500 hover:text-[#0b2a5b] mt-4">← Back to website</a>
        </form>
      </div>
    );
  }

  const visits = events.filter((e) => e.type === "visit").length;
  const waClicks = events.filter((e) => e.type === "whatsapp_click").length;
  const formSubmits = events.filter((e) => e.type === "form_submit").length;
  const callClicks = events.filter((e) => e.type === "call_click").length;
  const conversions = waClicks + formSubmits + callClicks;
  const filtered = filter === "All" ? items : items.filter((x) => x.status === filter);

  const typeLabel: Record<string, string> = { visit: "Visit", whatsapp_click: "Chat Now / WhatsApp Click", form_submit: "Quote Form Sent", call_click: "Call Click", service_click: "Service Click", area_click: "Area Click" };
  const typeColor: Record<string, string> = { visit: "bg-sky-100 text-sky-700", whatsapp_click: "bg-green-100 text-green-700", form_submit: "bg-orange-100 text-orange-700", call_click: "bg-violet-100 text-violet-700", service_click: "bg-slate-100 text-slate-700", area_click: "bg-teal-100 text-teal-700" };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-[#071a3a] text-white sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="Water Tech" className="h-11 w-auto bg-white rounded-lg p-1 object-contain" />
            <div><p className="font-display font-extrabold leading-none">WaterTech Dashboard</p><p className="text-xs text-slate-300 mt-0.5">Admin only · Visits, Conversions &amp; Enquiries</p></div>
          </div>
          <div className="flex gap-2">
            <a href="/" className="hidden sm:inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 font-bold px-4 py-2 rounded-full text-sm">View Website</a>
            <button onClick={logout} className="inline-flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 font-bold px-4 py-2 rounded-full text-sm"><LogOut className="w-4 h-4" /> Logout</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* CONVERSION STATS */}
        <h2 className="font-display font-extrabold text-xl text-[#0b2a5b] flex items-center gap-2"><TrendingUp className="w-5 h-5 text-orange-500" /> Website Traffic &amp; Conversions</h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mt-4">
          {[
            { icon: Users, label: "Total Visits", value: visits, sub: "page views counted" },
            { icon: MousePointerClick, label: "\"Chat Now\" Clicks", value: waClicks, sub: "WhatsApp button presses" },
            { icon: Send, label: "Quote Forms Sent", value: formSubmits, sub: "messages sent to WhatsApp" },
            { icon: Phone, label: "Call Clicks", value: callClicks, sub: "tap-to-call presses" },
            { icon: TrendingUp, label: "Conversions", value: conversions, sub: "clicks + forms + calls" },
            { icon: Inbox, label: "Conversion Rate", value: pct(conversions, visits), sub: `${pct(waClicks, visits)} clicked WhatsApp` },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl border shadow-sm p-5">
              <s.icon className="w-6 h-6 text-orange-500" />
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-[#0b2a5b] mt-2">{s.value}</p>
              <p className="text-sm font-bold text-slate-700">{s.label}</p>
              <p className="text-xs text-slate-400">{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mt-5">
          <button onClick={() => setTab("enquiries")} className={`px-5 py-2.5 rounded-full font-bold text-sm transition ${tab === "enquiries" ? "bg-[#0b2a5b] text-white" : "bg-white border hover:bg-slate-50"}`}>Enquiries ({items.length})</button>
          <button onClick={() => setTab("activity")} className={`px-5 py-2.5 rounded-full font-bold text-sm transition ${tab === "activity" ? "bg-[#0b2a5b] text-white" : "bg-white border hover:bg-slate-50"}`}>Activity Log — Every Click &amp; Message ({events.length})</button>
          <span className="flex-1" />
          <button onClick={exportCSV} className="inline-flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-full font-bold text-sm"><Download className="w-4 h-4" /> Download Report (CSV)</button>
          <button onClick={clearActivity} className="inline-flex items-center gap-1.5 bg-white border hover:bg-red-50 text-red-600 px-4 py-2.5 rounded-full font-bold text-sm"><Eraser className="w-4 h-4" /> Clear Stats</button>
        </div>

        {tab === "activity" ? (
          <div className="bg-white rounded-3xl border shadow-sm mt-4 overflow-hidden">
            <div className="p-5 border-b"><h3 className="font-display font-extrabold text-lg text-[#0b2a5b]">Every Visit, “Chat Now” Press &amp; WhatsApp Message</h3><p className="text-sm text-slate-500 mt-1">Newest first. The “message” column shows exactly what the customer’s WhatsApp button / form was set to send to your numbers.</p></div>
            {events.length === 0 ? (
              <div className="p-10 text-center text-slate-500"><Users className="w-12 h-12 mx-auto text-slate-300" /><p className="font-bold text-slate-700 mt-3">No activity recorded yet on this device</p><p className="text-sm mt-1 max-w-lg mx-auto">Visit the website, press “Chat Now”, or submit the quote form — it will appear here instantly. Note: stats are saved per browser/device (see note below).</p></div>
            ) : (
              <div className="divide-y max-h-[640px] overflow-y-auto">
                {events.map((e) => (
                  <div key={e.id} className="px-5 py-3.5 flex flex-wrap items-center gap-3 hover:bg-orange-50/50">
                    <span className={`text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-full ${typeColor[e.type] || "bg-slate-100 text-slate-700"}`}>{typeLabel[e.type] || e.type}</span>
                    <div className="flex-1 min-w-[220px]">
                      <p className="font-bold text-sm text-slate-800">{e.label}</p>
                      {e.detail && <p className="text-sm text-slate-500 break-words">“{e.detail}”</p>}
                    </div>
                    <p className="text-xs text-slate-400 font-semibold">{e.date} · {e.time}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
              {[
                { icon: Inbox, label: "Total Enquiries", value: items.length },
                { icon: Clock, label: "New", value: items.filter((x) => x.status === "New").length },
                { icon: Wrench, label: "In Progress", value: items.filter((x) => x.status === "In Progress").length },
                { icon: Eye, label: "Completed", value: items.filter((x) => x.status === "Completed").length },
              ].map((s) => (
                <div key={s.label} className="bg-white rounded-2xl border shadow-sm p-5"><s.icon className="w-6 h-6 text-orange-500" /><p className="font-display font-extrabold text-3xl text-[#0b2a5b] mt-2">{s.value}</p><p className="text-sm font-semibold text-slate-500">{s.label}</p></div>
              ))}
            </div>

            <div className="bg-white rounded-3xl border shadow-sm mt-4 overflow-hidden">
              <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-3 border-b">
                <h2 className="font-display font-extrabold text-xl text-[#0b2a5b]">Quote Form Messages ({filtered.length})</h2>
                <div className="flex gap-2 flex-wrap">
                  {["All", "New", "In Progress", "Completed"].map((f) => (
                    <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-full text-sm font-bold transition ${filter === f ? "bg-[#0b2a5b] text-white" : "bg-slate-100 hover:bg-slate-200 text-slate-700"}`}>{f}</button>
                  ))}
                </div>
              </div>
              {filtered.length === 0 ? (
                <div className="p-10 text-center text-slate-500"><Inbox className="w-12 h-12 mx-auto text-slate-300" /><p className="font-bold text-slate-700 mt-3">No enquiries here yet</p><p className="text-sm mt-1 max-w-md mx-auto">When a customer submits the quote form, the full message is saved here AND sent to your WhatsApp 078 220 5887.</p></div>
              ) : (
                <div className="divide-y">
                  {filtered.map((x) => (
                    <article key={x.id} className="p-5 sm:p-6 hover:bg-orange-50/50 transition">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div><h3 className="font-display font-bold text-[#0b2a5b] text-lg">{x.name || "Customer"} <span className={`ml-2 align-middle text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-full ${x.status === "New" ? "bg-red-100 text-red-700" : x.status === "Completed" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>{x.status}</span></h3><p className="text-xs text-slate-400 mt-0.5">{x.date}</p></div>
                        <div className="flex gap-2 flex-wrap">
                          {x.phone && <a href={WA(x.phone)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 bg-[#22c55e] text-white text-sm font-bold px-3.5 py-2 rounded-full"><MessageCircle className="w-4 h-4" /> WhatsApp</a>}
                          {x.phone && <a href={`tel:+263${x.phone.replace(/\s/g, "").replace(/^0/, "")}`} className="inline-flex items-center gap-1.5 bg-[#0b2a5b] text-white text-sm font-bold px-3.5 py-2 rounded-full"><Phone className="w-4 h-4" /> Call</a>}
                          <button onClick={() => remove(x.id)} className="inline-flex items-center gap-1.5 bg-red-50 text-red-600 hover:bg-red-100 text-sm font-bold px-3.5 py-2 rounded-full"><Trash2 className="w-4 h-4" /> Delete</button>
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-3 gap-2 mt-3 text-sm">
                        <p className="flex items-center gap-1.5"><Wrench className="w-4 h-4 text-orange-500 shrink-0" /><b>Service:</b> {x.service}</p>
                        <p className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-orange-500 shrink-0" /><b>Area:</b> {x.area || "—"}</p>
                        <p><b>Phone:</b> {x.phone || "—"}</p>
                      </div>
                      {x.message && <p className="text-sm text-slate-600 mt-2 bg-slate-50 border rounded-xl px-4 py-3">“{x.message}”</p>}
                      <div className="flex gap-2 mt-3">{["New", "In Progress", "Completed"].map((s) => (<button key={s} onClick={() => setStatus(x.id, s)} className={`text-xs font-extrabold px-3 py-1.5 rounded-full border transition ${x.status === s ? "bg-[#0b2a5b] text-white border-[#0b2a5b]" : "hover:bg-slate-100 text-slate-600"}`}>{s}</button>))}</div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {[
            ["Important: how tracking works", "Visits, Chat Now presses and form messages are counted in the visitor's browser on their device, and stored here when YOU open the dashboard on the same browser/device. Every WhatsApp/form action ALSO goes straight to your WhatsApp numbers, so you always get the lead."],
            ["For company-wide stats (all visitors)", "To count EVERY visitor across all phones (not just this device), connect a free Google Analytics / Meta Pixel later — ask me and I will add it. The CSV download above gives you a report of everything recorded here."],
            ["How to open this dashboard", "On the website, tap/click the WaterTech logo 7 times quickly, then log in. Nobody else knows this trick or your password."],
          ].map(([t, d]) => (
            <div key={t} className="bg-white border rounded-2xl p-5 shadow-sm"><h3 className="font-display font-bold text-[#0b2a5b]">{t}</h3><p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{d}</p></div>
          ))}
        </div>
      </main>
    </div>
  );
}
