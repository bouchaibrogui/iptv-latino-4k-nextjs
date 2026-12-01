import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import BlogIndex from '@/components/BlogIndex';
import TrialBanner from '@/components/TrialBanner';
import { ARTICLES } from '@/lib/articles';
export const metadata: Metadata = {
  title: 'Blog IPTV Latino 4K — Guías en español',
  description: 'Guías de IPTV en español: instalación en Firestick, mejor IPTV latino en 4K, deportes, novelas, precios y ayuda: todo de IPTV Latino 4K.',
  alternates: { canonical: 'https://iptv-latino-4k.com/blog', languages: { es: 'https://iptv-latino-4k.com/blog' } },
};
const blogJsonLd = { '@context': 'https://schema.org', '@type': 'Blog', name: 'Blog IPTV Latino 4K', url: 'https://iptv-latino-4k.com/blog', description: 'Guías de instalación, reseñas y solución de problemas de IPTV Latino 4K.', inLanguage: 'es' };
export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={[blogJsonLd, breadcrumbJsonLd('Blog', '/blog')]} />
      <h1 className="font-display text-4xl font-black text-fiesta-deep">Blog de IPTV Latino 4K</h1>
      <p className="mt-3 max-w-2xl text-slate-600">Guías de instalación, consejos para comprar, cobertura de deportes, novelas y solución de problemas: cada artículo termina con una prueba gratis de 24 horas para que lo compruebes tú mismo.</p>
      <BlogIndex articles={ARTICLES} />
      <TrialBanner title="¿Terminaste de leer? Prueba gratis" text="Todo lo de estas guías funciona mejor con una suscripción real: pruébala tú mismo gratis durante 24 horas, sin datos de tarjeta. Suscríbete solo cuando estés 100% convencido." />
    </div>
  );
}
