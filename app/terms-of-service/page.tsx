import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';
export const metadata: Metadata = {
  title: 'Términos del servicio',
  description: 'Términos del servicio de IPTV Latino 4K: uso de la suscripción, pago, prueba gratis y ayuda por WhatsApp.',
  alternates: { canonical: 'https://iptv-latino-4k.com/terms-of-service', languages: { es: 'https://iptv-latino-4k.com/terms-of-service' } },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Términos del servicio', '/terms-of-service')} />
      <h1 className="font-display text-4xl font-black text-fiesta-deep">Términos del servicio</h1>
      <p className="mt-4 leading-relaxed text-slate-600">Al usar IPTV Latino 4K aceptas estos términos. La suscripción es para uso personal en los dispositivos incluidos en tu plan. No compartas tus datos de acceso fuera de tu hogar: si se detecta un uso abusivo, podemos suspender la línea y avisarte por WhatsApp.</p>
      <h2 className="mt-8 text-2xl text-slate-900">Prueba gratis</h2>
      <p className="mt-3 leading-relaxed text-slate-600">La prueba gratis dura 24 horas y da acceso Premium completo. No pide datos de tarjeta y no se renueva sola: cuando termina, simplemente se detiene. Puedes pedir una prueba por hogar.</p>
      <h2 className="mt-8 text-2xl text-slate-900">Pago y activación</h2>
      <p className="mt-3 leading-relaxed text-slate-600">El pago se confirma por WhatsApp antes de la activación. Los precios vigentes son los de la página de planes. La suscripción empieza cuando la activamos y termina cuando se acaban los meses contratados: no hay renovación automática.</p>
      <h2 className="mt-8 text-2xl text-slate-900">Disponibilidad y ayuda</h2>
      <p className="mt-3 leading-relaxed text-slate-600">Trabajamos para que el servicio esté disponible siempre, pero la televisión por internet depende de tu conexión y de tu dispositivo: un canal puede fallar o cambiar sin avisar. Si algo no funciona, escríbenos por WhatsApp y lo revisamos contigo; si el servicio no funciona y no podemos solucionarlo, puedes pedir un reembolso según nuestra <Link href="/refund-policy" className="font-bold text-brand-dark">política de reembolso</Link>.</p>
      <h2 className="mt-8 text-2xl text-slate-900">Ayuda</h2>
      <p className="mt-3 leading-relaxed text-slate-600">La ayuda es por WhatsApp en el +212 604 034 330 y por correo en info@iptv-latino-4k.com, incluida la ayuda gratis de instalación. Mira también la página de <Link href="/installation-help" className="font-bold text-brand-dark">ayuda de instalación</Link> con las guías por dispositivo.</p>
      <p className="mt-6 text-sm text-slate-500">Última actualización: noviembre de 2026.</p>
    </article>
  );
}
