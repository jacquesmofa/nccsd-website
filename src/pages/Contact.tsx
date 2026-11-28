import page from '../content/pages/contact.json';
import PageHero from '../components/PageHero';
import ContactForm from '../components/ContactForm';
import { contact, mailHref, mapHref, telHref } from '../lib/contact';

export default function Contact() {
  const d = page.direct;
  const rows = [
    contact.phone && { icon: 'ri-phone-fill', label: d.phone, value: contact.phone, href: telHref(contact.phone) },
    contact.email && { icon: 'ri-mail-fill', label: d.email, value: contact.email, href: mailHref(contact.email) },
    contact.address && { icon: 'ri-map-pin-2-fill', label: d.address, value: contact.address, href: mapHref() },
  ].filter(Boolean) as { icon: string; label: string; value: string; href: string }[];
  return (
    <>
      <PageHero {...page.hero} />
      <section className="bg-white py-20">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <h2 className="text-5xl">{d.heading}</h2>
            <ul className="mt-8 space-y-4">
              {rows.map((r) => (
                <li key={r.label}>
                  <a href={r.href} target={r.icon.includes('map') ? '_blank' : undefined} rel="noreferrer" className="group flex items-start gap-4 border-2 border-ink p-5 transition-colors hover:bg-ink hover:text-white">
                    <i className={`${r.icon} text-2xl text-pitch group-hover:text-pitch-glow`} aria-hidden="true" />
                    <span>
                      <span className="tag block text-smoke group-hover:text-white/60">{r.label}</span>
                      <span className="mt-1 block break-words text-lg font-semibold">{r.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            {contact.address && (
              <a href={mapHref()} target="_blank" rel="noreferrer" className="u-line mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-pitch-deep">
                {d.map} <i className="ri-external-link-line" aria-hidden="true" />
              </a>
            )}
          </div>
          <div className="lg:col-span-7" data-reveal data-reveal-delay="1">
            <h2 className="text-5xl">{page.form.heading}</h2>
            <div className="mt-8">
              <ContactForm subject="Website message" choices={page.form.subjects} choiceLabel={page.form.subject} labels={page.form} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
