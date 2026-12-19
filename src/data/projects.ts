import type { ServiceSlug } from './services';

export const projectCategories = [
  { id: 'advisory', label: 'Advisory and ventures' },
  { id: 'places', label: 'Spaces and travel' },
  { id: 'technology', label: 'Technology' },
] as const;

export type ProjectCategory = (typeof projectCategories)[number]['id'];

export type Project = {
  id: string;
  title: string;
  /** Displayed domain, without protocol. */
  domain: string;
  link: string;
  description: string;
  type: string;
  sector: string;
  category: ProjectCategory;
  image: { src: string; width: number; height: number; alt: string };
  /** Ground colour sampled from the project's own interface, used behind its screenshot. */
  ground: string;
  services: ServiceSlug[];
};

export const projects: Project[] = [
  {
    id: 'penumbra',
    title: 'Penumbra',
    domain: 'penumbra-five.vercel.app',
    link: 'https://penumbra-five.vercel.app',
    description:
      'A prototype for a zero-knowledge blockchain project that keeps order flow and liquidity private in institutional trading.',
    type: 'Prototype',
    sector: 'Blockchain and institutional trading',
    category: 'technology',
    image: {
      src: '/images/projects/project-6.png',
      width: 1352,
      height: 621,
      alt: 'Penumbra home page with a dark volcanic ridge lit in orange behind the headline "Trade institutional size without leaking intent"',
    },
    ground: '#171210',
    services: ['website-digital-experience'],
  },
  {
    id: 'travel-shopee',
    title: 'The Travel Shopee',
    domain: 'thetravelshopee.com',
    link: 'https://thetravelshopee.com',
    description:
      'An engaging travel agency landing page showcasing curated holiday packages, flight bookings and destination guides.',
    type: 'Landing page',
    sector: 'Travel and tourism',
    category: 'places',
    image: {
      src: '/images/projects/project-5.png',
      width: 1351,
      height: 654,
      alt: 'The Travel Shopee home page showing a natural rock arch over turquoise water with the headline "Explore Your Travel Dreams Today"',
    },
    ground: '#0f5a60',
    services: ['website-digital-experience'],
  },
  {
    id: 'ax-ventures',
    title: 'AX Ventures',
    domain: 'axventures.in',
    link: 'https://axventures.in',
    description:
      'The official landing page for AX Ventures, featuring strategic venture building, digital innovation and a portfolio showcase.',
    type: 'Landing page',
    sector: 'Venture capital',
    category: 'advisory',
    image: {
      src: '/images/projects/project-2.png',
      width: 1350,
      height: 622,
      alt: 'AX Ventures home page with a white tile grid, indigo edges and the headline "Strong System."',
    },
    ground: '#cfcde6',
    services: ['website-digital-experience', 'founder-growth'],
  },
  {
    id: 'kubz-coworking',
    title: 'Kubz Coworking',
    domain: 'kubz.in',
    link: 'https://kubz.in',
    description:
      'A modern coworking space landing page highlighting flexible desk solutions, private offices and community amenities.',
    type: 'Landing page',
    sector: 'Coworking space',
    category: 'places',
    image: {
      src: '/images/projects/project-3.png',
      width: 1366,
      height: 620,
      alt: 'Kubz Coworking home page showing a glass-walled meeting room with the headline "Space to Grow"',
    },
    ground: '#34383c',
    services: ['website-digital-experience'],
  },
  {
    id: 'growth-company',
    title: 'The Growth Company',
    domain: 'thegrowthco.in',
    link: 'https://thegrowthco.in',
    description:
      'The landing page for The Growth Company, a focused digital entry point for its marketing, sales pipeline and operations work.',
    type: 'Landing page',
    sector: 'Business growth',
    category: 'advisory',
    image: {
      src: '/images/projects/project-1.png',
      width: 1350,
      height: 618,
      alt: 'The Growth Company home page split between cream and black with the headline "Growth Shouldn\'t Depend on the Founder"',
    },
    ground: '#d9cba4',
    services: ['website-digital-experience', 'founder-growth'],
  },
  {
    id: 'guidance-arc',
    title: 'Guidance Arc Consultancy',
    domain: 'guidancearcconsultancy.com',
    link: 'https://guidancearcconsultancy.com',
    description:
      'A corporate landing page for Guidance Arc Consultancy, presenting its advisory, design and consulting services.',
    type: 'Landing page',
    sector: 'Consultancy',
    category: 'advisory',
    image: {
      src: '/images/projects/project-4.png',
      width: 1364,
      height: 626,
      alt: 'Guidance Arc Consultancy home page with a deep green header above architectural floor plans and drafting tools',
    },
    ground: '#243d09',
    services: ['website-digital-experience'],
  },
];

export function projectsById(ids: string[]) {
  return ids.flatMap((id) => projects.filter((project) => project.id === id));
}
