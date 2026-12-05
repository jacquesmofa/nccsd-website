import { Link } from 'react-router-dom';
import home from '../content/pages/home.json';
import programs from '../content/pages/programs.json';
import gallery from '../content/gallery.json';
import Img from '../components/Img';
import Kicker from '../components/Kicker';
import PitchMarks from '../components/PitchMarks';

function Hero() {
  const h = home.hero;
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 lg:left-[38%]">
        <Img src={h.image} alt={h.imageAlt} priority width={1600} sizes="(min-width: 1024px) 62vw, 100vw" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10 lg:bg-gradient-to-r lg:from-ink lg:via-ink/30 lg:to-transparent" />
      </div>
      <PitchMarks className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.07]" />
      <div className="wrap relative flex min-h-[100svh] flex-col justify-end pb-14 pt-28 lg:justify-center lg:pb-0">
        <p className="tag rise flex items-center gap-3 text-pitch-glow">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-flare" aria-hidden="true" />
          {h.kicker}
        </p>
        <h1 className="mt-5 max-w-[11ch] text-[clamp(4rem,14vw,11.5rem)] font-black leading-[0.82]">
          {h.title.split(' ').map((w, i) => (
            <span key={w} className={`rise block ${i === 1 ? 'rise-2 text-pitch-glow' : i === 2 ? 'rise-3' : ''}`}>{w}</span>
          ))}
        </h1>
        <p className="rise rise-3 mt-7 max-w-xl text-lg text-white/80 md:text-xl">{h.text}</p>
        <div className="rise rise-4 mt-9 flex flex-wrap gap-3">
          <Link to={h.primary.to} className="btn-flare">{h.primary.label} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          <Link to={h.secondary.to} className="btn-ghost text-white">{h.secondary.label}</Link>
        </div>
      </div>
      <svg viewBox="0 0 100 100" aria-hidden="true" className="ball-spin pointer-events-none absolute -right-16 top-24 hidden h-56 w-56 text-white/10 lg:block">
        <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M50 30l17 12-6 20H39l-6-20z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M50 30V5M67 42l22-8M61 62l14 20M39 62L25 82M33 42l-22-8" stroke="currentColor" strokeWidth="2" />
      </svg>
    </section>
  );
}

