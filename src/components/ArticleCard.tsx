import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/articles';
export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/blog/${article.slug}`} className="block overflow-hidden" aria-label={article.title}>
        <Image src={article.image} alt={article.title} width={640} height={360} loading="lazy" className="h-44 w-full object-cover" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-black uppercase tracking-wider text-brand-dark">{article.keyword || 'IPTV'}</p>
        <h3 className="mt-1 font-display text-lg font-black leading-snug text-fiesta-deep"><Link href={`/blog/${article.slug}`} className="hover:text-brand-dark">{article.title}</Link></h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-slate-500">{article.metaDescription}</p>
        <Link href={`/blog/${article.slug}`} className="mt-3 inline-block text-sm font-bold text-brand-dark">Leer la guía →</Link>
      </div>
    </article>
  );
}
