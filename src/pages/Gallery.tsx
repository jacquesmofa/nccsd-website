import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import gallery from '../content/gallery.json';
import page from '../content/pages/gallery.json';
import PageHero from '../components/PageHero';
import Img from '../components/Img';
import Lightbox from '../components/Lightbox';
import VideoReel, { type ReelVideo } from '../components/VideoReel';
import NotFound from './NotFound';
import { usePageSeo } from '../lib/seo';

function Album({ slug }: { slug: string }) {
  const album = gallery.albums.find((a) => a.slug === slug);
  const [open, setOpen] = useState<number | null>(null);
  usePageSeo(album ? { title: `${album.title} | NCCSD Gallery`, description: album.description } : undefined);
  if (!album) return <NotFound />;
  return (
    <>
      <PageHero kicker={page.hero.kicker} title={album.title} text={album.description} />
      <section className="bg-chalk py-16">
        <div className="wrap">
          <Link to="/gallery" className="u-line text-sm font-bold uppercase tracking-[0.14em]"><i className="ri-arrow-left-line" aria-hidden="true" /> {page.back}</Link>
          {'videos' in album && (album.videos as ReelVideo[])?.length > 0 && (
            <div className="mt-8">
              <VideoReel videos={album.videos as ReelVideo[]} playLabel={page.playLabel} />
            </div>
          )}
          <ul className="mt-8 columns-2 gap-3 md:columns-3 [&>li]:mb-3">
            {album.photos.map((p, i) => (
              <li key={p.src} className="break-inside-avoid" data-reveal data-reveal-delay={String((i % 3) + 1)}>
                <button type="button" onClick={() => setOpen(i)} className="zoom block w-full overflow-hidden" aria-label={`Open photo: ${p.alt}`}>
                  <Img src={p.src} alt={p.alt} width={800} sizes="(min-width: 768px) 33vw, 50vw" className="w-full" />
                </button>
              </li>
            ))}
          </ul>
          {gallery.note && <p className="mt-6 text-xs text-smoke">{gallery.note}</p>}
        </div>
      </section>
      {open !== null && <Lightbox photos={album.photos} index={open} onClose={() => setOpen(null)} className="bg-ink/95" buttonClass="bg-white/10 text-white hover:bg-pitch" />}
    </>
  );
}

export default function Gallery() {
  const { slug } = useParams();
  if (slug) return <Album slug={slug} />;
  return (
    <>
      <PageHero {...page.hero} />
      <section className="bg-chalk py-20">
        <div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gallery.albums.map((a, i) => (
            <Link key={a.slug} to={`/gallery/${a.slug}`} data-reveal data-reveal-delay={String((i % 3) + 1)} className="zoom group relative block aspect-[4/5] overflow-hidden bg-ink">
              <Img src={a.photos[0]?.src} alt={a.photos[0]?.alt || a.title} width={800} ratio={1.25} sizes="(min-width: 1024px) 33vw, 100vw" className="h-full w-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="tag text-pitch-glow">
                  {a.photos.length} {page.photosLabel}
                  {'videos' in a && (a.videos as ReelVideo[])?.length > 0 && <> · {(a.videos as ReelVideo[]).length} {page.videosLabel}</>}
                </p>
                <h2 className="mt-2 text-4xl">{a.title}</h2>
                <p className="mt-1 text-sm text-white/75">{a.description}</p>
                <span className="tag mt-4 inline-flex items-center gap-2 text-flare">{page.open} <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
        </div>
        {gallery.note && <p className="wrap mt-6 text-xs text-smoke">{gallery.note}</p>}
      </section>
    </>
  );
}
