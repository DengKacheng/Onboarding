import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3, Mail, FileText, CreditCard, ClipboardList, Rocket, MessageSquare, Layers, Video, ShieldCheck, Zap, Timer } from "lucide-react";

const CALENDLY_URL = "https://calendly.com/logandunn1195790/onboarding-audit"; // <-- REPLACE THIS with your real Calendly link


const automations = [
  { n: "01", icon: Mail, title: "Welcome + Next Steps", benefit: "One email, one link, 3 steps — clients know exactly what happens next." },
  { n: "02", icon: FileText, title: "Contract Nudge", benefit: "Polite, automatic reminders at 24h + 72h — no awkward follow-ups from you." },
  { n: "03", icon: CreditCard, title: "Payment Reminder", benefit: "No payment = no work started. The boundary is set for you, every time." },
  { n: "04", icon: ClipboardList, title: "Intake Chaser", benefit: "Day 2 / 4 / 7 reminders keep the project moving so clients don’t ghost." },
  { n: "05", icon: Rocket, title: "Kickoff Auto-Setup", benefit: "Auto-creates the Slack channel, portal, and checklist when intake is done." },
];

const included = [
  "Onboarding map — before / after, so every step is visible",
  "Branded client portal template",
  "Proposal + contract + intake templates",
  "All 5 automations wired to your tools",
  "10-min Loom training video",
  "7 days of support",
];

const steps = [
  { n: "1", title: "Book audit", text: "Pick a time. Bring your current process — messy is fine." },
  { n: "2", title: "We map your onboarding", text: "We find the stalls, repeats, and manual work in your flow." },
  { n: "3", title: "We build it in 7 days", text: "You get the portal, templates, automations, and training." },
];

const faqs = [
  { q: "Do I need to change tools?", a: "No. We work with your stack — your proposal tool, contract tool, portal, and chat stay in place." },
  { q: "How long does it take?", a: "7 days from kickoff. You get a clear build plan before we start." },
  { q: "What if it doesn’t work?", a: "7 days of support are included, so we can fix what isn’t landing." },
];


