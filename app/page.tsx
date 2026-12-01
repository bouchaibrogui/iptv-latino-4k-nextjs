import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair, { BoltMark } from '@/components/CtaPair';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';
export const metadata: Metadata = {
  title: { absolute: 'IPTV Latino 4K | 57,000+ canales en español en 4K' },
  description: 'IPTV en español en 4K: más de 57,000 canales en directo, 185,000 películas y 49,000 series. Telemundo, Univision, TUDN, fútbol latino, novelas y cine en español. Prueba gratis.',
  alternates: { canonical: 'https://iptv-latino-4k.com/', languages: { es: 'https://iptv-latino-4k.com/' } },
};
const digitalDelivery = { '@type': 'OfferShippingDetails', shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' }, shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' }, deliveryTime: { '@type': 'ShippingDeliveryTime', handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' }, transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' } } };
const productJsonLd = { '@context': 'https://schema.org', '@type': 'Product', name: 'IPTV Latino 4K — Suscripción Premium de IPTV en español', description: 'Suscripción Premium de IPTV en español con más de 57,000 canales, 185,000 películas y 49,000 series en 4K y 8K.', image: 'https://iptv-latino-4k.com/hero-iptv-latino-4k.jpg', brand: { '@type': 'Brand', name: 'IPTV Latino 4K' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 mes', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 meses', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 mes', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 meses', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
  ] };
