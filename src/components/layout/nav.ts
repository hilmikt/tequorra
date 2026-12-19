import type { PieceIndex } from '@/components/brand/geometry';
import { serviceHref, services } from '@/data/services';

/** The slice of service data that navigation needs, so client bundles stay small. */
export type NavService = { name: string; summary: string; href: string; piece: PieceIndex };

export const navServices: NavService[] = services.map(({ name, summary, slug, piece }) => ({
  name,
  summary,
  href: serviceHref(slug),
  piece,
}));
