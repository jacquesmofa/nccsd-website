/** Signature element: pitch markings (halfway line, centre circle, penalty arcs) drawn in line paint. */
export default function PitchMarks({ className = '', stroke = 'currentColor' }: { className?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 1200 760" className={className} fill="none" stroke={stroke} strokeWidth="2.5" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect x="20" y="20" width="1160" height="720" />
      <line x1="600" y1="20" x2="600" y2="740" />
      <circle cx="600" cy="380" r="110" />
      <circle cx="600" cy="380" r="5" fill={stroke} />
      <rect x="20" y="200" width="170" height="360" />
      <rect x="20" y="290" width="60" height="180" />
      <path d="M190 315a95 95 0 0 1 0 130" />
      <rect x="1010" y="200" width="170" height="360" />
      <rect x="1120" y="290" width="60" height="180" />
      <path d="M1010 315a95 95 0 0 0 0 130" />
      <path d="M20 45a25 25 0 0 0 25 -25M1155 20a25 25 0 0 0 25 25M20 715a25 25 0 0 1 25 25M1155 740a25 25 0 0 1 25 -25" />
    </svg>
  );
}
