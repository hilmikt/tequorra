/**
 * Single source of truth for company facts, contact routes and the site URL.
 *
 * NEXT_PUBLIC_SITE_URL wins when set. On Vercel the production domain is
 * detected automatically, so connecting a custom domain needs no code change.
 */
const resolvedUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://tequorra.vercel.app');

export const site = {
  name: 'Tequorra',
  url: resolvedUrl.replace(/\/$/, ''),
  positioning: 'An end-to-end digital presence and growth partner for ambitious businesses.',
  description:
    'Tequorra is an India-based digital solutions company. We handle branding, websites, SEO, social media, advertising and automation for growing businesses in Malaysia and beyond.',
  email: 'hello@tequorra.com',
  calendlyUrl: 'https://calendly.com/muhammedhilmi46/30-minutes-discovery-call',
  linkedin: 'https://www.linkedin.com/company/tequorra',
} as const;

export const primaryNav = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const contactCta = { label: 'Discuss your project', href: '/contact' } as const;

export function absoluteUrl(path = '/') {
  return new URL(path, `${site.url}/`).toString().replace(/\/$/, '');
}
