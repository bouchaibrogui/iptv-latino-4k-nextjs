import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ContactRedirect from '@/components/ContactRedirect';
export const metadata: Metadata = {
  title: 'Contacto — IPTV Latino 4K',
  description: 'Contacta con IPTV Latino 4K por WhatsApp o por correo: info@iptv-latino-4k.com. Ayuda en español para la prueba gratis, la instalación y los planes.',
  alternates: { canonical: 'https://iptv-latino-4k.com/contact', languages: { es: 'https://iptv-latino-4k.com/contact' } },
};

export default function ContactPage() {
  return (<><JsonLd data={breadcrumbJsonLd('Contacto', '/contact')} /><ContactRedirect /></>);
}
