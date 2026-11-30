import { Link } from 'react-router-dom';
import food from '../content/pages/food.json';
import PageHero from '../components/PageHero';
import Kicker from '../components/Kicker';
import Img from '../components/Img';
import VideoReel from '../components/VideoReel';
import { contact, mailHref, telHref } from '../lib/contact';

export default function Food() {
  const f = food;
  return (
    <>
      <PageHero {...f.hero} />
      <section className="bg-white py-24">
        <div className="wrap">
          <Kicker>{f.offer.heading}</Kicker>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {f.offer.items.map((it, i) => (
              <li key={it.title} data-reveal data-reveal-delay={String((i % 4) + 1)} className="group border-2 border-ink p-6 transition-colors hover:bg-flare">
                <i className={`${it.icon} text-4xl text-pitch group-hover:text-ink`} aria-hidden="true" />
                <h3 className="mt-4 text-3xl">{it.title}</h3>
                <p className="mt-2 text-smoke group-hover:text-ink">{it.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-flare py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <h2 className="text-[clamp(2.8rem,6vw,5rem)]">{f.how.heading}</h2>
            {(contact.phone || contact.email) && (
              <div className="mt-8 flex flex-col gap-3">
                {contact.phone && <a href={telHref(contact.phone)} className="btn-ink self-start"><i className="ri-phone-fill" aria-hidden="true" />{contact.phone}</a>}
                {contact.email && <a href={mailHref(contact.email)} className="btn-ghost self-start text-ink">{contact.email}</a>}
              </div>
            )}
          </div>
          <ol className="grid gap-5 lg:col-span-8 md:grid-cols-3">
            {f.how.steps.map((s, i) => (
              <li key={s.title} data-reveal data-reveal-delay={String(i + 1)} className="bg-ink p-7 text-white">
                <span className="font-display text-7xl font-black text-flare">{i + 1}</span>
                <h3 className="mt-3 text-3xl">{s.title}</h3>
                <p className="mt-2 text-white/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {f.reel?.videos?.length > 0 && (
        <section className="bg-ink py-24 text-white">
          <div className="wrap">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
              <div className="lg:col-span-7">
                <Kicker light>{f.reel.kicker}</Kicker>
                <h2 className="mt-5 text-[clamp(2.8rem,6vw,5rem)] text-white">{f.reel.heading}</h2>
              </div>
              <p className="text-lg text-white/75 lg:col-span-5">{f.reel.text}</p>
            </div>
            <div className="mt-12">
              <VideoReel videos={f.reel.videos} playLabel={f.reel.playLabel} light />
            </div>
          </div>
        </section>
      )}
      <section className="bg-chalk py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5" data-reveal>
            <h2 className="text-[clamp(2.6rem,5vw,4.2rem)]">{f.why.heading}</h2>
            <p className="mt-5 text-lg text-smoke">{f.why.text}</p>
            {f.why.link && (
              <Link to={f.why.link.to} className="u-line mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em]">
                {f.why.link.label} <i className="ri-arrow-right-line" aria-hidden="true" />
              </Link>
            )}
          </div>
          <div className="grid grid-cols-3 gap-2 lg:col-span-7" data-reveal data-reveal-delay="1">
            {f.gallery.map((g, i) => (
              <div key={g.src} className={`overflow-hidden ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                <Img src={g.src} alt={g.alt} width={800} ratio={i === 0 ? 0.9 : 0.85} sizes="(min-width: 1024px) 30vw, 50vw" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-ink py-24 text-white">
        <div className="wrap">
          <Kicker light>{f.help.heading}</Kicker>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {f.help.items.map((h, i) => (
              <li key={h.title} data-reveal data-reveal-delay={String(i + 1)} className="border-t-4 border-flare pt-5">
                <h3 className="text-4xl">{h.title}</h3>
                <p className="mt-2 text-white/75">{h.text}</p>
              </li>
            ))}
          </ul>
          <Link to={f.help.cta.to} className="btn-flare mt-12">{f.help.cta.label} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