function Ticker() {
  const items = [...home.ticker, ...home.ticker];
  return (
    <div className="ticker overflow-hidden border-y-2 border-ink bg-pitch-glow py-3" aria-label="What we do">
      <ul className="ticker-track flex w-max gap-10 whitespace-nowrap font-display text-2xl font-extrabold uppercase text-ink">
        {items.map((t, i) => (
          <li key={i} className="flex items-center gap-10" aria-hidden={i >= home.ticker.length}>
            {t} <span className="inline-block h-3 w-3 rotate-45 bg-ink" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Scoreboard() {
  const s = home.scoreboard;
  return (
    <section className="bg-chalk py-20">
      <div className="wrap">
        <Kicker>{s.heading}</Kicker>
        <div className="mt-8 grid gap-px overflow-hidden border-2 border-ink bg-ink md:grid-cols-3">
          {s.items.map((it, i) => (
            <div key={it.label} data-reveal data-reveal-delay={String(i + 1)} className="bg-chalk p-8">
              <p className="font-display text-[clamp(4.5rem,9vw,7rem)] font-black leading-none text-pitch-deep">{it.value}</p>
              <p className="mt-3 max-w-xs text-smoke">{it.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-smoke">{s.note}</p>
      </div>
    </section>
  );
}

function GamePlan() {
  const g = home.gameplan;
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <Kicker>{g.kicker}</Kicker>
          <h2 className="mt-5 text-[clamp(2.8rem,6vw,5rem)]">{g.heading}</h2>
          <p className="mt-6 max-w-md text-lg text-smoke">{g.text}</p>
        </div>
        <ol className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
          {g.points.map((p, i) => (
            <li key={p.title} data-reveal data-reveal-delay={String((i % 2) + 1)} className="group relative border-t-4 border-ink pt-5">
              <span className="font-display text-5xl font-black text-pitch transition-colors group-hover:text-flare">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 text-3xl">{p.title}</h3>
              <p className="mt-2 text-smoke">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Programs() {
  const p = home.programs;
  return (
    <section className="bg-ink py-24 text-white">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <Kicker light>{p.kicker}</Kicker>
            <h2 className="mt-5 text-[clamp(2.8rem,6vw,5rem)]">{p.heading}</h2>
          </div>
          <Link to="/programs" className="btn-ghost text-white">{p.link} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {programs.items.slice(0, p.show ?? programs.items.length).map((it, i) => (
            <li key={it.slug} data-reveal data-reveal-delay={String((i % 3) + 1)} className={i === 0 ? 'lg:row-span-2' : ''}>
              <Link to={it.link || `/programs#${it.slug}`} className="zoom group relative flex h-full min-h-[300px] flex-col justify-end overflow-hidden bg-pitch-deep">
                <Img src={it.image} alt={it.imageAlt} width={800} sizes="(min-width: 1024px) 33vw, 100vw" className="absolute inset-0 h-full w-full object-cover opacity-70" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                <span aria-hidden="true" className="absolute right-4 top-2 font-display text-[6.5rem] font-black leading-none text-white/15 transition-colors group-hover:text-pitch-glow/60">{it.number}</span>
                <div className="relative p-6">
                  <p className="tag text-pitch-glow">{it.tag}</p>
                  <h3 className="mt-2 text-3xl text-white md:text-4xl">{it.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-white/75">{it.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FoodBand() {
  const f = home.food;
  return (
    <section className="relative overflow-hidden bg-flare">
      <div className="wrap grid items-center gap-10 py-20 lg:grid-cols-2">
        <div data-reveal>
          <p className="tag flex items-center gap-3 text-ink"><i className="ri-restaurant-2-fill text-lg" aria-hidden="true" />{f.kicker}</p>
          <h2 className="mt-5 text-[clamp(3rem,7vw,6rem)] text-ink">{f.heading}</h2>
          <p className="mt-6 max-w-lg text-lg text-ink/85">{f.text}</p>
          <Link to={f.cta.to} className="btn-ink mt-8">{f.cta.label} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
        </div>
        <div data-reveal data-reveal-delay="2" className="relative">
          <div className="sash-up aspect-[5/4] overflow-hidden border-4 border-ink bg-ink">
            <Img src={f.image} alt={f.imageAlt} width={1000} ratio={0.8} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
          </div>
          {f.badge && <p className="absolute -bottom-5 -left-3 rotate-[-4deg] bg-ink px-4 py-2 font-display text-2xl font-black uppercase text-flare">{f.badge}</p>}
        </div>
      </div>
    </section>
  );
}

function GalleryStrip() {
  const g = home.gallery;
  const photos = gallery.albums.flatMap((a) => a.photos.map((p) => ({ ...p, album: a.slug }))).slice(0, 5);
  return (
    <section className="bg-chalk py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <Kicker>{g.kicker}</Kicker>
            <h2 className="mt-5 text-[clamp(2.8rem,6vw,5rem)]">{g.heading}</h2>
          </div>
          <Link to="/gallery" className="btn-ink">{g.link} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-2 px-2 md:grid-cols-6 md:grid-rows-2">
        {photos.map((p, i) => (
          <Link key={p.src} to={`/gallery/${p.album}`} data-reveal data-reveal-delay={String((i % 3) + 1)} className={`zoom block overflow-hidden bg-pitch-deep md:col-span-2 ${i === 0 ? 'col-span-2 aspect-[16/10] md:row-span-2 md:aspect-auto' : 'aspect-[4/3]'} ${i > 4 ? 'hidden md:block' : ''}`}>
            <Img src={p.src} alt={p.alt} width={800} sizes="(min-width: 768px) 33vw, 50vw" className="h-full w-full object-cover" />
          </Link>
        ))}
      </div>
      {gallery.note && <p className="wrap mt-3 text-xs text-smoke">{gallery.note}</p>}
    </section>
  );
}

function Join() {
  const j = home.join;
  return (
    <section className="relative overflow-hidden bg-pitch py-24 text-white">
      <PitchMarks className="pointer-events-none absolute inset-0 h-full w-full text-white/15" />
      <div className="wrap relative text-center" data-reveal>
        <h2 className="mx-auto max-w-4xl text-[clamp(3rem,8vw,7rem)]">{j.heading}</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/85">{j.text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to={j.primary.to} className="btn-flare">{j.primary.label} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          <Link to={j.secondary.to} className="btn-ghost">{j.secondary.label}</Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Scoreboard />
      <GamePlan />
      <Programs />
      <FoodBand />
      <GalleryStrip />
      <Join />
    </>
  );
}
