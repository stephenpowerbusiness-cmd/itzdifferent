import { ExternalLink, Zap, Check, Eye, Lock, Rocket } from 'lucide-react';
import { BLUEPRINTS, PACKAGES } from '@/data/storefront';
import LeadIntakeForm from '@/components/LeadIntakeForm';

type Blueprint = (typeof BLUEPRINTS)[number];
type PackageItem = (typeof PACKAGES)[number];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Broadcast Ticker */}
      <div className="bg-slate-950 text-white text-xs font-semibold tracking-wide py-2 px-4 border-b border-amber-500/40">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            BRISBANE STUDIO • JAN 2027 LAUNCH SLOTS OPEN
          </span>
          <span className="text-amber-400">FOUNDING 5 OFFER: $0 UPFRONT — INSPECT YOUR LIVE MVP BEFORE YOU PAY</span>
        </div>
      </div>

      {/* Header */}
      <header className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-red-600 text-white font-black px-2 py-0.5 rounded text-sm">ITZ</span>
            <span className="font-extrabold text-xl tracking-tight">DIFFERENT</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300 font-medium">
            <a href="#blueprints" className="hover:text-white">Live Blueprints</a>
            <a href="#how-it-works" className="hover:text-white">$0 Upfront Model</a>
            <a href="#pricing" className="hover:text-white">Fixed Pricing</a>
          </nav>
          <a href="#start" className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs md:text-sm px-4 py-2 rounded-lg">
            Start Free Preview
          </a>
        </div>

        {/* Hero */}
        <div className="max-w-6xl mx-auto px-4 py-14 md:py-20 grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 bg-slate-800 border border-slate-700 text-amber-400 text-xs font-bold px-3 py-1 rounded-full">
              <Zap className="w-3.5 h-3.5" /> 100% BRISBANE-BUILT • ZERO OFFSHORE HANDOVERS
            </span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
              Stop Paying Agencies Upfront for Promises. <span className="text-amber-400">Inspect Your Live Site First.</span>
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              We build fast, production-ready Next.js websites, AI tools, and media platforms in days—not months. Test your working Phase 1 MVP on a live staging link before spending a cent.
            </p>
          </div>
          <div id="start" className="md:col-span-5">
            <LeadIntakeForm />
          </div>
        </div>
      </header>

      {/* Live Blueprints */}
      <section id="blueprints" className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">Proven Production Code</span>
          <h2 className="text-3xl font-black text-slate-900 mt-1">4 Live Blueprints Ready to Brand &amp; Deploy</h2>
          <p className="text-slate-600 mt-2">Click any live build below to test the exact speed and architecture we deploy for clients.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {BLUEPRINTS.map((bp: Blueprint) => (
            <div key={bp.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-extrabold text-red-600 tracking-wide">{bp.tag}</span>
                  <span className="text-xs font-bold bg-slate-100 text-slate-800 px-2.5 py-1 rounded">{bp.turnaround}</span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">{bp.title}</h3>
                <p className="text-xs text-slate-500 mt-1">Ideal for: {bp.idealFor}</p>
                <ul className="mt-4 space-y-2">
                  {bp.features.map((feat: string) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">Live Proof: <strong className="text-slate-900">{bp.proofName}</strong></span>
                <a href={bp.proofUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 hover:text-red-600">
                  Inspect Live Site <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How $0 Upfront Works */}
      <section id="how-it-works" className="bg-white border-y border-slate-200 py-14">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <Rocket className="w-7 h-7 text-red-600" />
            <h3 className="font-extrabold text-lg">1. We Build Your Staging MVP</h3>
            <p className="text-sm text-slate-600">Submit your brief. For our Founding 5 clients, we build your Phase 1 version on a private staging URL at zero upfront cost.</p>
          </div>
          <div className="space-y-2">
            <Eye className="w-7 h-7 text-amber-500" />
            <h3 className="font-extrabold text-lg">2. Click &amp; Test on Your Phone</h3>
            <p className="text-sm text-slate-600">Inspect the live design, speed, and mobile flow yourself before paying an invoice.</p>
          </div>
          <div className="space-y-2">
            <Lock className="w-7 h-7 text-emerald-600" />
            <h3 className="font-extrabold text-lg">3. Pay &amp; Take Full Ownership</h3>
            <p className="text-sm text-slate-600">Once approved and paid, we connect your `.com.au` domain and hand over full repository and cloud ownership.</p>
          </div>
        </div>
      </section>

      {/* Fixed Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-black text-slate-900 mb-8">Transparent, Fixed-Price Packages</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {PACKAGES.map((pkg: PackageItem) => (
            <div key={pkg.name} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-extrabold text-amber-600">{pkg.badge} • {pkg.turnaround}</span>
                <h3 className="text-xl font-extrabold mt-1">{pkg.name}</h3>
                <div className="text-3xl font-black text-slate-900 my-3">{pkg.price} <span className="text-xs font-normal text-slate-500">AUD</span></div>
                <p className="text-sm text-slate-600 mb-4">{pkg.summary}</p>
                <ul className="space-y-2">
                  {pkg.bullets.map((b: string) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a href="#start" className="mt-6 block text-center bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm py-2.5 rounded-lg">
                Request {pkg.name}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-8 px-4 border-t border-slate-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 Itz Different • Brisbane, QLD, Australia • hello@itzdifferent.com.au</p>
          <p>Next.js • Supabase • Vercel • Cloudflare Production Engineering</p>
        </div>
      </footer>
    </div>
  );
}
