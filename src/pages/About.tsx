import about from '../content/pages/about.json';
import PageHero from '../components/PageHero';
import Kicker from '../components/Kicker';
import Img from '../components/Img';

export default function About() {
  const a = about;
  return (
    <>
      <PageHero {...a.hero} />
      <section className="bg-white py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 className="text-[clamp(2.6rem,5vw,4.5rem)] lg:col-span-4" data-reveal>{a.who.heading}</h2>
          <div className="space-y-5 text-lg text-smoke lg:col-span-7 lg:col-start-6" data-reveal data-reveal-delay="1">
            {a.who.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-ink py-24 text-white">
        <div className="wrap">
          <Kicker light>{a.aims.heading}</Kicker>
          <ol className="mt-10 grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {a.aims.items.map((it, i) => (
              <li key={it} data-reveal data-reveal-delay={String((i % 3) + 1)} className="bg-ink p-7">
                <span className="font-display text-6xl font-black text-pitch-glow">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-3 text-lg text-white/85">{it}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-chalk py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <Kicker>{a.leadership.heading}</Kicker>
            {a.leadership.people.map((p) => (
              <article key={p.name} className="mt-8 flex gap-6">
                {p.photo ? (
                  <Img src={p.photo} alt={p.name} width={300} ratio={1} className="h-28 w-28 object-cover" />
                ) : (
                  <span aria-hidden="true" className="flex h-28 w-28 shrink-0 items-center justify-center bg-pitch font-display text-4xl font-black text-white">
                    {p.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                )}
                <div>
                  <h3 className="text-4xl">{p.name}</h3>
                  <p className="tag mt-1 text-pitch-deep">{p.role}</p>
                  <p className="mt-3 text-smoke">{p.bio}</p>
                </div>
              </article>
            ))}
            <p className="mt-8 border-l-4 border-ink pl-4 text-smoke">{a.leadership.board}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7" data-reveal data-reveal-delay="1">
            <div className="border-4 border-ink bg-white p-8 md:p-10">
              <h2 className="text-5xl">{a.growth.heading}</h2>
              <p className="mt-5 text-lg text-smoke">{a.growth.text}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
