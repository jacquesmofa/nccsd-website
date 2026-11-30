import { useState } from 'react';
import { video, videoCover } from '../lib/photo';

export type ReelVideo = { video: string; title: string; cover?: number };

/**
 * Short clips from the content files. Each shows a cover picture taken from the clip and
 * loads the video only when pressed (nothing downloads until then).
 */
export default function VideoReel({ videos, playLabel, light = false }: { videos: ReelVideo[]; playLabel: string; light?: boolean }) {
  const [playing, setPlaying] = useState<number | null>(null);
  if (!videos?.length) return null;
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {videos.map((v, i) => (
        <li key={v.video} data-reveal data-reveal-delay={String((i % 4) + 1)}>
          <div className="relative aspect-[4/5] overflow-hidden bg-ink">
            {playing === i ? (
              <video
                src={video(v.video)}
                poster={videoCover(v.video, v.cover ?? 2, 720)}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              >
              </video>
            ) : (
              <button type="button" onClick={() => setPlaying(i)} className="zoom group block h-full w-full" aria-label={`${playLabel}: ${v.title}`}>
                <img
                  src={videoCover(v.video, v.cover ?? 2, 640, 800)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" aria-hidden="true" />
                <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-flare text-ink transition-transform group-hover:scale-110" aria-hidden="true">
                  <i className="ri-play-fill text-4xl" />
                </span>
              </button>
            )}
          </div>
          <p className={`mt-3 font-display text-2xl font-black uppercase ${light ? 'text-white' : 'text-ink'}`}>{v.title}</p>
        </li>
      ))}
    </ul>
  );
}
