import { Link } from 'react-router-dom';
import programs from '../content/pages/programs.json';
import PageHero from '../components/PageHero';
import Img from '../components/Img';

export default function Programs() {
  const p = programs;
  return (
    <>
      <PageHero {...p.hero} />
      <nav aria-label="Programs on this page" className="sticky top-[72px] z-30 border-b border-line bg-chalk/95 backdrop-blur">
        <ul className="wrap flex gap-6 overflow-x-auto py-3 text-sm font-semibold">
          {p.items.map((it) => (
            <li key={it.slug} className="shrink-0"><a href={`#${it.slug}`} className="u-line"><span className="text-pitch-deep">{it.number}</span> {it.title}</a></li>
          ))}
        </ul>
      </nav>
      {p.items.map((it, i) => (
        <section key={it.slug} id={it.slug} className={`scroll-mt-32 py-20 md:py-28 ${i % 2 ? 'bg-white' : 'bg-chalk'}`}>
          <div className="wrap grid items-center gap-12 lg:grid-cols-12">
            <div className={`relative lg:col-span-6 ${i % 2 ? 'lg:order-2 lg:col-start-7' : ''}`} data-reveal>
              <div className={`${i % 2 ? 'sash' : 'sash-up'} aspect-[4/3] overflow-hidden bg-pitch-deep`}>
                <Img src={it.image} alt={it.imageAlt} width={1000} ratio={0.75} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
              </div>
              <span aria-hidden="true" className="absolute -top-10 left-2 font-display text-[9rem] font-black leading-none text-pitch/15">{it.number}</span>
            </div>
            <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-1' : 'lg:col-start-8'}`} data-reveal data-reveal-delay="1">
              <p className="tag text-pitch-deep">{it.number} · {it.tag}</p>
              <h2 className="mt-3 text-[clamp(2.6rem,5vw,4.2rem)]">{it.title}</h2>
              <p className="mt-5 text-lg text-smoke">{it.summary}</p>
              <ul className="mt-6 space-y-2.5">
                {it.details.map((d) => (
                  <li key={d} className="flex gap-3"><i className="ri-checkbox-blank-circle-fill mt-1.5 text-[0.55rem] text-pitch" aria-hidden="true" /><span>{d}</span></li>
                ))}
              </ul>
              <p className="mt-6 border-l-4 border-flare bg-white/60 py-3 pl-4 text-smoke">{it.outcome}</p>
              {it.link && <Link to={it.link} className="btn-ink mt-7">{it.title} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>}
            </div>
          </div>
        </section>
      ))}
      <section className="bg-pitch py-16 text-white">
        <div className="wrap grid gap-6 md:grid-cols-12 md:items-center" data-reveal>
          <h2 className="text-5xl md:col-span-5">{p.camps.heading}</h2>
          <p className="text-lg text-white/85 md:col-span-7">{p.camps.text}</p>
        </div>
      </section>
    </>
  );
}
