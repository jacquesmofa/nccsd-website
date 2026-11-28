import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import nav from '../content/layout/nav.json';
import site from '../content/site.json';

function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label={`${site.name}, home`}>
      <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#087D40" />
        <circle cx="32" cy="32" r="17" fill="none" stroke="#F3F1E9" strokeWidth="3" />
        <path d="M32 6v52" stroke="#F3F1E9" strokeWidth="3" />
        <circle cx="32" cy="32" r="4.5" fill="#FF5A1F" className="origin-center transition-transform duration-500 group-hover:scale-150" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-2xl font-black tracking-wide text-white">{site.short}</span>
        <span className="hidden text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white/60 sm:block">{site.subline}</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? 'bg-ink shadow-[0_1px_0_rgba(255,255,255,0.08)]' : 'bg-gradient-to-b from-ink/80 to-transparent'}`}>
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {nav.items.map((i) => (
              <NavLink key={i.to} to={i.to} className="u-line py-1 text-sm font-semibold text-white/85 hover:text-white aria-[current=page]:text-pitch-glow">
                {i.label}
              </NavLink>
            ))}
            <Link to={nav.cta.to} className="btn-flare !px-5 !py-2.5">
              {nav.cta.label}
            </Link>
          </nav>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center text-3xl text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <i className={open ? 'ri-close-line' : 'ri-menu-4-line'} aria-hidden="true" />
          </button>
        </div>
      </header>
      {/* Sibling of the header (never inside a blurred/transformed parent): a full-screen solid panel */}
      <div id="mobile-menu" hidden={!open} className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-ink lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col py-6">
          {[{ label: 'Home', to: '/' }, ...nav.items].map((i, n) => (
            <NavLink key={i.to} to={i.to} end className="flex items-baseline gap-4 border-b border-white/10 py-4 font-display text-4xl font-extrabold uppercase text-white aria-[current=page]:text-pitch-glow">
              <span className="font-sans text-xs font-bold text-white/40">{String(n + 1).padStart(2, '0')}</span>
              {i.label}
            </NavLink>
          ))}
          <Link to={nav.cta.to} className="btn-flare mt-8 justify-center">
            {nav.cta.label} <i className="ri-arrow-right-line" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </>
  );
}
