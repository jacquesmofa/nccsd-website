import { Link } from 'react-router-dom';
import footer from '../content/layout/footer.json';
import nav from '../content/layout/nav.json';
import site from '../content/site.json';
import { contact, mailHref, mapHref, socials, telHref } from '../lib/contact';
import PitchMarks from './PitchMarks';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <PitchMarks className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.05]" />
      <div className="wrap relative grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-6xl font-black uppercase leading-none text-pitch-glow md:text-7xl">{footer.tagline}</p>
          <p className="mt-6 max-w-md text-white/70">{footer.blurb}</p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="flex h-10 w-10 items-center justify-center border border-white/20 text-lg hover:border-pitch-glow hover:text-pitch-glow">
                    <i className={s.icon} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="tag text-white/50">{footer.exploreLabel}</p>
          <ul className="mt-4 space-y-2">
            {[...nav.items, nav.cta, { label: 'Privacy', to: '/privacy' }].map((i) => (
              <li key={i.to}>
                <Link to={i.to} className="u-line text-white/85 hover:text-white">{i.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="tag text-white/50">{footer.findLabel}</p>
          <ul className="mt-4 space-y-3 text-white/85">
            {contact.address && (
              <li className="flex gap-3"><i className="ri-map-pin-2-line text-pitch-glow" aria-hidden="true" /><a className="u-line" href={mapHref()} target="_blank" rel="noreferrer">{contact.address}</a></li>
            )}
            {contact.phone && (
              <li className="flex gap-3"><i className="ri-phone-line text-pitch-glow" aria-hidden="true" /><a className="u-line" href={telHref(contact.phone)}>{contact.phone}</a></li>
            )}
            {contact.email && (
              <li className="flex gap-3"><i className="ri-mail-line text-pitch-glow" aria-hidden="true" /><a className="u-line break-all" href={mailHref(contact.email)}>{contact.email}</a></li>
            )}
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-xs text-white/50 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          {footer.note && <p>{footer.note}</p>}
        </div>
      </div>
    </footer>
  );
}
