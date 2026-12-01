import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import InstallGuide from '@/components/InstallGuide';
import TrialBanner from '@/components/TrialBanner';
export const metadata: Metadata = {
  title: 'Cómo instalar IPTV Latino 4K',
  description: 'Instala IPTV Latino 4K en Firestick, Smart TV, Android, iOS, Apple TV, Windows y Mac: guía paso a paso en español, con ayuda gratis por WhatsApp.',
  alternates: { canonical: 'https://iptv-latino-4k.com/install', languages: { es: 'https://iptv-latino-4k.com/install' } },
};

export default function InstallPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Instalar', '/install')} />
      <h1 className="text-center font-display text-4xl font-black text-fiesta-deep">Cómo instalar IPTV Latino 4K</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">Elige tu dispositivo y sigue los pasos. La instalación tarda pocos minutos, y si te atascas te ayudamos gratis por WhatsApp, en español.</p>
      <InstallGuide />
      <TrialBanner title="Instálalo gratis primero" text="Empieza con la prueba gratis de 24 horas: instalamos contigo y lo pruebas todo antes de pagar nada." />
    </div>
  );
}