export default function App() {
  const [openFaq, setOpenFaq] = useState(0);
  const [bookingFocus, setBookingFocus] = useState(false);

  // Deploy-ready: booking goes straight to Calendly. No demo database.
  // To use it: replace CALENDLY_URL at the top of this file with your real link.
  const openCalendly = () => window.open(CALENDLY_URL, "_blank", "noopener,noreferrer");

  const scrollToBooking = () => {
    setBookingFocus(true);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "var(--navy)" }}>
      <header data-safe-area-sticky-top className="sticky z-40 border-b border-white/10 bg-[#071126]/95 backdrop-blur" style={{ top: "var(--safe-area-inset-top)" }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2 text-sm font-bold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--accent)] text-[#181100]"><Zap size={18} strokeWidth={2.5} /></span>
            Onboarding Autopilot
          </a>
          <nav className="hidden items-center gap-6 text-sm text-[#b9c1d8] md:flex" aria-label="Page sections">
            <a href="#problem" className="hover:text-white">The problem</a>
            <a href="#fix" className="hover:text-white">The fix</a>
            <a href="#included" className="hover:text-white">What’s included</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </nav>
          <button onClick={scrollToBooking} className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[#181100] hover:brightness-105">Book free audit</button>
        </div>
      </header>

      <main id="top" className="overflow-x-clip pb-28">
        {/* HERO */}
        <section className="relative overflow-x-clip">
          <div className="pointer-events-none absolute -right-24 top-10 hidden h-72 w-72 rounded-full bg-[#ffc531]/20 blur-3xl lg:block" />
          <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pt-16 lg:pb-20">
            <div className="max-w-4xl">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#b9c1d8]"><span className="h-2 w-2 rounded-full bg-[var(--mint)]" /> For web design, marketing &amp; creative agencies</p>
              <h1 className="text-[clamp(2.75rem,8vw,5.25rem)] font-bold">Get 4–6 hours back <span className="text-[var(--accent)]">per client.</span></h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#b9c1d8] sm:text-xl">We rebuild your client onboarding so Proposal → Contract → Payment → Intake → Kickoff happens automatically. No more chasing clients across 6 tools.</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button onClick={scrollToBooking} className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-base font-bold text-[#181100] shadow-[0_12px_30px_rgba(255,197,49,.22)] hover:brightness-105">Book a Free Onboarding Audit <ArrowRight size={18} /></button>
                <p className="text-sm text-[#b9c1d8]">30 min • Keep the 1-page fix plan even if we never work together</p>
              </div>
            </div>

            <div className="mt-12 rounded-[28px] border border-white/12 bg-white/[.04] p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold uppercase tracking-wider text-white/70">One flow. No chasing.</p>
                <span className="rounded-full bg-[#8ef0c1]/15 px-3 py-1 text-xs font-bold text-[#8ef0c1]">AUTOMATED</span>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
                {["Proposal", "Contract", "Payment", "Intake", "Kickoff"].map((step, i) => (
                  <React.Fragment key={step}>
                    <div className="flex items-center gap-2 rounded-2xl bg-[#122452] px-4 py-3 text-sm font-bold sm:px-5"><span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--accent)] text-xs text-black">{i + 1}</span>{step}</div>
                    {i < 4 && <ArrowRight className="flow-arrow hidden sm:block" size={20} />}
                  </React.Fragment>
                ))}
              </div>
              <div className="mt-5 grid gap-3 border-t border-white/10 pt-5 text-sm sm:grid-cols-3">
                <p><span className="font-bold text-white">Before:</span> <span className="text-[#b9c1d8]">manual follow-ups in every tool</span></p>
                <p><span className="font-bold text-white">After:</span> <span className="text-[#b9c1d8]">clients move themselves forward</span></p>
                <p><span className="font-bold text-white">You get:</span> <span className="text-[#b9c1d8]">a calm, consistent start to every project</span></p>
              </div>
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section id="problem" className="bg-[var(--paper)] py-16 text-[#0b1226] sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
              <div>
                <h2 className="text-[clamp(2rem,5vw,3.5rem)]">Onboarding shouldn’t feel like a second job.</h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#5b657d]">Right now, every new client kicks off the same messy loop. It works — until you’re busy, the client stalls, and the project starts late.</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {["7 emails", "Contract", "Invoice", "Notion portal", "Slack channel", "Kickoff checklist"].map((t) => <span key={t} className="rounded-full border border-[#0b1226]/15 bg-white px-3 py-1.5 text-sm font-semibold">{t}</span>)}
                </div>
              </div>
              <div className="rounded-[24px] bg-[#071126] p-6 text-white sm:p-8">
                <p className="text-sm font-bold uppercase tracking-widest text-[#ffc531]">The cost of manual</p>
                <p className="mt-3 text-6xl font-bold">4–6 <span className="text-2xl">hours</span></p>
                <p className="mt-2 text-[#b9c1d8]">per client, spent on admin instead of client work.</p>
                <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                  <p className="flex gap-2"><span aria-hidden>✕</span> Clients stall waiting for the next step.</p>
                  <p className="flex gap-2"><span aria-hidden>✕</span> Follow-ups depend on your memory.</p>
                  <p className="flex gap-2"><span aria-hidden>✕</span> Quiet clients ghost — and projects slip.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FIX */}
        <section id="fix" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><h2 className="max-w-xl text-[clamp(2rem,5vw,3.5rem)]">The fix: 5 automations that do the chasing.</h2></div>
            <p className="max-w-xs text-sm leading-relaxed text-[#b9c1d8]">Each one replaces a manual task you’re doing today. Together, they keep every client moving.</p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {automations.map((a) => (
              <article key={a.title} className="rounded-[22px] border border-white/12 bg-white/[.04] p-6 transition hover:border-[#ffc531]/50">
                <div className="flex items-start justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--accent)] text-[#181100]"><a.icon size={22} /></span><span className="text-sm font-bold text-white/30">{a.n}</span></div>
                <h3 className="mt-6 text-xl">{a.title}</h3>
                <p className="mt-2 leading-relaxed text-[#b9c1d8]">{a.benefit}</p>
              </article>
            ))}
            <button onClick={scrollToBooking} className="flex min-h-[180px] flex-col justify-between rounded-[22px] bg-[var(--accent)] p-6 text-left text-[#181100] hover:brightness-105">
              <span className="text-2xl font-bold leading-tight">Book the audit. Keep the fix plan.</span>
              <span className="mt-6 inline-flex items-center gap-2 font-bold">Book free audit <ArrowUpRight size={20} /></span>
            </button>
          </div>
        </section>

        {/* INCLUDED + PRICING */}
        <section id="included" className="bg-[var(--paper)] py-16 text-[#0b1226] sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_.92fr]">
            <div>
              <h2 className="text-[clamp(2rem,5vw,3.5rem)]">What’s included in the $2,000 build</h2>
              <div className="mt-8 space-y-1">
                {included.map((item) => <p key={item} className="flex gap-3 border-b border-[#0b1226]/10 py-3.5 font-medium [overflow-wrap:anywhere]"><Check className="check mt-0.5 shrink-0" size={20} />{item}</p>)}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#071126] px-4 py-2 text-sm font-bold text-white"><Timer size={16} /> Timeline: 7 days</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold"><Video size={16} /> 10-min Loom training</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold"><ShieldCheck size={16} /> 7 days support</span>
              </div>
            </div>
            <aside id="pricing" className="h-fit rounded-[28px] bg-[#071126] p-6 text-white shadow-2xl sm:p-8 lg:sticky lg:top-28">
              <p className="text-sm font-bold uppercase tracking-widest text-[#ffc531]">One-time build</p>
              <p className="mt-4 text-6xl font-bold">$2,000</p>
              <p className="mt-2 text-[#b9c1d8]">Setup, done in 7 days.</p>
              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex gap-2"><Check className="shrink-0 text-[#8ef0c1]" size={18} /> Onboarding map + portal + templates</li>
                <li className="flex gap-2"><Check className="shrink-0 text-[#8ef0c1]" size={18} /> All 5 automations wired to your tools</li>
                <li className="flex gap-2"><Check className="shrink-0 text-[#8ef0c1]" size={18} /> Training video + 7 days support</li>
              </ul>
              <button onClick={scrollToBooking} className="mt-7 w-full rounded-full bg-[var(--accent)] py-3.5 font-bold text-[#181100] hover:brightness-105">Book a Free Onboarding Audit</button>
              <p className="mt-4 text-center text-xs leading-relaxed text-[#b9c1d8]">Tool subscriptions not included (Notion, Slack, Zapier/Make, etc.)</p>
            </aside>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <h2 className="max-w-2xl text-[clamp(2rem,5vw,3.5rem)]">How it works</h2>
          <div className="mt-10 grid gap-3 md:grid-cols-3">
            {steps.map((s) => <div key={s.title} className="rounded-[22px] border border-white/12 bg-white/[.04] p-6"><p className="text-5xl font-bold text-[var(--accent)]">{s.n}</p><h3 className="mt-6 text-2xl">{s.title}</h3><p className="mt-2 leading-relaxed text-[#b9c1d8]">{s.text}</p></div>)}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-white/10">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
            <h2 className="text-[clamp(2rem,5vw,3rem)]">Questions, answered</h2>
            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {faqs.map((f, i) => (
                <div key={f.q}>
                  <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i} className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-bold hover:text-[var(--accent)]">
                    <span className="[overflow-wrap:anywhere]">{f.q}</span><ChevronDown size={20} className={`shrink-0 transition ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && <p className="pb-6 pr-8 leading-relaxed text-[#b9c1d8]">{f.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BOOKING */}
        <section id="booking" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-4 sm:px-6">
          <div className={`grid overflow-hidden rounded-[28px] bg-[var(--accent)] text-[#181100] transition lg:grid-cols-[.9fr_1.1fr] ${bookingFocus ? "ring-4 ring-white/90 ring-offset-4 ring-offset-[#071126]" : ""}`}>
            <div className="p-6 sm:p-10">
              <p className="text-sm font-bold uppercase tracking-widest">Free onboarding audit</p>
              <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)]">Find the leak in your onboarding.</h2>
              <p className="mt-4 max-w-md leading-relaxed text-[#3d2f00]">30 minutes. We’ll map where clients stall and give you a 1-page fix plan — yours to keep, even if we never work together.</p>
              <div className="mt-8 space-y-3 text-sm font-bold">
                <p className="flex items-center gap-2"><Clock3 size={18} /> 30 min</p>
                <p className="flex items-center gap-2"><Layers size={18} /> 1-page fix plan included</p>
                <p className="flex items-center gap-2"><MessageSquare size={18} /> No pressure, no obligation</p>
              </div>
            </div>
            <div className="bg-white p-6 text-[#0b1226] sm:p-8">
              <div className="flex h-full flex-col justify-center">
                  <h3 className="text-2xl">Book your free audit</h3>
                  <p className="mt-2 leading-relaxed text-[#5b657d]">Pick a time on Calendly — 30 minutes, no pressure. You keep the 1-page fix plan even if we never work together.</p>
                  <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#071126] px-6 py-3.5 font-bold text-white hover:brightness-110">Open Calendly — Book 30 min <ArrowUpRight size={18} /></a>
                  <p className="mt-4 text-sm text-[#5b657d]">Prefer email? Just tell us your agency + how many new clients/month and we will send a booking link.</p>
                  <p className="mt-3 text-xs text-[#5b657d]">Replace CALENDLY_URL at the top of App.tsx with your real link before deploying.</p>
                </div>
            </div>
          </div>
        </section>

        <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 pt-10 text-sm text-[#b9c1d8] sm:px-6">
          <p className="font-bold text-white">Onboarding Autopilot</p>
          <p>Proposal → Contract → Payment → Intake → Kickoff, automatically.</p>
        </footer>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#071126]/98 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <p className="text-sm"><span className="font-bold text-white">Get 4–6 hours back per client.</span> <span className="hidden text-[#b9c1d8] sm:inline">$2,000 • Built in 7 days</span></p>
          <button onClick={scrollToBooking} className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[#181100] hover:brightness-105">Book a Free Onboarding Audit <ArrowRight size={16} /></button>
        </div>
      </div>
    </div>
  );
}
