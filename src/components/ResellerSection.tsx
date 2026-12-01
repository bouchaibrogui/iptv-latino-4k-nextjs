'use client';
import { useState } from 'react';
import { TRIAL_LINK, waLink } from '@/lib/site';
import { BoltMark } from '@/components/CtaPair';
const RESELLER = {
  Basic: [ { credits: 12, months: '12 meses', price: 20 }, { credits: 120, months: '120 meses', price: 200 }, { credits: 240, months: '240 meses', price: 400 } ],
  Premium: [ { credits: 12, months: '12 meses', price: 40 }, { credits: 120, months: '120 meses', price: 400 }, { credits: 240, months: '240 meses', price: 800 } ],
};
const PREMIUM_FEATURES = ['Calidad Full HD / 4K', '57,000+ canales', '185,000+ películas y 49,000+ series', 'Todos los deportes', 'Servidores prioritarios anti-congelamiento', 'Sistema de marca blanca para sub-revendedores', 'Ayuda prioritaria por WhatsApp'];
export default function ResellerSection() {
  const [premium, setPremium] = useState(true);
  const packsGrid = (isPremium: boolean) => {
    const tier = isPremium ? 'Premium' : 'Basic';
    const packs = isPremium ? RESELLER.Premium : RESELLER.Basic;
    return (
      <div className="grid gap-5 md:grid-cols-3">
        {packs.map((p) => (
          <article key={`${tier}-${p.credits}`} className="flex flex-col overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm">
            <div className={`px-5 py-3 text-center ${isPremium ? 'bg-coral text-white' : 'bg-fiesta-deep text-white'}`}><p className="font-display text-xs font-black uppercase tracking-widest">Revendedor {tier}</p></div>
            <div className="flex flex-1 flex-col p-6 text-center">
              <p className="font-display text-4xl font-black text-fiesta-deep">{p.credits} créditos</p>
              <p className="mt-1 text-slate-600">= {p.months}</p>
              <p className="mt-3 font-display text-4xl font-black grad-text">${p.price}</p>
              <div className="mt-6 flex flex-col gap-2.5">
                <a href={waLink('hola iptv-latino-4k.com, quiero pedir ' + p.credits + ' créditos de revendedor ' + tier + ' ($' + p.price + ').')} className="btn-buy flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold"><BoltMark />PEDIR {p.credits} CRÉDITOS</a>
                <a href={TRIAL_LINK} className="rounded-full border-2 border-fiesta/25 bg-white px-4 py-3 text-sm font-bold text-fiesta-deep hover:border-fiesta">PROBAR GRATIS 24 HORAS</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    );
  };
  return (
    <>
      <div className="mb-8 flex items-center justify-center gap-2">
        <button onClick={() => setPremium(false)} className={`rounded-full px-6 py-2.5 font-display text-sm font-black tracking-wider ${!premium ? 'bg-fiesta-deep text-white' : 'border-2 border-fiesta/15 text-slate-600'}`} aria-pressed={!premium}>Basic</button>
        <button onClick={() => setPremium(true)} className={`flex items-center gap-1.5 rounded-full px-6 py-2.5 font-display text-sm font-black tracking-wider ${premium ? 'btn-buy' : 'border-2 border-fiesta/15 text-slate-600'}`} aria-pressed={premium}><BoltMark className="h-4 w-4" />Premium</button>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>{packsGrid(true)}</div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>{packsGrid(false)}</div>
      <p className="mt-4 text-center text-sm text-slate-500">Pedido mínimo: 120 créditos en cualquiera de los dos paneles. 1 crédito = 1 mes = 1 dispositivo.</p>
      {premium && (
        <section className="mx-auto mt-10 max-w-3xl">
          <h2 className="text-center text-2xl text-slate-900">Ventajas del panel Premium</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">{PREMIUM_FEATURES.map((f) => (<li key={f} className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700"><BoltMark className="h-4 w-4 shrink-0 text-coral" />{f}</li>))}</ul>
        </section>
      )}
    </>
  );
}
