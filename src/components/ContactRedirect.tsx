'use client';
import { useEffect } from 'react';
import { EMAIL, WHATSAPP_DISPLAY, waLink } from '@/lib/site';
export default function ContactRedirect() {
  const link = waLink('hola iptv-latino-4k.com, necesito ayuda.');
  useEffect(() => { const t = setTimeout(() => { window.location.href = link; }, 4000); return () => clearTimeout(t); }, [link]);
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-4xl font-bold text-slate-900">Conectándote con WhatsApp…</h1>
      <p className="mt-4 text-lg text-slate-600">Nuestro equipo está a un toque, todos los días. Si no pasa nada automáticamente, toca el botón de abajo.</p>
      <a href={link} className="grad-btn mt-8 inline-block rounded-full px-8 py-4 text-lg font-bold">ABRIR EL CHAT DE WHATSAPP</a>
      <p className="mt-8 text-slate-600">{WHATSAPP_DISPLAY}</p>
      <p className="mt-1"><a href={`mailto:${EMAIL}`} className="text-brand-dark">{EMAIL}</a></p>
      <p className="mt-6 text-sm text-slate-500">Te redirigiremos a WhatsApp en unos segundos.</p>
    </div>
  );
}
