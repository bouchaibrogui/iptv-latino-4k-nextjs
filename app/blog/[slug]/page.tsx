import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import ArticleBody from '@/components/ArticleBody';
import ArticleCard from '@/components/ArticleCard';
import { FreeTrialCta, PricingTableMini, StartGuide } from '@/components/Sections';
import { ARTICLES, getArticle, plannedIntro, relatedArticles } from '@/lib/articles';
import { SITE_URL } from '@/lib/site';
export const dynamicParams = false;
export function generateStaticParams() { return ARTICLES.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const a = getArticle(params.slug);
  if (!a) return {};
  return {
    title: a.metaTitle, description: a.metaDescription,
    robots: a.full ? undefined : { index: false, follow: false },
    keywords: [a.keyword, 'iptv latino 4k', 'iptv en español 4k', 'prueba gratis iptv'],
    alternates: { canonical: `${SITE_URL}/blog/${a.slug}`, languages: { es: `${SITE_URL}/blog/${a.slug}` } },
    openGraph: { type: 'article', url: `${SITE_URL}/blog/${a.slug}`, title: a.metaTitle, description: a.metaDescription, images: [{ url: a.image, width: 960, height: 540, alt: a.title }] },
    twitter: { card: 'summary_large_image', title: a.metaTitle, description: a.metaDescription, images: [a.image] },
  };
}
export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) notFound();
  const related = relatedArticles(a.slug, 3);
  const articleJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: a.title, description: a.metaDescription,
    image: `${SITE_URL}${a.image}`, url: `${SITE_URL}/blog/${a.slug}`, inLanguage: 'es',
    author: { '@type': 'Organization', name: 'IPTV Latino 4K', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'IPTV Latino 4K', url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-iptv-latino-4k.svg` } },
    datePublished: a.date ?? '2026-11-29', dateModified: a.date ?? '2026-11-29',
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${a.slug}` },
  };
  const breadcrumbJsonLd = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
    { '@type': 'ListItem', position: 3, name: a.title, item: `${SITE_URL}/blog/${a.slug}` } ] };
  const schemas: Record<string, unknown>[] = [breadcrumbJsonLd];
  if (a.full) schemas.unshift(articleJsonLd);
  if (a.faq.length > 0) schemas.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: a.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  return (
    <article className="mx-auto max-w-4xl px-4 py-12">
      <JsonLd data={schemas} />
      <nav aria-label="Migas de pan" className="text-sm text-slate-500"><Link href="/" className="hover:text-slate-900">Inicio</Link> / <Link href="/blog" className="hover:text-slate-900">Blog</Link> / <span className="text-slate-700">{a.title}</span></nav>
      <h1 className="mt-4 font-display text-4xl font-black leading-tight text-fiesta-deep">{a.title}</h1>
      <p className="mt-3 text-sm text-slate-500">Tema: <strong className="text-brand-dark">{a.keyword || 'IPTV'}</strong>{' · '}IPTV Latino 4K{!a.full && ' · Guía corta: la versión completa llega pronto'}</p>
      <div className="mt-6 overflow-hidden rounded-[1.5rem]"><Image src={a.image} alt={a.title} width={960} height={540} className="w-full object-cover" priority /></div>
      <FreeTrialCta />
      {a.quick && (<aside className="card my-6 border-coral/40 p-5"><h2 className="text-lg text-slate-900">Respuesta rápida</h2><p className="mt-2 leading-relaxed text-slate-700">{a.quick}</p></aside>)}
      {a.full ? (<ArticleBody blocks={a.blocks} />) : (<div className="article-body"><p>{plannedIntro(a)}</p><p>Mientras tanto, la forma más rápida de valorar un servicio de IPTV es probarlo en directo: empieza la prueba gratis, mira tus canales más importantes por la noche, prueba una película en 4K y escríbenos por WhatsApp si algo no se ve bien. Una noche te dice más que cualquier reseña.</p></div>)}
      <PricingTableMini />
      <StartGuide />
      {a.faq.length > 0 && (
        <section aria-label="Preguntas frecuentes" className="my-8">
          <h2 className="text-2xl text-slate-900">Preguntas frecuentes</h2>
          <div className="mt-4 space-y-4">{a.faq.map((f) => (<details key={f.q} className="card p-5"><summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary><p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p></details>))}</div>
        </section>
      )}
      <FreeTrialCta title="Pruébalo gratis 24 horas" />
      <section className="mt-12">
        <h2 className="text-2xl text-slate-900">Artículos relacionados</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">{related.map((r) => <ArticleCard key={r.slug} article={r} />)}</div>
        <p className="mt-6"><Link href="/blog" className="font-bold text-brand-dark">← Volver a todos los artículos</Link></p>
      </section>
    </article>
  );
}
