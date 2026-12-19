/**
 * Geometry of the Tequorra mark, measured from public/images/logo-icon-black.png.
 *
 * The mark divides into seven pieces along its own construction lines. Each
 * service category owns one piece, which is how the identity and the service
 * architecture stay the same idea across the site.
 */
export const MARK_VIEWBOX = { width: 466, height: 407 };

/** The complete mark as two closed shapes, with no seams. Used for the logo. */
export const MARK_SOLID =
  'M0 0H245A41 41 0 0 1 286 41V298A109 109 0 0 1 177 407V107H107A107 107 0 0 1 0 0ZM291 0H466L378.5 155Z';

export type PieceIndex = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type Piece = {
  index: PieceIndex;
  d: string;
  /** Direction the piece travels in from when the mark assembles, in mark units. */
  from: [number, number];
  /** Tight bounds [x, y, width, height], used to draw a piece on its own. */
  box: [number, number, number, number];
};

export const PIECES: Piece[] = [
  { index: 1, d: 'M0 0H105V107A105 107 0 0 1 0 0Z', from: [-90, 0], box: [0, 0, 105, 107] },
  { index: 2, d: 'M110 0H172V107H110Z', from: [0, -90], box: [110, 0, 62, 107] },
  { index: 3, d: 'M177 0H245A41 41 0 0 1 286 41V107H177Z', from: [0, -90], box: [177, 0, 109, 107] },
  { index: 4, d: 'M177 112H286V203H177Z', from: [90, 0], box: [177, 112, 109, 91] },
  { index: 5, d: 'M177 208H286V295H177Z', from: [-90, 0], box: [177, 208, 109, 87] },
  { index: 6, d: 'M177 300H286A109 107 0 0 1 177 407Z', from: [0, 90], box: [177, 300, 109, 107] },
  { index: 7, d: 'M291 0H466L378.5 155Z', from: [110, -70], box: [291, 0, 175, 155] },
];
