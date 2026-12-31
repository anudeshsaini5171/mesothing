"use client";

import { useMemo, useState } from "react";

type Calc = {
  propertyType: string; project: string; location: string; unitNo: string;
  area: number; unit: string; rate: number; plc: number; development: number;
  registry: number; gst: number; legal: number; brokerage: number; other: number; discount: number;
  booking: number; downPayment: number; installments: number; interest: number; tenure: number;
  appreciation: number; years: number; monthlyRent: number; vacancy: number; monthlyExpense: number;
  sellingCost: number; taxEstimate: number;
};
const initial: Calc = {
  propertyType: "Plot", project: "", location: "Jaipur", unitNo: "", area: 100, unit: "Gaj", rate: 30000,
  plc: 0, development: 0, registry: 0, gst: 0, legal: 0, brokerage: 0, other: 0, discount: 0,
  booking: 100000, downPayment: 500000, installments: 0, interest: 9, tenure: 15,
  appreciation: 8, years: 5, monthlyRent: 0, vacancy: 5, monthlyExpense: 0, sellingCost: 1, taxEstimate: 0,
};
const money = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number.isFinite(n) ? n : 0);
const num = (n: number) => Number.isFinite(n) ? n : 0;
const fieldClass = "mt-1 w-full rounded-md border border-white/15 bg-[#101010] px-3 py-2.5 text-white outline-none transition focus:border-[#d7b56d]";
const labelClass = "block text-sm text-neutral-300";
const units: Record<string, number> = { Gaj: 1, "Sq Ft": 1 / 9, "Sq Meter": 10.7639, Bigha: 27225 };
export default function InvestmentCalculator({ hi = false }: { hi?: boolean }) {
  const [v, setV] = useState<Calc>(initial);
  const [tab, setTab] = useState("property");
  const [compare, setCompare] = useState([{ name: "Property B", cost: 4000000, appreciation: 7 }, { name: "Property C", cost: 5000000, appreciation: 9 }]);
  const [showReport, setShowReport] = useState(false);
  const t = (en: string, hn: string = en) => hi ? hn : en;
  const set = (key: keyof Calc, value: string) => setV(old => ({ ...old, [key]: ["project","location","unitNo","propertyType","unit"].includes(key) ? value : Math.max(0, Number(value) || 0) }));
  const data = useMemo(() => {
    const base = v.area * v.rate;
    const extras = v.plc + v.development + v.registry + v.gst + v.legal + v.brokerage + v.other;
    const total = Math.max(0, base + extras - v.discount);
    const principal = Math.max(0, total - v.downPayment);
    const r = v.interest / 1200, months = v.tenure * 12;
    const emi = principal <= 0 ? 0 : r === 0 ? principal / Math.max(1, months) : principal * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1);
    const repayment = emi * months, interestTotal = Math.max(0, repayment - principal);
    const future = total * Math.pow(1 + v.appreciation / 100, v.years);
    const sellCost = future * v.sellingCost / 100;
    const estimatedTax = Math.max(0, v.taxEstimate);
    const netSale = future - sellCost - estimatedTax;
    const netProfit = netSale - total;
    const annualRent = v.monthlyRent * 12 * (1 - v.vacancy / 100);
    const annualExpenses = v.monthlyExpense * 12;
    const netRent = annualRent - annualExpenses;
    const yieldPct = total > 0 ? netRent / total * 100 : 0;
    const roi = total > 0 ? netProfit / total * 100 : 0;
    const cashNeeded = Math.min(total, v.downPayment + v.booking);
    const monthlyCashFlow = netRent / 12 - emi;
    const breakEven = v.appreciation > 0 ? Math.log(total / Math.max(1, total - netProfit)) / Math.log(1 + v.appreciation / 100) * v.years : 0;
    return { base, extras, total, principal, emi, repayment, interestTotal, future, sellCost, estimatedTax, netSale, netProfit, annualRent, netRent, yieldPct, roi, cashNeeded, monthlyCashFlow, breakEven };
  }, [v]);
  const tabs = [
    ["property", t("Property", "प्रॉपर्टी")], ["cost", t("Cost & charges", "लागत व शुल्क")],
    ["payment", t("Payment plan", "भुगतान योजना")], ["loan", t("Loan & EMI", "लोन व EMI")],
    ["returns", t("Returns & rent", "रिटर्न व किराया")], ["compare", t("Compare", "तुलना")],
  ];
  const input = (key: keyof Calc, title: string, suffix = "", step = "1") => (
    <label className={labelClass}>{title}{suffix && <span className="text-neutral-500"> ({suffix})</span>}
      <input className={fieldClass} type={["project","location","unitNo","propertyType","unit"].includes(key) ? "text" : "number"} min="0" step={step} value={v[key]} onChange={e => set(key, e.target.value)} />
    </label>
  );
  const metric = (name: string, value: string, highlight = false) => <div className="rounded-xl border border-white/10 bg-white/[.04] p-4"><p className="text-xs text-neutral-400">{name}</p><p className={`mt-1 text-xl font-semibold ${highlight ? "text-[#e0bf79]" : "text-white"}`}>{value}</p></div>;
  const reportText = `meSothing Property Investment Estimate\nProperty: ${v.propertyType} | ${v.project || "Not specified"}\nLocation: ${v.location}\nArea: ${v.area} ${v.unit} | Rate: ${money(v.rate)}\nTotal estimated cost: ${money(data.total)}\nEstimated loan: ${money(data.principal)}\nMonthly EMI: ${money(data.emi)}\nEstimated value after ${v.years} years: ${money(data.future)}\nEstimated net sale proceeds: ${money(data.netSale)}\nEstimated profit/loss: ${money(data.netProfit)}\nAssumptions are user-entered estimates, not a guarantee or quote.`;
  const share = () => window.open("https://wa.me/?text=" + encodeURIComponent(reportText), "_blank", "noopener,noreferrer");
  return <div className="investment-calculator-page wrap py-10 sm:py-14">
    <div className="mx-auto max-w-4xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[.28em] text-gold">meSothing · Smart Investment Suite</p>
      <h1 className="mt-3 text-3xl font-semibold sm:text-5xl">{t("Property Investment Calculator", "प्रॉपर्टी निवेश कैलकुलेटर")}</h1>
      <p className="mx-auto mt-4 max-w-2xl text-neutral-300">{t("Understand the complete cost, payment plan, loan, rental yield and potential resale value before you invest.", "निवेश से पहले कुल लागत, भुगतान योजना, लोन, किराये की आय और संभावित रीसेल वैल्यू समझें।")}</p>
    </div>
    <div className="mt-8 grid gap-3 sm:grid-cols-3">
      {metric(t("Total property cost", "कुल प्रॉपर्टी लागत"), money(data.total), true)}
      {metric(t("Estimated monthly EMI", "अनुमानित मासिक EMI"), money(data.emi))}
      {metric(t(`Future value · ${v.years} years`, `${v.years} साल बाद अनुमानित मूल्य`), money(data.future), true)}
    </div>
    <div className="mt-8 rounded-2xl border border-gold/30 bg-gradient-to-br from-[#1d1a14] to-[#111111] p-4 sm:p-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Calculator sections">
        {tabs.map(([id, title]) => <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`rounded-full border px-4 py-2 text-sm transition ${tab === id ? "border-gold bg-gold text-ink" : "border-white/20 text-neutral-300 hover:border-gold"}`}>{title}</button>)}
      </div>
      {tab === "property" && <section className="mt-6"><h2 className="text-2xl text-gold">{t("Property details", "प्रॉपर्टी की जानकारी")}</h2><p className="mt-1 text-sm text-neutral-400">{t("Enter the property details and purchase rate.", "प्रॉपर्टी की जानकारी और खरीद दर भरें।")}</p><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <label className={labelClass}>{t("Property type", "प्रॉपर्टी का प्रकार")}<select className={fieldClass} value={v.propertyType} onChange={e => set("propertyType", e.target.value)}>{["Plot","Flat / Apartment","Villa / House","Commercial","Agricultural / Farm Land"].map(x=><option key={x}>{x}</option>)}</select></label>
        {input("project", t("Project / township", "प्रोजेक्ट / टाउनशिप"))}{input("location", t("City / location", "शहर / लोकेशन"))}{input("unitNo", t("Plot / unit number", "प्लॉट / यूनिट नंबर"))}{input("area", t("Property area", "प्रॉपर्टी का क्षेत्रफल"))}
        <label className={labelClass}>{t("Area unit", "क्षेत्रफल की इकाई")}<select className={fieldClass} value={v.unit} onChange={e => set("unit", e.target.value)}>{Object.keys(units).map(x=><option key={x}>{x}</option>)}</select></label>
        {input("rate", t("Rate per selected unit", "प्रति यूनिट दर"), "₹")}</div>
      </section>}
      {tab === "cost" && <section className="mt-6"><h2 className="text-2xl text-gold">{t("Complete purchase cost", "कुल खरीद लागत")}</h2><p className="mt-1 text-sm text-neutral-400">{t("Enter applicable charges as quoted or verified for this property. Leave non-applicable items at zero.", "इस प्रॉपर्टी पर लागू और सत्यापित शुल्क भरें। लागू न होने वाले शुल्क शून्य रखें।")}</p><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{input("plc", t("PLC / facing / corner premium"), "₹")}{input("development", t("Development / maintenance charges"), "₹")}{input("registry", t("Stamp duty & registration estimate"), "₹")}{input("gst", t("GST (if applicable)"), "₹")}{input("legal", t("Legal / documentation charges"), "₹")}{input("brokerage", t("Brokerage"), "₹")}{input("other", t("Other expenses"), "₹")}{input("discount", t("Discount / offer"), "₹")}</div><div className="mt-5 rounded-xl bg-black/40 p-4"><p className="text-sm text-neutral-400">{t("Base property price", "बेस प्रॉपर्टी मूल्य")}: {money(data.base)}</p><p className="mt-1 text-sm text-neutral-400">{t("Additional charges", "अतिरिक्त शुल्क")}: {money(data.extras)}</p><p className="mt-2 text-xl font-semibold text-gold">{t("Estimated total cost", "अनुमानित कुल लागत")}: {money(data.total)}</p></div></section>}
      {tab === "payment" && <section className="mt-6"><h2 className="text-2xl text-gold">{t("Booking & payment plan", "बुकिंग और भुगतान योजना")}</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{input("booking", t("Booking amount"), "₹")}{input("downPayment", t("Down payment / own contribution"), "₹")}{input("installments", t("Total planned installments"), "₹")}</div><div className="mt-5 grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-black/40 p-4"><p className="text-sm text-neutral-400">{t("Booking + down payment", "बुकिंग + डाउन पेमेंट")}</p><p className="mt-1 text-xl font-semibold text-gold">{money(data.cashNeeded)}</p></div><div className="rounded-xl bg-black/40 p-4"><p className="text-sm text-neutral-400">{t("Balance after down payment (before loan)", "डाउन पेमेंट के बाद शेष (लोन से पहले)")}</p><p className="mt-1 text-xl font-semibold">{money(Math.max(0, data.total - v.downPayment))}</p></div></div><p className="mt-3 text-xs text-neutral-500">{t("Installment amount is a planning input. Confirm the actual schedule and due dates with the seller.", "किस्त की राशि योजना के लिए है। वास्तविक तारीखें और भुगतान शेड्यूल विक्रेता से सत्यापित करें।")}</p></section>}
      {tab === "loan" && <section className="mt-6"><h2 className="text-2xl text-gold">{t("Home / property loan & EMI", "प्रॉपर्टी लोन और EMI")}</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{input("interest", t("Annual interest rate"), "%", "0.1")}{input("tenure", t("Loan tenure"), "years")}{input("downPayment", t("Down payment / own contribution"), "₹")}</div><div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{metric(t("Indicative loan amount", "अनुमानित लोन राशि"), money(data.principal), true)}{metric(t("Monthly EMI", "मासिक EMI"), money(data.emi))}{metric(t("Total interest", "कुल ब्याज"), money(data.interestTotal))}{metric(t("Total repayment", "कुल भुगतान"), money(data.repayment))}{metric(t("Loan + own contribution", "लोन + स्वयं का योगदान"), money(data.principal + v.downPayment))}</div><p className="mt-3 text-xs text-neutral-500">{t("Illustrative EMI only. Actual loan eligibility, LTV, rate, fees and approval are decided by the lender.", "यह केवल अनुमानित EMI है। वास्तविक पात्रता, ब्याज दर, शुल्क और मंजूरी बैंक तय करता है।")}</p></section>}
      {tab === "returns" && <section className="mt-6"><h2 className="text-2xl text-gold">{t("Investment returns, rent & resale", "निवेश रिटर्न, किराया और रीसेल")}</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{input("appreciation", t("Expected annual appreciation"), "%", "0.1")}{input("years", t("Projection period"), "years")}{input("monthlyRent", t("Expected monthly rent"), "₹")}{input("vacancy", t("Vacancy / non-rented period"), "%", "0.1")}{input("monthlyExpense", t("Monthly rental expenses"), "₹")}{input("sellingCost", t("Estimated selling costs"), "%", "0.1")}{input("taxEstimate", t("Estimated tax on sale (optional)"), "₹")}</div><div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{metric(t("Future property value", "भविष्य का प्रॉपर्टी मूल्य"), money(data.future), true)}{metric(t("Estimated net sale proceeds", "अनुमानित नेट बिक्री राशि"), money(data.netSale))}{metric(t("Estimated profit / loss", "अनुमानित लाभ / हानि"), money(data.netProfit), true)}{metric(t("Total ROI", "कुल ROI"), data.roi.toFixed(2) + "%")}{metric(t("Net annual rental income", "शुद्ध वार्षिक किराया"), money(data.netRent))}{metric(t("Net rental yield", "शुद्ध रेंटल यील्ड"), data.yieldPct.toFixed(2) + "%")}</div><div className="mt-5 rounded-xl bg-black/40 p-4"><p className="text-sm text-neutral-400">{t("Potential monthly rent after estimated expenses", "अनुमानित खर्च के बाद मासिक किराया")}</p><p className="mt-1 text-xl font-semibold">{money(data.netRent / 12)}</p><p className="mt-3 text-sm text-neutral-400">{t("Estimated monthly cash flow after EMI", "EMI के बाद अनुमानित मासिक कैश फ्लो")}</p><p className={`mt-1 text-xl font-semibold ${data.monthlyCashFlow >= 0 ? "text-emerald-400" : "text-rose-400"}`}>{money(data.monthlyCashFlow)}</p></div></section>}
      {tab === "compare" && <section className="mt-6"><h2 className="text-2xl text-gold">{t("Compare investment options", "निवेश विकल्पों की तुलना")}</h2><p className="mt-1 text-sm text-neutral-400">{t("Compare this property with two alternatives using your own estimates.", "अपनी अनुमानित जानकारी से इस प्रॉपर्टी की दो अन्य विकल्पों से तुलना करें।")}</p><div className="mt-5 grid gap-4 md:grid-cols-2">{compare.map((c,i)=><div key={i} className="rounded-xl border border-white/10 p-4"><label className={labelClass}>{t("Alternative name", "विकल्प का नाम")}<input className={fieldClass} value={c.name} onChange={e=>setCompare(old=>old.map((x,j)=>i===j?{...x,name:e.target.value}:x))}/></label><label className={`${labelClass} mt-3`}>{t("Total cost", "कुल लागत")} (₹)<input className={fieldClass} type="number" min="0" value={c.cost} onChange={e=>setCompare(old=>old.map((x,j)=>i===j?{...x,cost:Number(e.target.value)||0}:x))}/></label><label className={`${labelClass} mt-3`}>{t("Annual appreciation", "वार्षिक वृद्धि")} (%)<input className={fieldClass} type="number" min="0" step="0.1" value={c.appreciation} onChange={e=>setCompare(old=>old.map((x,j)=>i===j?{...x,appreciation:Number(e.target.value)||0}:x))}/></label><p className="mt-3 text-sm text-neutral-400">{t("Estimated future value", "अनुमानित भविष्य मूल्य")}</p><p className="text-xl font-semibold text-gold">{money(c.cost*Math.pow(1+c.appreciation/100,v.years))}</p></div>)}</div><div className="mt-4 rounded-xl bg-black/40 p-4"><p className="font-semibold">{t("Current property", "वर्तमान प्रॉपर्टी")}</p><p className="text-gold">{money(data.total)} → {money(data.future)}</p></div></section>}
      <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-5"><button type="button" onClick={()=>setTab(tabs[Math.max(0,tabs.findIndex(x=>x[0]===tab)-1)][0])} className="rounded-md border border-white/20 px-4 py-2 text-sm hover:border-gold">{t("Previous", "पिछला")}</button><div className="flex flex-wrap gap-2"><button type="button" onClick={()=>{setV(initial);setTab("property");}} className="rounded-md border border-white/20 px-4 py-2 text-sm hover:border-gold">{t("Reset", "रीसेट")}</button><button type="button" onClick={()=>setTab(tabs[Math.min(tabs.length-1,tabs.findIndex(x=>x[0]===tab)+1)][0])} className="rounded-md bg-gold px-4 py-2 text-sm font-semibold text-ink hover:bg-white">{t("Next", "आगे")}</button></div></div>
    </div>
    <section className="mt-8 rounded-2xl border border-gold/30 bg-[#171717] p-5 sm:p-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><p className="text-xs uppercase tracking-[.2em] text-gold">meSothing · Investment summary</p><h2 className="mt-2 text-2xl">{t("Your estimated investment snapshot", "आपके निवेश का अनुमानित सारांश")}</h2><p className="mt-1 text-sm text-neutral-400">{v.propertyType} · {v.project || t("Project not specified","प्रोजेक्ट नहीं चुना")} · {v.location}</p></div><div className="flex flex-wrap gap-2"><button type="button" onClick={()=>setShowReport(s=>!s)} className="rounded-md border border-gold px-4 py-2 text-sm text-gold">{t("View report", "रिपोर्ट देखें")}</button><button type="button" onClick={()=>window.print()} className="rounded-md bg-gold px-4 py-2 text-sm font-semibold text-ink">{t("Download PDF / Print", "PDF डाउनलोड / प्रिंट")}</button><button type="button" onClick={share} className="rounded-md border border-white/20 px-4 py-2 text-sm hover:border-gold">{t("Share on WhatsApp", "WhatsApp पर शेयर")}</button></div></div>
      {showReport && <div className="mt-5 rounded-xl bg-black/40 p-4"><pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-neutral-200">{reportText}</pre></div>}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{metric(t("Total purchase cost", "कुल खरीद लागत"),money(data.total),true)}{metric(t("Own contribution", "स्वयं का योगदान"),money(v.downPayment))}{metric(t("Indicative loan", "अनुमानित लोन"),money(data.principal))}{metric(t("Monthly EMI", "मासिक EMI"),money(data.emi))}{metric(t("Future estimated value", "भविष्य का अनुमानित मूल्य"),money(data.future),true)}{metric(t("Estimated net proceeds", "अनुमानित नेट राशि"),money(data.netSale))}{metric(t("Estimated profit / loss", "अनुमानित लाभ / हानि"),money(data.netProfit))}{metric(t("Estimated ROI", "अनुमानित ROI"),data.roi.toFixed(2)+"%")}</div>
      <div className="mt-5 rounded-xl bg-black/40 p-4"><div className="flex items-center justify-between gap-3"><span className="text-sm text-neutral-400">{t("Value projection", "मूल्य अनुमान")}</span><span className="text-sm text-gold">{v.years} {t("years", "वर्ष")}</span></div><div className="mt-3 flex h-4 overflow-hidden rounded-full bg-white/10"><div className="rounded-full bg-gold" style={{width:`${Math.min(100, data.total / Math.max(data.total,data.future)*100)}%`}}/><div className="bg-emerald-500/80" style={{width:`${Math.max(0,100-data.total/Math.max(data.total,data.future)*100)}%`}}/></div><div className="mt-2 flex justify-between text-xs text-neutral-400"><span>{t("Today", "आज")}: {money(data.total)}</span><span>{t("Projected", "अनुमानित")}: {money(data.future)}</span></div></div>
      <p className="mt-5 text-xs leading-6 text-neutral-500">{t("Important: This calculator provides estimates based only on the information and assumptions entered by the user. Property prices, appreciation, rental income, taxes, stamp duty, registration, GST, loan eligibility and interest rates may vary. Returns are not guaranteed. Verify all charges with the relevant authority, seller, tax professional and lender before making a decision. This is not a valuation, legal, tax or lending offer.", "महत्वपूर्ण: यह कैलकुलेटर उपयोगकर्ता द्वारा दर्ज जानकारी और अनुमानों पर आधारित अनुमान देता है। प्रॉपर्टी की कीमत, मूल्य वृद्धि, किराया, टैक्स, स्टाम्प ड्यूटी, रजिस्ट्रेशन, GST और लोन की शर्तें बदल सकती हैं। रिटर्न की कोई गारंटी नहीं है। निर्णय से पहले सभी शुल्क संबंधित प्राधिकरण, विक्रेता, टैक्स विशेषज्ञ और बैंक से सत्यापित करें। यह वैल्यूएशन, कानूनी, टैक्स या लोन ऑफर नहीं है।")}</p>
    </section>
  </div>;
}
