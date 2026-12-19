import { PIECES, type PieceIndex } from './geometry';

/** A single piece of the mark, used as the symbol for its service category. */
export default function Glyph({ piece, className }: { piece: PieceIndex; className?: string }) {
  const { d, box } = PIECES[piece - 1];
  return (
    <svg
      className={className}
      viewBox={box.join(' ')}
      preserveAspectRatio="xMinYMin meet"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
}