const homeBreadcrumbJsonLd = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://iptv-latino-4k.com/' }] };
const faqJsonLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
const organizationJsonLd = { '@context': 'https://schema.org', '@type': 'Organization', name: 'IPTV Latino 4K', url: 'https://iptv-latino-4k.com/', logo: 'https://iptv-latino-4k.com/logo-iptv-latino-4k.svg', description: 'Suscripción de IPTV en español: más de 57,000 canales en directo, 185,000 películas y 49,000 series en 4K y 8K, con prueba gratis de 24 horas.', email: 'info@iptv-latino-4k.com', contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: 'info@iptv-latino-4k.com', availableLanguage: ['Spanish'] } };
const TONIGHT = [
  { time: '7:00 PM', ch: 'TUDN', show: 'Liga MX — partido de la jornada' },
  { time: '8:00 PM', ch: 'Telemundo', show: 'Noticias y novela de la noche' },
  { time: '8:30 PM', ch: 'Univision', show: 'Novela estelar en español' },
  { time: '9:00 PM', ch: 'ESPN Deportes', show: 'Fútbol en directo en español' },
];
const CHANNEL_GROUPS: { title: string; channels: string[] }[] = [
  { title: 'Canales latinos', channels: ['Telemundo', 'Univision', 'UniMás', 'TUDN', 'Las Estrellas', 'Azteca Uno', 'Galavisión', 'Discovery en Español'] },
  { title: 'Deportes en español', channels: ['TUDN', 'ESPN Deportes', 'beIN Sports en Español', 'Fox Deportes', 'ESPN'] },
  { title: 'Cine y series', channels: ['HBO Latino', 'Cine Latino', 'De Película', 'TNT Series', 'Warner Channel', 'Sony Channel', 'AXN', 'HBO'] },
  { title: 'Novelas y entretenimiento', channels: ['Las Estrellas', 'Univision', 'Telemundo', 'UniMás', 'Galavisión', 'Discovery en Español'] },
];
const WHY_US = [
  ['01', 'Fútbol latino en directo', 'Liga MX, LaLiga, Champions y Copa Libertadores con narración en español, incluidos en Premium sin pagar extra por partido.'],
  ['02', 'Novelas y cine en español', 'Las novelas del momento, series latinas y cine en español, con estrenos y clásicos en 4K cuando tu televisor lo permite.'],
  ['03', '4K de verdad en casa', 'Premium en HD, Full HD, 4K y 8K en Firestick 4K Max, Apple TV 4K, Nvidia Shield y Smart TV.'],
];
const TRUST_ITEMS = [
  ['Sin datos de tarjeta', 'Empieza la prueba gratis sin dar ningún dato de pago.'],
  ['Prueba gratis de 24 horas', 'Prueba el servicio real antes de pagar: si no te convence, no pagas nada.'],
  ['Ayuda por WhatsApp', 'Te ayudamos por WhatsApp con la instalación y con cualquier duda, en español.'],
  ['Cancela cuando quieras', 'Sin permanencia. Tu plan termina cuando tú lo dices.'],
];
export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd, homeBreadcrumbJsonLd]} />
      {/* HERO Fiesta — dos columnas, degradado cálido animado */}
      <section className="warm-hero relative overflow-hidden text-white">
        <Particles />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-sun-light sm:text-sm">Más de 185,000+ contenidos en español</p>
            <h1 className="mt-4 font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">Tu televisión latina, <span className="text-sun">en 4K</span> y en español</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-rose-100">Más de 57,000 canales en directo, 185,000 películas y 49,000 series en HD, Full HD, 4K y 8K, en todos tus dispositivos. Telemundo, Univision, TUDN, ESPN Deportes, fútbol latino, novelas y cine en español en una sola suscripción. Prueba antes de pagar: míralo todo gratis durante 24 horas, sin datos de tarjeta. ¿Te preocupa pagar antes de ver la calidad? No tienes que hacerlo: prueba el servicio real, mira los canales y la imagen con tus propios ojos, y paga solo cuando estés 100% convencido. Sin riesgo, sin tarjeta, sin presión.</p>
            <CtaPair dark buyLabel="COMPRAR" trialLabel="EMPEZAR MI PRUEBA GRATIS DE 24 HORAS" className="mt-8 max-w-sm" />
            <p className="mt-4 text-sm text-rose-200">✓ Sin datos de tarjeta &nbsp;•&nbsp; ✓ Prueba gratis de 24 horas &nbsp;•&nbsp; ✓ Cancela cuando quieras</p>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl ring-4 ring-white/20"><Image src="/hero-iptv-latino-4k.jpg" alt="IPTV Latino 4K: televisión latina en 4K en casa" width={1600} height={900} className="kenburns h-64 w-full object-cover sm:h-80 lg:h-96" priority /></div>
            <div className="mt-4 rounded-[1.5rem] border border-white/20 bg-white/10 p-4 backdrop-blur">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-sun">Esta noche en la tele</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">{TONIGHT.map((t) => (<div key={t.ch + t.time} className="rounded-xl bg-white/10 px-4 py-3"><p className="font-display text-base font-black text-sun">{t.time} — {t.ch}</p><p className="text-sm text-rose-100">{t.show}</p></div>))}</div>
            </div>
          </div>
        </div>
      </section>
      {/* NOVELA / DEPORTES — tarjetas cálidas */}
      <section className="mx-auto max-w-7xl px-4 py-14" aria-label="Qué ver">
        <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">Para la casa latina</p>
        <h2 className="mt-2 text-center font-display text-4xl font-black tracking-tight text-fiesta-deep">Novelas, fútbol y cine en español</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Lo que de verdad se ve en casa: la novela de la noche, el partido con narración en español y una película para toda la familia.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[{ t: 'Novelas en español', d: 'Las novelas estelares de Univision, Telemundo y Las Estrellas, capítulo a capítulo, en directo y en VOD.', l: '/blog/iptv-novelas-4k' }, { t: 'Fútbol latino en 4K', d: 'Liga MX, LaLiga, Champions y Libertadores con narración en español, en directo y sin cortes.', l: '/blog/iptv-futbol-latino-4k' }, { t: 'Cine y series latinas', d: 'Cine en español, series latinas y estrenos en 4K, para ver cuando quieras, en cualquier dispositivo.', l: '/blog/iptv-latino-4k-series-y-peliculas' }].map((c) => (
            <article key={c.t} className="card p-6"><h3 className="font-display text-xl font-black text-fiesta-deep">{c.t}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{c.d}</p><Link href={c.l} className="mt-4 inline-block text-sm font-bold text-brand-dark">Leer la guía →</Link></article>
          ))}
        </div>
      </section>
      {/* STATS */}
      <section className="border-y border-fiesta/10 bg-white" aria-label="Estadísticas del servicio">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-rose-100 lg:grid-cols-4">
          <Counter bare value={57000} suffix="+" label="Canales en directo" />
          <Counter bare value={185000} suffix="+" label="Películas y series" />
          <Counter bare value={49000} suffix="+" label="Series en la biblioteca" />
          <Counter bare value={24} suffix=" h" label="Prueba gratis" />
        </div>
      </section>
      {/* PRICING */}
      <section className="bg-[#fff1e6]">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">Nuestros planes de IPTV</p>
          <h2 className="mt-2 text-center font-display text-4xl font-black tracking-tight text-fiesta-deep">Planes claros, <span className="grad-text">sin sorpresas</span></h2>
          <p className="mt-2 text-center text-slate-500">Elige un plan: cada botón de compra abre WhatsApp para activarlo al momento.</p>
          <div className="mt-10"><PricingSection /></div>
        </div>
      </section>
      {/* CHANNELS */}
      <section className="mx-auto max-w-7xl px-4 py-16" aria-label="Canales">
        <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">Qué puedes ver</p>
        <h2 className="mt-2 text-center font-display text-4xl font-black tracking-tight text-fiesta-deep">Todos los canales que importan</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Canales latinos, deportes en español, cine, novelas y series: todo en una sola suscripción.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CHANNEL_GROUPS.map((g) => (
            <div key={g.title} className="card p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-black tracking-wide text-fiesta-deep"><BoltMark className="h-5 w-5 text-coral" />{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">{g.channels.filter((c) => CHANNELS.includes(c)).map((c) => (<li key={c} className="rounded-full bg-[#fff1e6] px-3 py-1.5 text-sm font-bold text-fiesta-deep">{c}</li>))}</ul>
            </div>
          ))}
        </div>
      </section>
      {/* WHY US */}
      <section className="border-y border-fiesta/10 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="text-center font-display text-4xl font-black tracking-tight text-fiesta-deep">Por qué IPTV Latino 4K</h2>
          <div className="mt-10">{WHY_US.map(([n, t, d], i) => (<div key={t} className={`flex gap-5 border-t border-rose-100 py-8 first:border-t-0 first:pt-0 last:pb-0 ${i % 2 === 1 ? 'sm:flex-row-reverse sm:text-right' : ''}`}><p className="font-display text-5xl font-black grad-text">{n}</p><div><h3 className="font-display text-xl font-black tracking-tight text-fiesta-deep">{t}</h3><p className="mt-2 max-w-2xl leading-relaxed text-slate-500">{d}</p></div></div>))}</div>
        </div>
      </section>
      {/* TRUST */}
      <section className="warm-hero text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-sun">Prueba antes de pagar</p>
          <h2 className="mx-auto mt-2 max-w-3xl font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl">Pruébalo gratis. No pagues nada. Prueba gratis 24 horas y convéncete al 100%: solo entonces suscríbete.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-rose-100">Consigue una prueba completamente gratis de 24 horas: todos los canales, todas las películas, todos los partidos. Sin datos de tarjeta.</p>
          <div className="mx-auto mt-10 grid max-w-5xl gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">{TRUST_ITEMS.map(([t, d]) => (<div key={t} className="border-l-2 border-sun/60 pl-4"><h3 className="font-display text-base font-black tracking-wide text-white">{t}</h3><p className="mt-1.5 text-sm leading-relaxed text-rose-200">{d}</p></div>))}</div>
          <CtaPair dark buyLabel="COMPRAR" trialLabel="EMPEZAR MI PRUEBA GRATIS" className="mx-auto mt-10 max-w-sm" />
        </div>
      </section>
      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center font-display text-4xl font-black tracking-tight text-fiesta-deep">Preguntas frecuentes</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">{HOME_FAQ.map((f) => (<details key={f.q} className="card p-5"><summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary><p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p></details>))}</div>
      </section>
      {/* LATEST GUIDES — 3-col grid */}
      <section className="border-t border-fiesta/10 bg-[#fff1e6]">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">Guías de IPTV en español</p>
          <h2 className="mt-2 text-center font-display text-4xl font-black tracking-tight text-fiesta-deep">Últimas guías en español</h2>
          <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guías de IPTV latino en 4K: canales, deportes, novelas, instalación y precios.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{featured.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
          <p className="mt-8 text-center"><Link href="/blog" className="font-display font-black tracking-wide text-brand-dark">Ver todas las guías →</Link></p>
        </div>
      </section>
      {/* CLOSING */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center">
        <BoltMark className="mx-auto h-9 w-9 text-coral" />
        <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-fiesta-deep">¿Listo para ver esta noche?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-500">Compra ahora y actívate en minutos, o prueba todo gratis durante 24 horas primero. Sin datos de tarjeta para la prueba.</p>
        <CtaPair buyLabel="COMPRAR" trialLabel="EMPEZAR MI PRUEBA GRATIS DE 24 HORAS" className="mx-auto mt-6 max-w-sm" />
      </section>
    </>
  );
}
