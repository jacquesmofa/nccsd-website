/** Section label: a short pitch line, then the words. */
export default function Kicker({ children, light = false, className = '' }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={`tag flex items-center gap-3 ${light ? 'text-pitch-glow' : 'text-pitch-deep'} ${className}`}>
      <span aria-hidden="true" className="inline-block h-[3px] w-8 bg-current" />
      {children}
    </p>
  );
}
