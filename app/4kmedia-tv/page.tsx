import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';
import CtaPair from '@/components/CtaPair';
import TrialBanner from '@/components/TrialBanner';
export const metadata: Metadata = {
  title: 'IPTV 4K TV en español',
  description: 'Qué es la IPTV en 4K para tu televisor: canales latinos en 4K, dispositivos compatibles, instalación y precios de IPTV Latino 4K.',
  alternates: { canonical: 'https://iptv-latino-4k.com/4kmedia-tv', languages: { es: 'https://iptv-latino-4k.com/4kmedia-tv' } },
};

export default function FourKPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('IPTV 4K TV', '/4kmedia-tv')} />
      <h1 className="font-display text-4xl font-black text-fiesta-deep">IPTV 4K TV en español</h1>
      <p className="mt-4 leading-relaxed text-slate-600">Ver la televisión latina en 4K no es solo una cifra en una caja: es la novela con los colores vivos, el partido con la hierba nítida y la película con detalle en cada plano. Esta página explica qué necesitas para ver IPTV en 4K en tu televisor, qué dispositivos lo permiten y qué canales latinos se ven mejor en 4K.</p>
      <h2 className="mt-8 text-2xl text-slate-900">Qué necesitas para ver en 4K</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-600">
        <li>Un televisor 4K o un dispositivo 4K: Firestick 4K Max, Apple TV 4K, Nvidia Shield o un Smart TV 4K.</li>
        <li>Una conexión estable: para 4K conviene el cable Ethernet, o un Wi-Fi 5 GHz cerca del televisor.</li>
        <li>El plan Premium, que incluye la calidad 4K y 8K: Basic llega hasta Full HD.</li>
      </ul>
      <h2 className="mt-8 text-2xl text-slate-900">Qué se ve mejor en 4K</h2>
      <p className="mt-3 leading-relaxed text-slate-600">El fútbol en directo, las películas y las series con producción cuidada son donde el 4K más se nota. Las novelas y los programas de estudio también ganan nitidez, pero el salto grande está en el deporte y en el cine. Si tu televisor es 4K, merece la pena probar un partido en 4K durante la prueba gratis y comparar con Full HD en el mismo televisor.</p>
      <h2 className="mt-8 text-2xl text-slate-900">Dispositivos recomendados para 4K</h2>
      <p className="mt-3 leading-relaxed text-slate-600">Nvidia Shield TV Pro y Apple TV 4K son los más potentes; Firestick 4K Max es la opción más barata que de verdad llega a 4K. En Smart TV, la aplicación IBO Player funciona en Samsung y LG. La <Link href="/install" className="font-bold text-brand-dark">guía de instalación</Link> explica cada dispositivo paso a paso.</p>
      <div className="my-8"><CtaPair buyLabel="COMPRAR — SUSCRIBIRME" trialLabel="EMPEZAR MI PRUEBA GRATIS DE 24 HORAS" className="mx-auto max-w-sm" /></div>
      <p className="text-slate-600">Precios: Premium desde {'$'}19.99 al mes, con 4K incluido. Mira todos los <Link href="/plans" className="font-bold text-brand-dark">planes y precios</Link>.</p>
      <TrialBanner title="Prueba el 4K gratis esta noche" />
    </article>
  );
}
