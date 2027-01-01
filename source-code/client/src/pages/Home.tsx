import { useEffect, useState } from "react";
import { trackEvent, trackVisitOnce } from "@/lib/analytics";
import { motion } from "framer-motion";
import {
  Phone, MessageCircle, Clock, ShieldCheck, Wrench, Droplets, Home as HomeIcon,
  Bath, Flame, Waves, Container, CloudRain, Hammer, Layers, Drill, MapPin,
  CheckCircle2, Star, Menu, X, ArrowRight, BadgePercent, Sun,
  Building2, Sparkles, Database, Gauge
} from "lucide-react";

const WA = (msg: string) => `https://wa.me/263782205887?text=${encodeURIComponent(msg)}`;
const WA_MAIN = WA("Hello WaterTech Plumbing, I need help with plumbing / waterproofing / borehole. Please assist.");

const IMAGES = {
  hero: "/images/flyer-plumbing.jpg",
  roof: "/images/flyer-roof.jpg",
  borehole: "/images/flyer-roof.jpg",
  plumber: "/images/flyer-plumbing.jpg",
  geyser: "/images/flyer-plumbing.jpg",
};

const services = [
  { icon: Wrench, title: "Plumbing Repairs & Maintenance", desc: "Burst pipes, leaks, blocked drains, taps, toilets & full maintenance for homes, flats, offices and industries.", tag: "24HRS Emergency" },
  { icon: Bath, title: "Bathroom & Kitchen Renovations", desc: "Modern bathroom and kitchen renovations — tiling, fittings, showers, basins and complete makeovers.", tag: "Modern Bathrooms" },
  { icon: Flame, title: "Geyser Installation & Repair", desc: "Electric & solar geysers, installation, repairs, valves and pressure solutions — hot water done right.", tag: "Hot Water" },
  { icon: Waves, title: "Drainage Solutions", desc: "Blocked drains, sewer lines, stormwater and drainage systems cleared and installed properly.", tag: "No More Blockages" },
  { icon: CloudRain, title: "Roof Leaks Repair & Maintenance", desc: "Rain-season roof leak repairs, roof maintenance and sealing. Be prepared before the rain — delay is very expensive.", tag: "Rain Season Ready" },
  { icon: Layers, title: "Waterproofing & Flashing", desc: "Roof waterproofing, torch-on & liquid waterproofing, flashing installation and damp-proofing that lasts.", tag: "10% Off Special" },
  { icon: Hammer, title: "Gutter Installation & Repair", desc: "New gutters supplied and fitted, gutter repairs, downpipes and fascia — protect your walls and foundations.", tag: "Gutters Done Right" },
  { icon: Container, title: "Water Tank Installation", desc: "JoJo tanks and water storage tanks supplied, installed and connected to your home or borehole system.", tag: "Store More Water" },
  { icon: Drill, title: "Borehole & Water Solutions", desc: "Borehole drilling support, pump installation, solar pumps, tanks, reticulation and reliable water supply for homes, farms & businesses.", tag: "Water Independence" },
];

const areas = [
  { name: "Harare CBD & Northern Suburbs", detail: "Borrowdale · Avondale · Mount Pleasant · Belgravia · Chisipite · Milton Park" },
  { name: "Eastern Suburbs", detail: "Eastlea · Highlands · Greendale · Glen Lorne · Ashdown Park · Damofalls" },
  { name: "Southern Harare", detail: "Southerton · Waterfalls · Glen View · Budiriro · Mbare · Highfield" },
  { name: "Western Harare", detail: "Kuwadzana · Dzivarasekwa · Warren Park · Westgate · Bluff Hill · Mabelreign" },
  { name: "Chitungwiza & St Mary’s", detail: "All sections — full 24hrs coverage, ~25km from Harare CBD" },
  { name: "Ruwa & Goromonzi", detail: "Ruwa town, Damofalls, Goromonzi & surrounding farms — ~30km east" },
  { name: "Epworth & Domboshava", detail: "Epworth, Domboshava, Chinamhora & Shamva Road areas — ~25–35km NE" },
  { name: "Norton & Lake Chivero", detail: "Norton, Kadoma Road corridor & surrounding communities — ~40km west" },
  { name: "Mazowe & Glendale Road", detail: "Mazowe, Glendale, Mvurwi direction & farms — ~35–40km north" },
  { name: "Harare Rural & Farms", detail: "Norton · Ruwa · Domboshava · Mazowe farms, lodges, schools & churches" },
];

