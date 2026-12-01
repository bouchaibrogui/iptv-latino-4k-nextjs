import Link from 'next/link';
import CtaPair from '@/components/CtaPair';
export function FreeTrialCta({ title = 'Empieza tu prueba gratis de 24 horas' }: { title?: string }) {
  return (
    <div className="my-8 rounded-[1.5rem] border-l-4 border-coral bg-[#fff1e6] p-6 text-center sm:p-8">
      <h2 className="font-display text-2xl font-black tracking-tight text-fiesta-deep">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-slate-600">Sin datos de tarjeta. Prueba todos los canales, todos los deportes y todas las películas en tu propio televisor primero.</p>
      <CtaPair buyLabel="COMPRAR — SUSCRIBIRME" trialLabel="EMPEZAR MI PRUEBA GRATIS DE 24 HORAS" className="mx-auto mt-5 max-w-sm" />
      <p className="mt-4 text-sm text-slate-500">O mira <Link href="/plans" className="font-bold text-brand-dark">todos los planes y precios</Link> primero.</p>
    </div>
  );
}
export function PricingTableMini() {
  return (
    <div className="my-8 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead><tr className="bg-[#fff1e6] text-left text-brand-dark"><th className="border border-slate-200 p-3">Plan</th><th className="border border-slate-200 p-3">Canales</th><th className="border border-slate-200 p-3">VOD</th><th className="border border-slate-200 p-3">Calidad</th><th className="border border-slate-200 p-3">Precio</th></tr></thead>
        <tbody>
          <tr><td className="border border-slate-200 p-3 font-bold text-slate-900">Basic — 12 meses</td><td className="border border-slate-200 p-3">10,000+</td><td className="border border-slate-200 p-3">80,000</td><td className="border border-slate-200 p-3">HD / FHD</td><td className="border border-slate-200 p-3">{'$'}59.99</td></tr>
          <tr><td className="border border-slate-200 p-3 font-bold text-slate-900">Premium — 12 meses</td><td className="border border-slate-200 p-3">57,000+</td><td className="border border-slate-200 p-3">185,000</td><td className="border border-slate-200 p-3">HD / FHD / 4K / 8K</td><td className="border border-slate-200 p-3">{'$'}99.99</td></tr>
        </tbody>
      </table>
      <p className="mt-2 text-sm text-slate-500">Basic desde {'$'}14.99 al mes, Premium desde {'$'}19.99 al mes. Premium con varios dispositivos: 2 dispositivos {'$'}159.99, 3 dispositivos {'$'}224.99, 4 dispositivos {'$'}269.99 al año.</p>
    </div>
  );
}
export function StartGuide() {
  const steps = [
    { n: '1', t: 'Empieza tu prueba gratis', d: 'Escríbenos por WhatsApp: la activación tarda pocos minutos y no pide datos de tarjeta.' },
    { n: '2', t: 'Instala tu aplicación', d: 'Firestick: IBO Pro Player con Downloader (pregunta por WhatsApp por el código actual). Smart TV, Android, iOS y más: mira la página de instalación.' },
    { n: '3', t: 'Ve todo', d: 'Inicia sesión con los datos que te enviamos y disfruta de más de 57,000 canales y 185,000 películas y series.' },
  ];
  return (
    <section aria-label="Cómo empezar" className="my-8">
      <h2 className="text-2xl text-slate-900">Empieza en 3 pasos</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {steps.map((s) => (<div key={s.n} className="card p-4"><p className="font-display text-3xl font-black grad-text">{s.n}</p><h3 className="mt-1 text-base text-slate-900">{s.t}</h3><p className="mt-1 text-sm text-slate-500">{s.d}</p></div>))}
      </div>
    </section>
  );
}
