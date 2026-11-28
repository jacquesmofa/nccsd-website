import { Link } from 'react-router-dom';
import page from '../content/pages/notfound.json';
import PitchMarks from '../components/PitchMarks';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-ink pt-[72px] text-white">
      <PitchMarks className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.07]" />
      <div className="wrap relative">
        <p className="font-display text-[clamp(6rem,20vw,14rem)] font-black leading-none text-flare">404</p>
        <h1 className="text-6xl">{page.title}</h1>
        <p className="mt-4 max-w-lg text-lg text-white/75">{page.text}</p>
        <Link to="/" className="btn-flare mt-8">{page.home} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