const allAreaNames = ["Harare","Borrowdale","Avondale","Mount Pleasant","Eastlea","Highlands","Greendale","Waterfalls","Southerton","Glen View","Budiriro","Highfield","Kuwadzana","Dzivarasekwa","Warren Park","Mabelreign","Chitungwiza","St Mary's","Ruwa","Goromonzi","Epworth","Domboshava","Norton","Mazowe","Glendale","Mvurwi","Damofalls","Chinamhora","Lake Chivero","Kadoma Road","Shamva Road","Ardbennie","Mbare","Belgravia","Chisipite","Milton Park","Glen Lorne","Ashdown Park","Bluff Hill","Westgate"];

const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } };

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { trackVisitOnce(); }, []);
  const [form, setForm] = useState({ name: "", phone: "", area: "", service: "Plumbing Repair / Maintenance", message: "" });

  const submitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    saveEnquiry();
    const text = `Hello WaterTech Plumbing,%0A%0AName: ${form.name || "—"}%0APhone: ${form.phone || "—"}%0AArea: ${form.area || "—"}%0AService needed: ${form.service}%0ADetails: ${form.message || "Please contact me."}%0A%0ASent from the WaterTech website.`;
    window.open(`https://wa.me/263782205887?text=${text}`, "_blank");
  };

  const [tapCount, setTapCount] = useState(0);
  const handleLogoTap = (e: React.MouseEvent) => {
    const next = tapCount + 1;
    setTapCount(next);
    window.setTimeout(() => setTapCount(0), 2500);
    if (next >= 7) { e.preventDefault(); setTapCount(0); window.location.href = "/wt-admin"; }
  };
  useEffect(() => {
    const h = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const text = (a.textContent || "").trim().slice(0, 60);
      if (href.includes("wa.me")) trackEvent("whatsapp_click", text || "WhatsApp Click", decodeURIComponent(href.split("text=")[1] || "").slice(0, 180) || "Chat Now / WhatsApp button");
      else if (href.startsWith("tel:")) trackEvent("call_click", text || "Call Click", href.replace("tel:+263", "0"));
    };
    document.addEventListener("click", h);
    return () => document.removeEventListener("click", h);
  }, []);
  const saveEnquiry = () => {
    try {
      const key = "wt_enquiries";
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      list.unshift({ id: Date.now(), date: new Date().toLocaleString(), ...form, status: "New" });
      trackEvent("form_submit", form.service, `${form.name} (${form.phone}) · ${form.area} · "${form.message || "No message"} → sent to WhatsApp 0782205887"`);
      localStorage.setItem(key, JSON.stringify(list));
    } catch {}
  };
  const nav = [["Services", "#services"], ["Roof & Waterproofing", "#roofing"], ["Boreholes", "#borehole"], ["Areas We Cover", "#areas"], ["Get a Quote", "#contact"]];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      {/* TOP BAR */}
      <div className="bg-[#071a3a] text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-center sm:justify-between gap-2">
          <p className="flex items-center gap-2"><Clock className="w-4 h-4 text-orange-400" /> <span><b>Open 24HRS</b> · Harare &amp; Surrounds (30–40km)</span></p>
          <p className="hidden md:flex items-center gap-2"><BadgePercent className="w-4 h-4 text-lime-400" /> Roof leaks special: <b className="text-lime-300">10% Discount</b> for all clients</p>
          <a href={WA_MAIN} target="_blank" rel="noreferrer" className="font-bold text-orange-300 hover:text-orange-200">WhatsApp 078 220 5887</a>
        </div>
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <a href="#top" onClick={handleLogoTap} className="flex items-center gap-3 shrink-0" title="WaterTech">
            <img src="/images/logo.png" alt="Water Tech — Professional Plumbing Solution 24HRS" className="h-12 sm:h-14 w-auto object-contain" />
          </a>
          <nav className="hidden lg:flex items-center gap-7 font-semibold text-[15px] text-slate-700">
            {nav.map(([label, href]) => <a key={href} href={href} className="hover:text-orange-600 transition">{label}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href="tel:+263782205887" className="hidden md:inline-flex items-center gap-2 font-bold text-[#0b2a5b] hover:text-orange-600"><Phone className="w-5 h-5" /> 078 220 5887</a>
            <a href={WA_MAIN} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#22c55e] hover:bg-green-600 text-white font-bold px-4 sm:px-5 py-2.5 rounded-full shadow-lg shadow-green-600/25 transition">
              <MessageCircle className="w-5 h-5" /> <span className="hidden sm:inline">WhatsApp Us</span><span className="sm:hidden">WhatsApp</span>
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100" aria-label="Menu">{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menuOpen && (
          <nav className="lg:hidden border-t bg-white px-4 py-3 flex flex-col gap-1 font-semibold">
            {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="py-2.5 px-2 rounded-lg hover:bg-orange-50 hover:text-orange-700">{label}</a>)}
            <a href="tel:+263782205887" className="py-2.5 px-2 text-[#0b2a5b]">Call 078 220 5887</a>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="relative bg-[#071a3a] text-white overflow-hidden">
        <img src={IMAGES.hero} alt="Modern bathroom by WaterTech" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071a3a] via-[#071a3a]/85 to-[#0b2a5b]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071a3a] via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 pt-14 pb-16 sm:pt-20 sm:pb-24 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div initial="hidden" animate="show" variants={fadeUp} transition={{ duration: 0.6 }} className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 bg-orange-500 text-white font-bold text-xs sm:text-sm px-4 py-1.5 rounded-full uppercase tracking-wide"><Sparkles className="w-4 h-4" /> Professional Plumbing Solution · 24HRS</span>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl leading-[1.05] mt-5">
              Harare’s Trusted<br />
              <span className="text-orange-400">Plumbing,</span><br />
              Roofing &amp; <span className="text-sky-300">Water</span> Experts
            </h1>
            <p className="mt-5 text-base sm:text-xl text-slate-200 max-w-2xl leading-relaxed">
              Burst pipe at midnight? Roof leaking in the rain? No water at home? <b className="text-white">WaterTech responds fast</b> — plumbing, roof leaks, waterproofing, geysers, tanks &amp; borehole solutions across Harare and 30–40km around it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WA_MAIN} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#22c55e] hover:bg-green-500 text-white font-extrabold text-base sm:text-lg px-6 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-xl shadow-green-900/40 transition hover:-translate-y-0.5">
                <MessageCircle className="w-6 h-6" /> Chat on WhatsApp Now
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 bg-white text-[#0b2a5b] hover:bg-orange-50 font-extrabold text-base sm:text-lg px-6 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-xl transition hover:-translate-y-0.5">
                Get a Free Quote <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-slate-200">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-lime-400" /> Professional &amp; Experienced Team</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-orange-400" /> 24 Hours, 7 Days</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-sky-300" /> Harare + 30–40km Radius</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }} className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-3xl shadow-2xl p-5 sm:p-6 rotate-1 hover:rotate-0 transition duration-500">
              <img src="/images/logo.png" alt="Water Tech logo" className="w-full h-auto object-contain" />
              <div className="border-t mt-4 pt-4 grid grid-cols-3 text-center divide-x">
                <div><p className="font-display font-extrabold text-xl sm:text-2xl text-[#0b2a5b]">24<span className="text-orange-500">HRS</span></p><p className="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">Emergency Service</p></div>
                <div><p className="font-display font-extrabold text-xl sm:text-2xl text-[#0b2a5b]">30–40<span className="text-orange-500">km</span></p><p className="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">Coverage Radius</p></div>
                <div><p className="font-display font-extrabold text-xl sm:text-2xl text-[#0b2a5b]">10<span className="text-orange-500">%</span></p><p className="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">Roof Leak Discount</p></div>
              </div>
              <p className="mt-4 bg-lime-400 text-slate-900 font-extrabold text-center text-sm sm:text-base py-2.5 px-3 rounded-xl">⚠ Delay is very expensive — don’t wait for the leak to grow!</p>
            </div>
          </motion.div>
        </div>
        {/* marquee */}
        <div className="relative bg-orange-500 py-2.5 overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee font-bold text-sm sm:text-base">
            {[0,1].map(i => <span key={i} className="flex gap-8 pr-8">{allAreaNames.slice(0,20).map(a => <span key={a} className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {a}</span>)}</span>)}
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="max-w-7xl mx-auto px-4 -mt-2 py-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Clock, t: "24HRS Response", d: "Emergencies don’t wait for office hours — neither do we." },
            { icon: ShieldCheck, t: "Professional & Experienced", d: "A professional, experienced team you can trust in your home." },
            { icon: BadgePercent, t: "10% Roof Leak Discount", d: "Special offer for all our clients — rain season preparedness." },
            { icon: Star, t: "Quality Workmanship", d: "Proper materials, neat finishing and lasting repairs." },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-2xl border shadow-sm p-5 flex gap-4 hover:shadow-lg hover:-translate-y-0.5 transition">
              <span className="shrink-0 w-12 h-12 rounded-2xl bg-[#0b2a5b] text-orange-400 flex items-center justify-center"><x.icon className="w-6 h-6" /></span>
              <div><h3 className="font-display font-bold text-[#0b2a5b]">{x.t}</h3><p className="text-sm text-slate-600 mt-1">{x.d}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-7xl mx-auto px-4 py-8 sm:py-14 scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto">
          <p className="font-bold tracking-widest text-orange-600 uppercase text-sm">Our Services</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#0b2a5b] mt-2">Everything Water, Roof &amp; Home — <span className="text-orange-500">One Team</span></h2>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">From a dripping tap to a full borehole and tank system, WaterTech handles it all — for homes, lodges, schools, churches, farms and businesses.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {services.map((s, i) => (
            <motion.article key={s.title} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} variants={fadeUp} transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="group bg-white rounded-3xl border shadow-sm hover:shadow-xl hover:-translate-y-1 transition overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0b2a5b] to-[#123a75] text-orange-400 flex items-center justify-center group-hover:scale-110 transition"><s.icon className="w-7 h-7" /></span>
                  <span className="text-[11px] font-extrabold uppercase tracking-wide bg-orange-100 text-orange-700 px-3 py-1 rounded-full">{s.tag}</span>
                </div>
                <h3 className="font-display font-bold text-xl text-[#0b2a5b] mt-4">{s.title}</h3>
                <p className="text-slate-600 mt-2 leading-relaxed text-[15px]">{s.desc}</p>
                <a href={WA(`Hello WaterTech, I need: ${s.title}. Please send me a quote.`)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-bold text-[#0b2a5b] hover:text-orange-600 mt-4">Request this service <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" /></a>
              </div>
              <div className="h-1.5 bg-gradient-to-r from-orange-500 via-orange-400 to-sky-400 opacity-0 group-hover:opacity-100 transition" />
            </motion.article>
          ))}
        </div>
      </section>

      {/* ROOFING */}
      <section id="roofing" className="bg-[#071a3a] text-white scroll-mt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-14 sm:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <span className="inline-flex items-center gap-2 bg-lime-400 text-slate-900 font-extrabold text-xs sm:text-sm px-4 py-1.5 rounded-full uppercase"><CloudRain className="w-4 h-4" /> Rain Season · Be Prepared</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl mt-4 leading-tight">Roof Leaks Repair,<br /><span className="text-lime-400">Waterproofing</span> &amp; Gutters</h2>
            <p className="text-slate-300 mt-4 text-base sm:text-lg leading-relaxed">A small drip today becomes ceiling damage, mould and costly repairs tomorrow. WaterTech seals, waterproofs and maintains roofs properly — before and during the rains.</p>
            <ul className="mt-6 space-y-3 font-semibold">
              {["Roof leak detection & repair", "Roof maintenance & sealing", "Gutter installation & repair", "Flashing installation (flashings)", "Waterproofing — roofs, decks & wet areas", "10% discount to all our clients — limited rain-season offer"].map(x => (
                <li key={x} className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />{x}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WA("Hello WaterTech, I have a roof leak / need waterproofing. Please assist before the rain gets worse.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-lime-400 hover:bg-lime-300 text-slate-900 font-extrabold px-6 py-3.5 rounded-full transition"><MessageCircle className="w-5 h-5" /> Fix My Roof Leak</a>
              <a href="tel:+263712555252" className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white font-bold px-6 py-3.5 rounded-full transition"><Phone className="w-5 h-5" /> 071 255 5252</a>
            </div>
          </motion.div>
          <div className="relative">
            <img src={IMAGES.roof} alt="Roof leak repair and waterproofing in the rain" className="rounded-3xl w-full h-[320px] sm:h-[440px] object-cover shadow-2xl" />
            <div className="absolute -bottom-4 left-4 right-4 sm:left-6 sm:right-auto bg-white text-slate-900 rounded-2xl shadow-xl p-4 flex items-center gap-4">
              <span className="w-12 h-12 rounded-full bg-lime-400 flex items-center justify-center shrink-0"><ShieldCheck className="w-6 h-6 text-slate-900" /></span>
              <div><p className="font-display font-extrabold text-[#0b2a5b]">Professional &amp; Experienced Team</p><p className="text-sm text-slate-500">Rain-season repairs done right, first time.</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* BOREHOLE */}
      <section id="borehole" className="max-w-7xl mx-auto px-4 py-14 sm:py-20 scroll-mt-24">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="order-2 lg:order-1 relative">
            <img src={IMAGES.borehole} alt="Borehole drilling in Zimbabwe" className="rounded-3xl w-full h-[320px] sm:h-[440px] object-cover shadow-2xl" />
            <div className="absolute top-4 left-4 bg-[#0b2a5b] text-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3">
              <Droplets className="w-8 h-8 text-sky-300" />
              <div><p className="font-display font-extrabold leading-none">Your Own Water</p><p className="text-xs text-slate-300 mt-1">Homes · Farms · Businesses</p></div>
            </div>
          </div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="order-1 lg:order-2">
            <p className="font-bold tracking-widest text-sky-600 uppercase text-sm flex items-center gap-2"><Drill className="w-4 h-4" /> Borehole &amp; Water Solutions</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#0b2a5b] mt-2 leading-tight">Boreholes, Pumps &amp; <span className="text-sky-600">Reliable Water</span> for Zimbabwe</h2>
            <p className="text-slate-600 mt-4 text-base sm:text-lg leading-relaxed">Water cuts and shortages shouldn’t control your life. WaterTech helps you secure a dependable water supply — from borehole to tap.</p>
            <div className="grid sm:grid-cols-2 gap-4 mt-7">
              {[
                { icon: Drill, t: "Borehole Drilling Support", d: "Siting guidance and drilling coordination for residential & farm boreholes." },
                { icon: Gauge, t: "Pump Installation", d: "Submersible & solar pump fitting, pipes, wiring and commissioning." },
                { icon: Database, t: "Tanks & Reticulation", d: "Water tanks, pressure systems and piping to every tap in the house." },
                { icon: Sun, t: "Solar Water Solutions", d: "Solar pumps & solar geysers to cut electricity costs and keep water flowing." },
                { icon: Wrench, t: "Maintenance & Repairs", d: "Borehole servicing, pump repairs and water system troubleshooting." },
                { icon: Building2, t: "Homes, Farms & Businesses", d: "Supply solutions for households, farms, schools, lodges and estates." },
              ].map(x => (
                <div key={x.t} className="bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition">
                  <x.icon className="w-6 h-6 text-sky-600" /><h3 className="font-bold text-[#0b2a5b] mt-2">{x.t}</h3><p className="text-sm text-slate-600 mt-1">{x.d}</p>
                </div>
              ))}
            </div>
            <a href={WA("Hello WaterTech, I’m interested in a borehole / water solution. Please advise on options and costs.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-7 bg-[#0b2a5b] hover:bg-[#123a75] text-white font-extrabold px-7 py-3.5 rounded-full shadow-lg transition"><MessageCircle className="w-5 h-5" /> Ask About Boreholes</a>
          </motion.div>
        </div>

        {/* geyser strip */}
        <div className="mt-14 grid lg:grid-cols-5 gap-6 items-stretch">
          <img src={IMAGES.geyser} alt="Geyser and water tank installation" className="lg:col-span-2 rounded-3xl w-full h-64 lg:h-auto object-cover shadow-lg" />
          <div className="lg:col-span-3 bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-center">
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl flex items-center gap-3"><Flame className="w-8 h-8" /> Geysers, Solar Hot Water &amp; Water Tanks</h3>
            <p className="mt-3 text-orange-50 leading-relaxed">New installation or urgent repair — electric geysers, solar water heating, valves, and JoJo water tanks installed neatly and safely. Pair a tank with your borehole for total peace of mind.</p>
            <div className="flex flex-wrap gap-2 mt-5">
              {["Geyser Installation", "Geyser Repair", "Solar Geysers", "Water Tanks", "Plumbing Maintenance"].map(x => <span key={x} className="bg-white/20 backdrop-blur px-3.5 py-1.5 rounded-full text-sm font-bold">{x}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section id="areas" className="bg-white border-y scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 py-14 sm:py-20">
          <div className="text-center max-w-3xl mx-auto">
            <p className="font-bold tracking-widest text-orange-600 uppercase text-sm">Areas We Cover</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#0b2a5b] mt-2">Harare &amp; Surrounding Areas — <span className="text-orange-500">30 to 40km</span></h2>
            <p className="text-slate-600 mt-4 text-base sm:text-lg">Based in Harare, serving homes and businesses across the capital and nearby towns within roughly a 30–40km radius. Not sure if we reach you? WhatsApp us your location — we’ll confirm fast.</p>
          </div>

          {/* coverage visual */}
          <div className="mt-10 bg-[#071a3a] rounded-3xl p-6 sm:p-8 text-white grid lg:grid-cols-2 gap-8 items-center overflow-hidden relative">
            <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-orange-500/20 blur-3xl" />
            <div className="relative">
              <h3 className="font-display font-extrabold text-2xl flex items-center gap-3"><span className="relative flex w-5 h-5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span><span className="relative inline-flex rounded-full h-5 w-5 bg-orange-500"></span></span> Harare Coverage Radius</h3>
              <p className="text-slate-300 mt-3 leading-relaxed">From Norton in the west to Ruwa in the east, and from Mazowe in the north to Chitungwiza in the south — if you’re within about 40km of Harare, WaterTech can get to you.</p>
              <div className="grid grid-cols-3 gap-3 mt-6 text-center">
                <div className="bg-white/10 rounded-2xl py-4"><p className="font-display font-extrabold text-2xl text-orange-300">40+</p><p className="text-xs font-semibold text-slate-300 uppercase tracking-wide mt-1">Suburbs &amp; Towns</p></div>
                <div className="bg-white/10 rounded-2xl py-4"><p className="font-display font-extrabold text-2xl text-orange-300">24HRS</p><p className="text-xs font-semibold text-slate-300 uppercase tracking-wide mt-1">Availability</p></div>
                <div className="bg-white/10 rounded-2xl py-4"><p className="font-display font-extrabold text-2xl text-orange-300">4</p><p className="text-xs font-semibold text-slate-300 uppercase tracking-wide mt-1">Directions Covered</p></div>
              </div>
            </div>
            <div className="relative flex flex-wrap gap-2">
              {allAreaNames.map(a => (
                <a key={a} href={WA(`Hello WaterTech, I’m in ${a} and I need plumbing / roofing / borehole services.`)} target="_blank" rel="noreferrer" className="bg-white/10 hover:bg-orange-500 border border-white/20 hover:border-orange-400 px-3.5 py-2 rounded-full text-sm font-bold transition flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-orange-300" />{a}</a>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {areas.map((a) => (
              <div key={a.name} className="border rounded-2xl p-5 bg-slate-50 hover:bg-orange-50 hover:border-orange-200 transition group">
                <h3 className="font-display font-bold text-[#0b2a5b] flex items-center gap-2"><MapPin className="w-5 h-5 text-orange-500 shrink-0" />{a.name}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{a.detail}</p>
                <a href={WA(`Hello WaterTech, I’m in ${a.name} — ${a.detail}. I need assistance.`)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-bold text-orange-600 mt-3">Book in this area <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" /></a>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 mt-6 text-sm">Farms, new stands, lodges, schools &amp; estates around Harare — <a className="font-bold text-[#0b2a5b] underline" href={WA_MAIN} target="_blank" rel="noreferrer">message us your location</a> and we’ll plan your visit.</p>
        </div>
      </section>

      {/* WHY US + FLYERS */}
      <section className="max-w-7xl mx-auto px-4 py-14 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="font-bold tracking-widest text-orange-600 uppercase text-sm">Why WaterTech?</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#0b2a5b] mt-2 leading-tight">“Delay is very expensive.”</h2>
            <p className="text-slate-600 mt-4 text-lg leading-relaxed">Small plumbing and roof problems become big bills if left. WaterTech is the team Harare calls early — and calls again — because we show up, fix it properly, and leave your home clean and dry.</p>
            <div className="grid sm:grid-cols-2 gap-4 mt-7">
              {[
                ["One call, every solution", "Plumbing, roofing, waterproofing, geysers, tanks & boreholes — no need for five different contractors."],
                ["Local Harare knowledge", "We know Harare homes, roof types, water pressure quirks and borehole ground — practical advice that works here."],
                ["Neat, respectful service", "Professional team, tidy workmanship and clear communication from quote to completion."],
                ["Fair, upfront quotes", "Know the price before we start. No surprises — just honest work at a fair price."],
              ].map(([t, d]) => (
                <div key={t} className="flex gap-3"><CheckCircle2 className="w-6 h-6 text-orange-500 shrink-0 mt-0.5" /><div><h3 className="font-bold text-[#0b2a5b]">{t}</h3><p className="text-sm text-slate-600 mt-1">{d}</p></div></div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="/images/flyer-plumbing.jpg" alt="WaterTech plumbing services flyer" className="rounded-3xl w-full h-full object-cover shadow-lg hover:scale-[1.02] transition" />
            <img src="/images/flyer-roof.jpg" alt="WaterTech roof leaks repair flyer" className="rounded-3xl w-full h-full object-cover shadow-lg mt-8 hover:scale-[1.02] transition" />
          </div>
        </div>

        {/* steps */}
        <div className="mt-16 bg-white border rounded-3xl shadow-sm p-6 sm:p-10">
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0b2a5b] text-center">How It Works — Simple &amp; Fast</h3>
          <div className="grid md:grid-cols-3 gap-6 mt-8 text-center">
            {[
              { n: "1", icon: MessageCircle, t: "Message or Call", d: "WhatsApp 078 220 5887 (or 071 255 5252 / 077 701 4131) with your problem and area." },
              { n: "2", icon: Wrench, t: "Get a Fair Quote", d: "We discuss the job, materials and price upfront — then schedule your visit." },
              { n: "3", icon: ShieldCheck, t: "Fixed Properly", d: "Our professional team completes the work neatly, tests it, and cleans up." },
            ].map(s => (
              <div key={s.n} className="relative">
                <span className="mx-auto w-16 h-16 rounded-full bg-[#0b2a5b] text-white flex items-center justify-center shadow-lg"><s.icon className="w-7 h-7" /></span>
                <span className="absolute top-0 left-1/2 -translate-x-14 bg-orange-500 text-white text-xs font-extrabold w-6 h-6 rounded-full flex items-center justify-center">{s.n}</span>
                <h4 className="font-display font-bold text-lg text-[#0b2a5b] mt-4">{s.t}</h4><p className="text-slate-600 text-sm mt-1 max-w-xs mx-auto">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#071a3a] text-white scroll-mt-20 relative overflow-hidden">
        <div className="absolute -left-24 top-0 w-80 h-80 bg-orange-500/20 rounded-full blur-3xl" />
        <div className="absolute -right-24 bottom-0 w-80 h-80 bg-sky-500/20 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 py-14 sm:py-20 grid lg:grid-cols-2 gap-10">
          <div>
            <img src="/images/logo.png" alt="Water Tech logo" className="h-20 w-auto bg-white rounded-2xl p-2 object-contain" />
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl mt-6 leading-tight">Contact WaterTech <span className="text-orange-400">Now</span></h2>
            <p className="text-slate-300 mt-4 text-lg">Emergencies, quotes and advice — reach us any time, day or night. We serve Harare and surrounding areas within 30–40km.</p>
            <div className="space-y-3 mt-8">
              {[
                ["078 220 5887", "Main WhatsApp Line"],
                ["071 255 5252", "Call / WhatsApp"],
                ["077 701 4131", "Call / WhatsApp"],
              ].map(([num, label]) => (
                <div key={num} className="flex flex-wrap items-center justify-between gap-3 bg-white/10 border border-white/15 rounded-2xl px-5 py-4">
                  <div><p className="font-display font-extrabold text-xl sm:text-2xl tracking-wide">{num}</p><p className="text-xs font-semibold text-slate-300 uppercase tracking-wide">{label}</p></div>
                  <div className="flex gap-2">
                    <a href={`tel:+263${num.replace(/\s/g, "").slice(1)}`} className="inline-flex items-center gap-1.5 bg-white text-[#0b2a5b] font-bold px-4 py-2 rounded-full hover:bg-orange-100 transition text-sm"><Phone className="w-4 h-4" /> Call</a>
                    <a href={`https://wa.me/263${num.replace(/\s/g, "").slice(1)}?text=${encodeURIComponent("Hello WaterTech Plumbing, I need assistance.")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 bg-[#22c55e] hover:bg-green-500 font-bold px-4 py-2 rounded-full transition text-sm"><MessageCircle className="w-4 h-4" /> WhatsApp</a>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 mt-6 text-sm font-semibold text-slate-200">
              <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-orange-400" /> Open 24 Hours · 7 Days</span>
              <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-sky-300" /> Harare, Zimbabwe + 30–40km</span>
            </div>
            <img src={IMAGES.plumber} alt="WaterTech professional plumber at work" className="rounded-3xl w-full h-56 object-cover mt-8 shadow-2xl hidden sm:block" />
          </div>

          <form onSubmit={submitWhatsApp} className="bg-white text-slate-900 rounded-3xl shadow-2xl p-6 sm:p-8 h-fit">
            <h3 className="font-display font-extrabold text-2xl text-[#0b2a5b]">Request a Callback / Quote</h3>
            <p className="text-slate-500 text-sm mt-1">Fill this in — it opens WhatsApp with your details ready to send. Fast and easy.</p>
            <label className="block mt-5 text-sm font-bold text-slate-700">Your name</label>
            <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Tariro M." className="mt-1.5 w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500" />
            <label className="block mt-4 text-sm font-bold text-slate-700">Phone / WhatsApp number</label>
            <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="e.g. 0771 234 567" className="mt-1.5 w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500" />
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block mt-4 text-sm font-bold text-slate-700">Your area / suburb</label>
                <input required value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} placeholder="e.g. Ruwa, Chitungwiza…" className="mt-1.5 w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>
              <div>
                <label className="block mt-4 text-sm font-bold text-slate-700">Service needed</label>
                <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} className="mt-1.5 w-full border rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                  {["Plumbing Repair / Maintenance", "Bathroom & Kitchen Renovation", "Geyser Installation & Repair", "Drainage Solution", "Roof Leaks Repair", "Waterproofing & Flashing", "Gutter Installation & Repair", "Water Tank Installation", "Borehole & Water Solution", "Emergency — Urgent Help!"].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <label className="block mt-4 text-sm font-bold text-slate-700">Tell us more (optional)</label>
            <textarea rows={3} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Describe the problem, address details, best time to call…" className="mt-1.5 w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none" />
            <button type="submit" className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#22c55e] hover:bg-green-600 text-white font-extrabold text-lg px-6 py-4 rounded-full shadow-lg shadow-green-600/25 transition hover:-translate-y-0.5">
              <MessageCircle className="w-6 h-6" /> Send via WhatsApp
            </button>
            <p className="text-center text-xs text-slate-400 mt-3">Or call directly: <a href="tel:+263782205887" className="font-bold text-[#0b2a5b]">078 220 5887</a> · 24HRS</p>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#040f26] text-slate-300">
        <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <img src="/images/logo.png" alt="Water Tech" className="h-16 w-auto bg-white rounded-xl p-1.5 object-contain" />
            <p className="mt-4 max-w-md leading-relaxed">WaterTech Plumbing — Professional Plumbing Solution 24HRS. Modern bathroom &amp; plumbing experts serving Harare and surrounding areas within 30–40km: Ruwa, Chitungwiza, Epworth, Norton, Domboshava, Mazowe, Goromonzi &amp; more.</p>
            <p className="mt-3 font-bold text-lime-300">Delay is very expensive. Call early, fix it once.</p>
          </div>
          <div>
            <h4 className="font-display font-bold text-white">Quick Links</h4>
            <ul className="mt-3 space-y-2 text-sm">
              {nav.map(([l, h]) => <li key={h}><a href={h} className="hover:text-orange-300">{l}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold text-white">Contact — 24HRS</h4>
            <ul className="mt-3 space-y-2 text-sm font-semibold">
              <li><a href={WA("Hello WaterTech, I need assistance.")} target="_blank" rel="noreferrer" className="hover:text-orange-300">WhatsApp 078 220 5887</a></li>
              <li><a href="tel:+263712555252" className="hover:text-orange-300">071 255 5252</a></li>
              <li><a href="tel:+263777014131" className="hover:text-orange-300">077 701 4131</a></li>
              <li className="text-slate-400 font-normal">Harare, Zimbabwe<br />Serving 30–40km radius</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} WaterTech Plumbing. All rights reserved.</p>
            <p>Plumbing · Roof Leaks · Waterproofing · Geysers · Tanks · Boreholes — Harare &amp; Surrounds</p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a href={WA_MAIN} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#22c55e] hover:bg-green-500 text-white font-extrabold pl-4 pr-5 py-3.5 rounded-full shadow-2xl shadow-green-900/40 animate-floaty">
        <span className="relative"><MessageCircle className="w-6 h-6" /><span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span></span>
        <span className="hidden sm:inline">Chat Now — 24HRS</span><span className="sm:hidden">Chat</span>
      </a>
    </div>
  );
}
