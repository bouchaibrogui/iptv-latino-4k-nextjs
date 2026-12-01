import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import PricingSection from '@/components/PricingSection';
import TrialBanner from '@/components/TrialBanner';
import { BASIC_PLANS, HOME_FAQ, PREMIUM_PLANS } from '@/lib/site';
export const metadata: Metadata = {
  title: 'Planes y precios de IPTV en español',
  description: 'Precios de IPTV en español: Basic desde $14.99 al mes y Premium desde $19.99 al mes. 57,000+ canales, 185,000 películas y series, 4K/8K, deportes y novelas. Prueba gratis de 24 horas.',
  alternates: { canonical: 'https://iptv-latino-4k.com/plans', languages: { es: 'https://iptv-latino-4k.com/plans' } },
};

const faqJsonLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
const digitalDelivery = { '@type': 'OfferShippingDetails', shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' }, shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' }, deliveryTime: { '@type': 'ShippingDeliveryTime', handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' }, transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' } } };
const offerFor = (tier: 'Basic' | 'Premium', p: { name: string; months: string; price: number }) => ({ '@type': 'Offer', name: `${tier} ${p.name}`, price: p.price.toFixed(2), priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery });
const productJsonLd = { '@context': 'https://schema.org', '@type': 'Product', name: 'IPTV Latino 4K — Suscripción Premium de IPTV en español', description: 'Suscripción Premium de IPTV en español con más de 57,000 canales, 185,000 películas y 49,000 series en 4K y 8K.', image: 'https://iptv-latino-4k.com/hero-iptv-latino-4k.jpg', brand: { '@type': 'Brand', name: 'IPTV Latino 4K' }, offers: [...BASIC_PLANS.map((p) => offerFor('Basic', p)), ...PREMIUM_PLANS.map((p) => offerFor('Premium', p))] };
export default function PlansPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={[productJsonLd, faqJsonLd, breadcrumbJsonLd('Planes y precios', '/plans')]} />
      <h1 className="text-center font-display text-4xl font-black text-fiesta-deep">Planes y precios</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">Basic o Premium: cambia el interruptor y todos los precios se actualizan. Todos los planes incluyen una prueba gratis de 24 horas, sin datos de tarjeta, y ayuda por WhatsApp en español.</p>
      <div className="mt-10"><PricingSection /></div>
      <TrialBanner title="¿Todavía no lo tienes claro? Prueba antes de pagar" />
      <section className="mx-auto mt-14 max-w-4xl">
        <h2 className="text-2xl text-slate-900">Basic frente a Premium</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead><tr className="bg-[#fff1e6] text-left text-brand-dark"><th className="border border-slate-200 p-3">Función</th><th className="border border-slate-200 p-3">Basic</th><th className="border border-slate-200 p-3">Premium</th></tr></thead>
            <tbody className="text-slate-600">
              <tr><td className="border border-slate-200 p-3">Canales en directo</td><td className="border border-slate-200 p-3">10,000+</td><td className="border border-slate-200 p-3">57,000+</td></tr>
              <tr><td className="border border-slate-200 p-3">Películas y series (VOD)</td><td className="border border-slate-200 p-3">80,000</td><td className="border border-slate-200 p-3">185,000</td></tr>
              <tr><td className="border border-slate-200 p-3">Calidad</td><td className="border border-slate-200 p-3">HD / FHD</td><td className="border border-slate-200 p-3">HD / FHD / 4K / 8K</td></tr>
              <tr><td className="border border-slate-200 p-3">Canales latinos</td><td className="border border-slate-200 p-3">Telemundo, Univision y deportes</td><td className="border border-slate-200 p-3">Todos: Telemundo, Univision, TUDN, beIN Sports en Español y más</td></tr>
              <tr><td className="border border-slate-200 p-3">Precio desde</td><td className="border border-slate-200 p-3">$14.99 al mes</td><td className="border border-slate-200 p-3">$19.99 al mes</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-slate-500">¿No sabes cuál elegir? Empieza con la prueba gratis de 24 horas: prueba Premium completo y decide después.</p>
      </section>
    </div>
  );
}
