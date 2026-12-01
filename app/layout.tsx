import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL('https://iptv-latino-4k.com'),
  title: { default: 'IPTV Latino 4K | 57,000+ canales en español en 4K', template: '%s | IPTV Latino 4K' },
  description: 'IPTV en español en 4K: más de 57,000 canales en directo, 185,000 películas y 49,000 series. Telemundo, Univision, TUDN, fútbol latino, novelas y cine en español. Prueba gratis de 24 horas.',
  keywords: ['iptv latino 4k', 'iptv en español 4k', 'iptv canales latinos 4k', 'iptv telemundo 4k', 'iptv univision 4k', 'iptv novelas 4k', 'iptv latino usa 4k'],
  alternates: { canonical: 'https://iptv-latino-4k.com/', languages: { es: 'https://iptv-latino-4k.com/' } },
  openGraph: { type: 'website', url: 'https://iptv-latino-4k.com/', siteName: 'IPTV Latino 4K', title: 'IPTV Latino 4K | 57,000+ canales en español en 4K', description: '57,000+ canales, 185,000 películas, 49,000 series en 4K. Telemundo, Univision, TUDN, fútbol latino y novelas. Prueba gratis de 24 horas.', images: [{ url: '/hero-iptv-latino-4k.jpg', width: 1600, height: 900, alt: 'IPTV Latino 4K: televisión latina en 4K en casa' }] },
  twitter: { card: 'summary_large_image', title: 'IPTV Latino 4K | 57,000+ canales en español en 4K', description: '57,000+ canales, 185,000 películas, 49,000 series en 4K. Prueba gratis de 24 horas.', images: ['/hero-iptv-latino-4k.jpg'] },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/logo-iptv-latino-4k.svg', type: 'image/svg+xml' }], apple: '/logo-iptv-latino-4k.svg' },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="es"><body><JsonLd data={[orgJsonLd(), websiteJsonLd()]} /><Header /><main>{children}</main><Footer /></body></html>);
}
