'use client';
import { useState } from 'react';
import { BASIC_FEATURES, BASIC_PLANS, PREMIUM_FEATURES, PREMIUM_PLANS, TRIAL_LINK, planBuyMessage, waLink } from '@/lib/site';
import { BoltMark } from '@/components/CtaPair';
function planBadge(name: string): string | undefined {
  if (name === '3 meses') return 'Ahorra 17%';
  if (name === '6 meses') return 'Mejor valor';
  if (name === '12 meses') return 'MÁS POPULAR';
  return undefined;
}
function PlanCard({ tier, name, price, perMonth, baseMonthly, features, badge }: { tier: 'Basic' | 'Premium'; name: string; price: number; perMonth?: string; baseMonthly: string; features: string[]; badge?: string }) {
  const [whole, cents] = price.toFixed(2).split('.');
  const popular = badge === 'MÁS POPULAR';
  const buyHref = waLink(planBuyMessage(tier, name, price));
  return (
    <article className={`flex flex-col overflow-hidden rounded-[1.5rem] border bg-white shadow-sm ${popular ? 'border-coral ring-2 ring-coral/40' : 'border-slate-200'}`}>
      <div className={`flex items-center justify-between px-5 py-3 ${popular ? 'bg-coral text-white' : 'bg-fiesta-deep text-white'}`}>
        <h3 className="font-display text-base font-black tracking-wide">{tier} — {name}</h3>
        {badge && (<span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-black ${popular ? 'bg-white text-brand-dark' : 'bg-white/15 text-white'}`}><BoltMark className="h-3 w-3" />{badge}</span>)}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {perMonth && <p className="text-xs text-slate-500">{perMonth} (en lugar de {'$'}{baseMonthly}/mes)</p>}
        <p className="mt-2 flex items-start text-fiesta-deep"><span className="mt-2 text-lg font-bold">$</span><span className="font-display text-5xl font-black leading-none">{whole}</span><span className="mt-2 text-lg font-bold">.{cents}</span></p>
        <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-600">{features.map((f) => (<li key={f} className="flex gap-2"><BoltMark className="mt-0.5 h-4 w-4 shrink-0 text-coral" /><span>{f}</span></li>))}</ul>
        <div className="mt-6 flex flex-col gap-2.5">
          <a href={buyHref} className="btn-buy flex items-center justify-center gap-2 px-4 py-3 text-center text-sm font-bold"><BoltMark />COMPRAR — SUSCRIBIRME</a>
          <a href={TRIAL_LINK} className="rounded-full border-2 border-fiesta/25 bg-white px-4 py-3 text-center text-sm font-bold text-fiesta-deep hover:border-fiesta">EMPEZAR PRUEBA GRATIS — 24 H GRATIS</a>
        </div>
        <p className="mt-3 text-center text-xs text-slate-500">Prueba: acceso Premium completo, sin tarjeta. Paga solo si te convence.</p>
      </div>
    </article>
  );
}
export default function PricingSection() {
  const [premium, setPremium] = useState(true);
  const tierGrid = (isPremium: boolean) => {
    const plans = isPremium ? PREMIUM_PLANS : BASIC_PLANS;
    const features = isPremium ? PREMIUM_FEATURES : BASIC_FEATURES;
    const tier = isPremium ? 'Premium' : 'Basic';
    const baseMonthly = isPremium ? '19.99' : '14.99';
    return (<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{plans.map((p) => (<PlanCard key={`${tier}-${p.name}`} tier={tier} name={p.name} price={p.price} perMonth={p.perMonth} baseMonthly={baseMonthly} features={features} badge={planBadge(p.name)} />))}</div>);
  };
  return (
    <section aria-label="Planes de precios">
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-full border-2 border-fiesta/15 bg-white p-1 shadow-sm">
          <button onClick={() => setPremium(false)} className={`rounded-full px-6 py-2.5 font-display text-sm font-black tracking-wider ${!premium ? 'bg-fiesta-deep text-white' : 'text-slate-600'}`} aria-pressed={!premium}>Basic</button>
          <button onClick={() => setPremium(true)} className={`flex items-center gap-1.5 rounded-full px-6 py-2.5 font-display text-sm font-black tracking-wider ${premium ? 'btn-buy' : 'text-slate-600'}`} aria-pressed={premium}><BoltMark className="h-4 w-4" />Premium</button>
        </div>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>{tierGrid(true)}</div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>{tierGrid(false)}</div>
    </section>
  );
}
