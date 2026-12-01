import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import { TRIAL_LINK, waLink } from '@/lib/site';
export const metadata: Metadata = {
  title: 'Política de reembolso',
  description: 'Si el servicio no funciona y nuestro equipo no puede solucionarlo, puedes pedir un reembolso por WhatsApp. Prueba gratis de 24 horas antes de pagar.',
  alternates: { canonical: 'https://iptv-latino-4k.com/refund-policy', languages: { es: 'https://iptv-latino-4k.com/refund-policy' } },
};

export default function RefundPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Política de reembolso', '/refund-policy')} />
      <h1 className="font-display text-4xl font-black text-fiesta-deep">Política de reembolso</h1>
      <p className="mt-4 leading-relaxed text-slate-600">Queremos que estés contento con IPTV Latino 4K. Por eso cada suscripción empieza con una prueba gratis de 24 horas: así pruebas el servicio en tu propio televisor y con tu propio internet antes de pagar nada.</p>
      <h2 className="mt-8 text-2xl text-slate-900">Cuándo puedes pedir un reembolso</h2>
      <p className="mt-3 leading-relaxed text-slate-600">Si el servicio no funciona y nuestro equipo de ayuda no puede solucionarlo, puedes pedir un reembolso. Escríbenos por WhatsApp con los datos de tu pedido y una descripción del problema. Los reembolsos se devuelven al método de pago original en un plazo de 5 a 10 días laborables.</p>
      <h2 className="mt-8 text-2xl text-slate-900">Cuándo no se aplica un reembolso</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-600">
        <li>Problemas causados por aplicaciones que no son nuestras: por ejemplo, fallos propios de TiviMate o de IBO Player en la aplicación.</li>
        <li>Problemas causados por tu propia conexión a internet o por tu dispositivo.</li>
        <li>Créditos de revendedor ya usados. Los créditos usados se sustituyen, no se reembolsan.</li>
      </ul>
      <h2 className="mt-8 text-2xl text-slate-900">Cómo pedir un reembolso</h2>
      <p className="mt-3 leading-relaxed text-slate-600">Envíanos un mensaje por WhatsApp al +212 604 034 330 con los datos de tu pedido y una descripción del problema. Nuestro equipo intenta solucionarlo primero: la mayoría de los problemas se resuelven en pocos minutos. Si no se puede solucionar, tramitamos tu reembolso como se describe arriba.</p>
      <a href={waLink('hola iptv-latino-4k.com, quiero preguntar por un reembolso.')} className="grad-btn mt-8 inline-block rounded-full px-6 py-3 font-bold">ESCRIBIR A AYUDA POR WHATSAPP</a>
      <p className="mt-6 text-sm text-slate-500">¿Todavía no lo tienes claro? <a href={TRIAL_LINK} className="font-bold text-brand-dark">Empieza una prueba gratis de 24 horas</a>: sin datos de tarjeta.</p>
    </article>
  );
}
