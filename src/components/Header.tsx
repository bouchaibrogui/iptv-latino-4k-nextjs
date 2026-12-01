'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';
import { BoltMark } from '@/components/CtaPair';
const NAV = [
  { href: '/', label: 'Inicio' }, { href: '/plans', label: 'Planes' }, { href: '/install', label: 'Instalar' },
  { href: '/reseller', label: 'Revendedor' }, { href: '/blog', label: 'Blog' }, { href: '/contact', label: 'Contacto' },
];
function HeaderCtas({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <a href={BUY_LINK} onClick={onNavigate} className="btn-buy flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold sm:text-sm"><BoltMark className="h-3.5 w-3.5" />COMPRAR</a>
      <a href={TRIAL_LINK} onClick={onNavigate} className="flex items-center justify-center gap-1.5 rounded-full border-2 border-fiesta/25 bg-white px-4 py-2 text-xs font-bold text-fiesta-deep hover:border-fiesta sm:text-sm">PRUEBA GRATIS</a>
    </div>
  );
}
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b-2 border-sun/40 bg-[#fff7ed]/95 shadow-sm backdrop-blur">
      <a href={TRIAL_LINK} className="flex items-center justify-center gap-2 bg-fiesta-deep px-4 py-2 text-center text-xs font-bold tracking-wide text-white sm:text-sm">
        <BoltMark className="h-4 w-4 text-sun" />PRUEBA ANTES DE PAGAR&nbsp;—&nbsp;<span className="font-semibold text-sun-light">Pruébalo gratis. Paga solo cuando estés 100% convencido.</span>
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center" aria-label="IPTV Latino 4K inicio">
          <Image src="/logo-iptv-latino-4k.svg" alt="IPTV Latino 4K logo" width={190} height={32} className="h-8 w-auto" priority />
        </Link>
        <nav className="hidden items-center gap-1 rounded-full border border-fiesta/15 bg-white px-2 py-1.5 shadow-sm lg:flex" aria-label="Navegación principal">
          {NAV.map((n) => (<Link key={n.href} href={n.href} className={`rounded-full px-4 py-2 font-display text-sm font-bold tracking-wide ${pathname === n.href ? 'bg-fiesta text-white' : 'text-slate-700 hover:bg-[#fff1e6] hover:text-fiesta-deep'}`}>{n.label}</Link>))}
        </nav>
        <div className="hidden sm:block"><HeaderCtas /></div>
        <button onClick={() => setOpen(!open)} className="rounded-full border-2 border-fiesta/20 px-3 py-2 font-bold text-fiesta-deep lg:hidden" aria-label="Abrir menú" aria-expanded={open}>☰</button>
      </div>
      {open && (
        <nav className="border-t-2 border-fiesta/20 bg-fiesta-deep px-4 py-4 lg:hidden" aria-label="Navegación móvil">
          {NAV.map((n) => (<Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-display font-bold tracking-wide text-white">{n.label}</Link>))}
          <div className="mt-3"><HeaderCtas onNavigate={() => setOpen(false)} /></div>
        </nav>
      )}
    </header>
  );
}
