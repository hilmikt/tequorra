import type { CSSProperties } from 'react';
import { MARK_VIEWBOX, PIECES, type PieceIndex } from './geometry';
import styles from './Mark.module.css';

type MarkProps = {
  className?: string;
  /** Pieces drawn at full strength. The rest are drawn faint. Defaults to all seven. */
  lit?: PieceIndex[];
  /** Assemble the mark from its pieces on first paint. */
  assemble?: boolean;
  /** Overrides the visible region, for cropped compositions. */
  viewBox?: string;
};

export default function Mark({ className, lit, assemble = false, viewBox }: MarkProps) {
  return (
    <svg
      className={[styles.mark, assemble && styles.assemble, className].filter(Boolean).join(' ')}
      viewBox={viewBox ?? `0 0 ${MARK_VIEWBOX.width} ${MARK_VIEWBOX.height}`}
      aria-hidden="true"
      focusable="false"
    >
      {PIECES.map((piece) => (
        <path
          key={piece.index}
          d={piece.d}
          data-piece={piece.index}
          data-lit={!lit || lit.includes(piece.index)}
          className={styles.piece}
          style={
            {
              '--i': piece.index,
              '--dx': `${piece.from[0]}px`,
              '--dy': `${piece.from[1]}px`,
            } as CSSProperties
          }
        />
      ))}
    </svg>
  );
}
