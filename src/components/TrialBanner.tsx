import CtaPair, { BoltMark } from '@/components/CtaPair';
export default function TrialBanner({ title = 'Prueba antes de pagar', text = 'Consigue 24 horas gratis: todos los canales, todas las películas, todos los partidos. Sin tarjeta, sin riesgo, sin presión: míralo con tus propios ojos primero y paga solo cuando estés 100% convencido.' }: { title?: string; text?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Prueba gratis">
      <div className="warm-hero rounded-[2rem] p-8 text-center text-white sm:p-10">
        <BoltMark className="mx-auto h-9 w-9 text-sun" />
        <p className="mt-3 text-sm font-black uppercase tracking-[0.25em] text-sun">Prueba antes de pagar</p>
        <h2 className="mt-2 font-display text-3xl font-black tracking-tight">{title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-rose-100">{text}</p>
        <CtaPair dark buyLabel="COMPRAR — SUSCRIBIRME" trialLabel="EMPEZAR MI PRUEBA GRATIS DE 24 HORAS — SIN TARJETA" className="mx-auto mt-6 max-w-sm" />
        <p className="mt-4 text-xs text-rose-200">✓ Sin datos de tarjeta &nbsp;•&nbsp; ✓ Prueba gratis de 24 horas &nbsp;•&nbsp; ✓ Cancela cuando quieras</p>
        <p className="mt-2 text-xs text-rose-200">¿Prefieres mirar primero? <a href="/plans" className="font-bold text-sun">Ver todos los planes y precios</a>: todos los planes incluyen la prueba gratis.</p>
      </div>
    </section>
  );
}
