import Img from './Img';
import Kicker from './Kicker';
import PitchMarks from './PitchMarks';

/** Inner-page opener: floodlit ink band, giant condensed title, photo cut on the kit-sash diagonal. */
export default function PageHero({ kicker, title, text, image, imageAlt }: { kicker?: string; title: string; text?: string; image?: string; imageAlt?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
      <PitchMarks className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.06]" />
      <div className={`wrap relative grid items-end gap-10 py-14 md:py-20 ${image ? 'lg:grid-cols-12' : ''}`}>
        <div className={image ? 'lg:col-span-7' : 'max-w-4xl'}>
          {kicker && <Kicker light className="rise">{kicker}</Kicker>}
          <h1 className="rise rise-2 mt-5 text-[clamp(3.2rem,9vw,7.5rem)] text-white">{title}</h1>
          {text && <p className="rise rise-3 mt-6 max-w-2xl text-lg text-white/75">{text}</p>}
        </div>
        {image && (
          <div className="rise rise-4 lg:col-span-5">
            <div className="sash relative aspect-[4/3] overflow-hidden bg-pitch-deep">
              <Img src={image} alt={imageAlt || ''} priority width={900} ratio={0.75} sizes="(min-width: 1024px) 40vw, 100vw" className="h-full w-full object-cover" />
            </div>
          </div>
        )}
      </div>
      <div aria-hidden="true" className="h-3 bg-[repeating-linear-gradient(90deg,#087D40_0_64px,#06622F_64px_128px)]" />
    </section>
  );
}
