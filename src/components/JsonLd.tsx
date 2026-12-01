export default function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const arr = Array.isArray(data) ? data : [data];
  return (<>{arr.map((d, i) => (<script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />))}</>);
}
export function orgJsonLd() {
  return { '@context': 'https://schema.org', '@type': 'Organization', name: 'IPTV Latino 4K', url: 'https://iptv-latino-4k.com/', logo: 'https://iptv-latino-4k.com/logo-iptv-latino-4k.svg', contactPoint: { '@type': 'ContactPoint', telephone: '+212-604-034-330', contactType: 'customer service', availableLanguage: ['Spanish'] } };
}
export function websiteJsonLd() {
  return { '@context': 'https://schema.org', '@type': 'WebSite', name: 'IPTV Latino 4K', url: 'https://iptv-latino-4k.com/', inLanguage: 'es' };
}
export function breadcrumbJsonLd(pageName: string, pagePath: string) {
  const base = 'https://iptv-latino-4k.com';
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: base },
    { '@type': 'ListItem', position: 2, name: pageName, item: `${base}${pagePath}` } ] };
}
