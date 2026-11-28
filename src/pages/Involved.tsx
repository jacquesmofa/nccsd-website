import involved from '../content/pages/involved.json';
import site from '../content/site.json';
import PageHero from '../components/PageHero';
import Kicker from '../components/Kicker';
import ContactForm from '../components/ContactForm';
import { contact, mailHref, telHref } from '../lib/contact';

export default function Involved() {
  const v = involved;
  const d = site.donate;
  return (
    <>
      <PageHero {...v.hero} />
      <section className="bg-white py-24">
        <div className="wrap">
          <ul className="grid gap-px bg-ink md:grid-cols-2">
            {v.roles.map((r, i) => (
              <li key={r.title} data-reveal data-reveal-delay={String((i % 2) + 1)} className="group bg-white p-8 transition-colors hover:bg-ink hover:text-white md:p-10">
                <i className={`${r.icon} text-5xl text-pitch group-hover:text-pitch-glow`} aria-hidden="true" />
                <h2 className="mt-5 text-4xl">{r.title}</h2>
                <p className="mt-3 text-smoke group-hover:text-white/75">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="donate" className="scroll-mt-24 bg-flare py-20">
        <div className="wrap grid gap-8 md:grid-cols-12 md:items-center" data-reveal>
          <h2 className="text-[clamp(2.8rem,6vw,5rem)] md:col-span-5">{d.heading}</h2>
          <div className="md:col-span-7">
            <p className="text-lg">{d.text}</p>
            {d.link ? (
              <a href={d.link} target="_blank" rel="noreferrer" className="btn-ink mt-6">{d.linkLabel} <i className="ri-arrow-right-line" aria-hidden="true" /></a>
            ) : (
              <p className="mt-6 border-l-4 border-ink pl-4 font-semibold">
                {d.fallback}{' '}
                {contact.phone && <a className="underline" href={telHref(contact.phone)}>{contact.phone}</a>}
                {contact.phone && contact.email && ' · '}
                {contact.email && <a className="underline" href={mailHref(contact.email)}>{contact.email}</a>}
              </p>
            )}
          </div>
        </div>
      </section>
      <section className="bg-ink py-24 text-white">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <Kicker light>{v.partners.heading}</Kicker>
            <p className="mt-5 text-lg text-white/80">{v.partners.text}</p>
            <h2 className="mt-14 text-5xl">{v.form.heading}</h2>
            <p className="mt-3 text-white/70">{v.form.text}</p>
          </div>
          <div className="lg:col-span-7" data-reveal data-reveal-delay="1">
            <ContactForm dark subject="Get involved" choices={v.form.interests} choiceLabel={v.form.interest} labels={v.form} />
          </div>
        </div>
      </section>
    </>
  );
}
