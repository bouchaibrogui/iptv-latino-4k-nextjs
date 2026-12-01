import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ResellerSection from '@/components/ResellerSection';
import TrialBanner from '@/components/TrialBanner';
export const metadata: Metadata = {
  title: 'Programa de revendedor IPTV Latino',
  description: 'Vende IPTV Latino 4K como revendedor: panel Basic y Premium, créditos desde $20, 1 crédito = 1 mes = 1 dispositivo. Empieza con la prueba gratis.',
  alternates: { canonical: 'https://iptv-latino-4k.com/reseller', languages: { es: 'https://iptv-latino-4k.com/reseller' } },
};

export default function ResellerPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Revendedor', '/reseller')} />
      <h1 className="text-center font-display text-4xl font-black text-fiesta-deep">Programa de revendedor</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">Vende suscripciones de IPTV en español a tus clientes con tu propio panel. Un crédito equivale a un mes en un dispositivo. Tú pones el precio a tus clientes; nosotros damos el servicio, los canales y la ayuda.</p>
      <div className="mt-10"><ResellerSection /></div>
      <section className="mx-auto mt-14 max-w-4xl">
        <h2 className="text-2xl text-slate-900">Cómo funciona</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed text-slate-600">
          <li>Pide tus créditos por WhatsApp: el pedido mínimo es de 120 créditos en cualquiera de los dos paneles.</li>
          <li>Recibes acceso a tu panel de revendedor, con tus clientes, tus créditos y tus renovaciones.</li>
          <li>Crea una suscripción para cada cliente: elige los meses y el dispositivo, y el panel genera sus datos de acceso.</li>
          <li>Si un cliente tiene un problema, nos escribes por WhatsApp y lo resolvemos contigo.</li>
        </ol>
        <p className="mt-4 text-slate-600">¿No sabes si te conviene? Prueba primero el servicio tú mismo con la prueba gratis de 24 horas: solo vende algo que ya has visto funcionar.</p>
      </section>
      <TrialBanner title="Prueba el servicio antes de venderlo" />
    </div>
  );
}
