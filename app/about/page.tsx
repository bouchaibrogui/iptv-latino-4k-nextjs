import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Sobre IPTV Latino 4K',
  description: 'IPTV Latino 4K es un sitio independiente de guías en español sobre televisión latina en 4K: canales latinos, deportes, novelas y cine, con prueba gratis de 24 horas.',
  alternates: { canonical: 'https://iptv-latino-4k.com/about', languages: { es: 'https://iptv-latino-4k.com/about' } },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Sobre nosotros', '/about')} />
      <h1 className="font-display text-4xl font-black text-fiesta-deep">Sobre IPTV Latino 4K</h1>
      <p className="mt-4 leading-relaxed text-slate-600">IPTV Latino 4K nació de una idea sencilla: la televisión latina merece verse bien, en español y en 4K, sin complicaciones. En muchas casas latinas de Estados Unidos la tele es el centro de la noche: la novela, el partido con narración en español, las noticias de casa. Este sitio existe para que encontrar esa televisión sea fácil y para explicarla con claridad, en español.</p>
      <h2 className="mt-8 text-2xl text-slate-900">Qué hacemos</h2>
      <p className="mt-3 leading-relaxed text-slate-600">Publicamos guías en español sobre IPTV latino en 4K: qué canales hay, cómo instalarlo en cada dispositivo, cuánto cuesta, cómo solucionar los problemas habituales y cómo elegir entre Basic y Premium. Todo lo que escribimos se puede comprobar con la prueba gratis de 24 horas: no pedimos que nos creas, pedimos que lo pruebes.</p>
      <h2 className="mt-8 text-2xl text-slate-900">Cómo trabajamos</h2>
      <p className="mt-3 leading-relaxed text-slate-600">Somos un sitio independiente de guías y reseñas. No estamos afiliados con ningún proveedor de IPTV ni con ningún propietario de canal, y no vendemos canales: ofrecemos suscripciones de IPTV y explicamos cómo usarlas. Los precios están publicados en la página de planes, la ayuda es por WhatsApp y en español, y la prueba gratis no pide datos de tarjeta.</p>
      <h2 className="mt-8 text-2xl text-slate-900">Nuestra promesa</h2>
      <p className="mt-3 leading-relaxed text-slate-600">Si algo no funciona, lo decimos. Si un canal falla, lo revisamos. Y si después de probar el servicio gratis durante 24 horas no te convence, no pagas nada: la prueba se detiene y no se cobra nada.</p>
    </article>
  );
}
