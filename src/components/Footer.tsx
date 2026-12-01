import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY, waLink } from '@/lib/site';
import CtaPair, { BoltMark } from '@/components/CtaPair';
export default function Footer() {
  return (
    <footer className="bg-fiesta-deep text-rose-100">
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-3xl px-4 py-12 text-center">
          <BoltMark className="mx-auto h-10 w-10 text-sun" />
          <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-white">Prueba antes de pagar</h2>
          <p className="mx-auto mt-2 max-w-xl text-rose-200">Prueba todos los canales, todas las películas y todos los partidos gratis durante 24 horas, sin datos de tarjeta. Paga solo cuando estés 100% convencido.</p>
          <CtaPair dark buyLabel="COMPRAR — SUSCRIBIRME" trialLabel="EMPEZAR MI PRUEBA GRATIS DE 24 HORAS" className="mx-auto mt-6 max-w-sm" />
          <p className="mt-4 text-xs text-rose-300">✓ Sin datos de tarjeta &nbsp;•&nbsp; ✓ Prueba gratis de 24 horas &nbsp;•&nbsp; ✓ Cancela cuando quieras</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-block rounded-2xl bg-white px-3 py-2"><Image src="/logo-iptv-latino-4k.svg" alt="IPTV Latino 4K logo" width={190} height={32} className="h-8 w-auto" loading="lazy" /></span>
          <p className="mt-4 text-sm leading-relaxed text-rose-200">Suscripción de IPTV en español con más de 57,000 canales en directo, 185,000 películas y 49,000 series en Full HD, 4K y 8K: Telemundo, Univision, TUDN, fútbol latino, novelas y cine en español.</p>
        </div>
        <nav aria-label="Explorar">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Explorar</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">Sobre IPTV Latino 4K</Link></li>
            <li><Link href="/plans" className="hover:text-white">Planes y precios</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Programa de revendedor</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">IPTV 4K TV</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Descargo de responsabilidad</Link></li>
          </ul>
        </nav>
        <nav aria-label="Ayuda">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Ayuda</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/contact" className="hover:text-white">Contacto</Link></li>
            <li><a href={TRIAL_LINK} className="font-bold text-sun hover:text-white">Empezar la prueba gratis de 24 horas</a></li>
            <li><Link href="/installation-help" className="hover:text-white">Ayuda de instalación</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Política de reembolso</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Política de privacidad</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white">Términos del servicio</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Contacto</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href={waLink('hola iptv-latino-4k.com, necesito ayuda.')} className="hover:text-white">WhatsApp — prueba gratis y ayuda</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-rose-300">
        © 2026 IPTV Latino 4K. Todos los derechos reservados. IPTV Latino 4K es un sitio independiente de guías y reseñas y no está afiliado con ningún proveedor de IPTV ni con ningún propietario de canal. Todas las marcas pertenecen a sus respectivos propietarios.
      </div>
    </footer>
  );
}
