import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';
export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Cómo IPTV Latino 4K trata tus datos: solo usamos tu mensaje de WhatsApp y tu correo para atenderte. No vendemos tus datos.',
  alternates: { canonical: 'https://iptv-latino-4k.com/privacy-policy', languages: { es: 'https://iptv-latino-4k.com/privacy-policy' } },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Política de privacidad', '/privacy-policy')} />
      <h1 className="font-display text-4xl font-black text-fiesta-deep">Política de privacidad</h1>
      <p className="mt-4 leading-relaxed text-slate-600">En IPTV Latino 4K solo pedimos los datos necesarios para atenderte: cuando nos escribes por WhatsApp, vemos tu número y tu mensaje; cuando nos escribes por correo a info@iptv-latino-4k.com, vemos tu dirección y tu mensaje. Usamos esos datos solo para responderte, activar tu prueba o tu suscripción y ayudarte con la instalación.</p>
      <h2 className="mt-8 text-2xl text-slate-900">Qué no hacemos con tus datos</h2>
      <p className="mt-3 leading-relaxed text-slate-600">No vendemos tus datos, no los alquilamos y no los compartimos con terceros con fines publicitarios. No pedimos los datos de tu tarjeta para la prueba gratis: la activación se hace por WhatsApp y el pago, cuando decides suscribirte, se confirma por WhatsApp con los métodos que te indicamos.</p>
      <h2 className="mt-8 text-2xl text-slate-900">Cookies y analítica</h2>
      <p className="mt-3 leading-relaxed text-slate-600">Este sitio puede usar cookies técnicas necesarias para funcionar y herramientas de analítica que cuentan visitas de forma agregada, sin identificarte. Puedes borrar las cookies en tu navegador cuando quieras.</p>
      <h2 className="mt-8 text-2xl text-slate-900">Tus derechos</h2>
      <p className="mt-3 leading-relaxed text-slate-600">Puedes pedirnos en cualquier momento que borremos tus mensajes y tus datos de contacto: escríbenos por WhatsApp o por correo y lo haremos. Si tienes dudas, mira los <Link href="/terms-of-service" className="font-bold text-brand-dark">términos del servicio</Link> o <Link href="/contact" className="font-bold text-brand-dark">contáctanos</Link>.</p>
      <p className="mt-6 text-sm text-slate-500">Última actualización: noviembre de 2026.</p>
    </article>
  );
}
