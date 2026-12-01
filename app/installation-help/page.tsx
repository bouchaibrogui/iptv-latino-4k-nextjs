import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';
import TrialBanner from '@/components/TrialBanner';
import { waLink } from '@/lib/site';
export const metadata: Metadata = {
  title: 'Ayuda de instalación IPTV',
  description: 'Soluciona problemas de instalación de IPTV Latino 4K: la lista no carga, la aplicación se cierra, el canal se congela o la guía no aparece. Ayuda gratis por WhatsApp.',
  alternates: { canonical: 'https://iptv-latino-4k.com/installation-help', languages: { es: 'https://iptv-latino-4k.com/installation-help' } },
};

const PROBLEMS = [
  ['La lista no carga', 'Comprueba tu conexión a internet y reinicia la aplicación y el dispositivo. Si sigue sin cargar, escríbenos por WhatsApp con tu dispositivo y tu usuario: revisamos tu línea.'],
  ['Un canal se congela o se corta', 'Prueba con cable Ethernet en lugar de Wi-Fi, cierra otras aplicaciones y baja la calidad a FHD para probar. Si solo falla un canal, dínoslo: lo revisamos.'],
  ['La aplicación se cierra sola', 'Borra la caché de la aplicación, actualízala a la última versión y reinicia el dispositivo. En Firestick, deja espacio libre en el almacenamiento.'],
  ['La guía de TV (EPG) no aparece', 'Espera unos minutos después de iniciar sesión: la guía tarda en descargarse la primera vez. Si no aparece en una hora, escríbenos.'],
  ['No recuerdo mis datos de acceso', 'Escríbenos por WhatsApp con el correo o el número con el que compraste y te enviamos tus datos de nuevo.'],
  ['El sonido va desfasado', 'Cierra la aplicación y vuelve a abrir el canal. Si pasa en todos los canales, reinicia el televisor o el decodificador.'],
];
export default function InstallHelpPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Ayuda de instalación', '/installation-help')} />
      <h1 className="font-display text-4xl font-black text-fiesta-deep">Ayuda de instalación</h1>
      <p className="mt-3 text-slate-600">Los problemas más habituales, con su solución. Si el tuyo no está aquí, <Link href="/install" className="font-bold text-brand-dark">mira la guía de instalación</Link> o escríbenos por WhatsApp: la ayuda es gratis.</p>
      <div className="mt-8 space-y-4">{PROBLEMS.map(([t, d]) => (<details key={t} className="card p-5"><summary className="cursor-pointer font-semibold text-slate-900">{t}</summary><p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p></details>))}</div>
      <p className="mt-8 text-center"><a href={waLink('hola iptv-latino-4k.com, necesito ayuda con la instalación.')} className="grad-btn inline-block rounded-full px-6 py-3 font-bold">PEDIR AYUDA POR WHATSAPP</a></p>
      <TrialBanner title="¿Aún no tienes cuenta? Prueba gratis" />
    </div>
  );
}
