import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Descargo de responsabilidad',
  description: 'IPTV Latino 4K es un sitio independiente de guías y reseñas, sin afiliación con ningún proveedor de IPTV ni propietario de canal.',
  alternates: { canonical: 'https://iptv-latino-4k.com/disclaimer', languages: { es: 'https://iptv-latino-4k.com/disclaimer' } },
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Descargo de responsabilidad', '/disclaimer')} />
      <h1 className="font-display text-4xl font-black text-fiesta-deep">Descargo de responsabilidad</h1>
      <p className="mt-4 leading-relaxed text-slate-600">IPTV Latino 4K es un sitio independiente de guías y reseñas sobre televisión por internet en español. No está afiliado con ningún proveedor de IPTV, ningún fabricante de dispositivos ni ningún propietario de canal, y no es propietario de ningún canal, programa, película o marca mencionados en este sitio.</p>
      <p className="mt-3 leading-relaxed text-slate-600">Todas las marcas, nombres de canales y logotipos pertenecen a sus respectivos propietarios y se mencionan solo para identificar los contenidos. La disponibilidad de un canal puede cambiar: los propietarios de los canales pueden añadir, mover o retirar contenidos sin avisar.</p>
      <p className="mt-3 leading-relaxed text-slate-600">La información de este sitio se publica con fines informativos. Los precios, los canales y las funciones pueden cambiar; los precios vigentes son los de la página de planes. El uso del servicio está sujeto a los términos del servicio y a las leyes de tu país de residencia.</p>
    </article>
  );
}
