'use client';

import { useState } from 'react';
import { CheckCircle2, ShieldCheck, ArrowRight, Mail } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { BLUEPRINTS, PACKAGES } from '@/data/storefront';

export default function LeadIntakeForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState({
    full_name: '',
    business_name: '',
    abn: '',
    email: '',
    phone: '',
    blueprint_choice: BLUEPRINTS[0].title,
    package_tier: PACKAGES[0].name,
    project_brief: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    if (supabase) {
      const { error } = await supabase.from('agency_leads').insert([form]);
      if (error) {
        setErrorMsg('Could not submit right now. Please email hello@itzdifferent.com.au.');
        setLoading(false);
        return;
      }
    }

    // Trigger instant studio notification & client auto-reply (non-blocking until Resend key is added)
    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    }).catch(() => {});

    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white border-2 border-emerald-600 rounded-xl p-8 text-center shadow-sm">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
        <h3 className="text-2xl font-extrabold text-slate-900">Founding 5 Spot Requested</h3>
        <p className="text-slate-600 mt-2 max-w-md mx-auto">
          We have received your brief for <strong>{form.business_name}</strong>. Watch your inbox (<strong>{form.email}</strong>)—we run 100% via email and will send your private staging link within 24–48 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">Founding 5 Launch Offer</span>
          <h3 className="text-xl font-extrabold text-slate-900">Claim Your $0 Upfront Staging Build</h3>
        </div>
        <ShieldCheck className="w-7 h-7 text-amber-500 shrink-0" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input required placeholder="Your Full Name *" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none" />
        <input required placeholder="Business / Brand Name *" value={form.business_name} onChange={(e) => setForm({ ...form, business_name: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none" />
        <input placeholder="Australian ABN (Optional)" value={form.abn} onChange={(e) => setForm({ ...form, abn: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none" />
        <input required type="email" placeholder="Work Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <select value={form.blueprint_choice} onChange={(e) => setForm({ ...form, blueprint_choice: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white">
          {BLUEPRINTS.map((bp) => <option key={bp.id} value={bp.title}>{bp.title}</option>)}
          <option value="Custom Ground-Up Build">Custom Ground-Up Build</option>
        </select>
        <select value={form.package_tier} onChange={(e) => setForm({ ...form, package_tier: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white">
          {PACKAGES.map((pkg) => <option key={pkg.name} value={pkg.name}>{pkg.name} ({pkg.price})</option>)}
        </select>
      </div>

      <textarea required rows={3} placeholder="Tell us in 2–3 sentences what your site needs to do..." value={form.project_brief} onChange={(e) => setForm({ ...form, project_brief: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none" />

      <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
        <Mail className="w-4 h-4 text-slate-900 shrink-0 mt-0.5" />
        <span>
          <strong className="text-slate-900">ZERO SALES CALLS:</strong> 100% email &amp; live staging link workflow. Inspect your working site via email before paying a cent.
        </span>
      </div>

      {errorMsg && <p className="text-xs font-semibold text-red-600">{errorMsg}</p>}

      <button type="submit" disabled={loading} className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-5 rounded-lg flex items-center justify-center gap-2 transition cursor-pointer">
        {loading ? 'Submitting Brief...' : 'Lock In Founding 5 Staging Build ($0 Upfront)'}
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
