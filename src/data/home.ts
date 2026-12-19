import type { ServiceSlug } from './services';

export type Stage = {
  name: string;
  body: string;
  handsOver: string;
  services: ServiceSlug[];
  /** Number of mark pieces in place once this stage is done. */
  pieces: number;
};

/** Brand to growth, expressed as one system. Each stage hands something to the next. */
export const stages: Stage[] = [
  {
    name: 'Brand',
    body: 'Decide what you stand for, who it is for and how it looks.',
    handsOver: 'A message and a visual system',
    services: ['branding-creative'],
    pieces: 1,
  },
  {
    name: 'Digital experience',
    body: 'Turn that message into a website people can use and act on.',
    handsOver: 'Fast pages with a clear next step',
    services: ['website-digital-experience'],
    pieces: 2,
  },
  {
    name: 'Visibility',
    body: 'Get found in search and stay present on the platforms customers check.',
    handsOver: 'An audience that knows you exist',
    services: ['seo-content', 'social-media-content'],
    pieces: 4,
  },
  {
    name: 'Acquisition',
    body: 'Put budget behind the messages that work, and track what comes back.',
    handsOver: 'Enquiries you can trace',
    services: ['performance-marketing'],
    pieces: 5,
  },
  {
    name: 'Growth',
    body: 'Answer every enquiry, follow up properly and open new conversations.',
    handsOver: 'What you learn, back to the brand',
    services: ['business-automation', 'founder-growth'],
    pieces: 7,
  },
];

export const principles = [
  {
    title: 'One team holds the whole picture',
    body: 'The people writing your ads know what the website says, because they work with the people who built it. You brief us once.',
  },
  {
    title: 'A plan comes before production',
    body: 'We agree the goal, the audience and the measure of success before anyone opens a design file.',
  },
  {
    title: 'Commercial questions come first',
    body: 'What is a new customer worth? Which service has room to grow? Those answers decide where the effort goes.',
  },
  {
    title: 'You see the work while it is in progress',
    body: 'Shared plans, plain-language reports and access to your own accounts. If something is not working, you hear it from us.',
  },
  {
    title: 'You take only the parts you need',
    body: 'Start with a landing page or a full rebuild. Scope follows your stage and budget, and can change as you do.',
  },
  {
    title: 'We build things that last',
    body: 'Clean code, documented systems and content that stays useful. It should still be doing its job long after the launch.',
  },
];

export const processSteps = [
  {
    title: 'Discover',
    body: 'We learn how your business makes money, who your customers are and what has been tried already.',
    output: 'A shared brief and a review of where you stand',
  },
  {
    title: 'Strategize',
    body: 'We turn that into a plan: what to do, in what order, what it costs and how we will judge it.',
    output: 'A scoped plan with priorities and a timeline',
  },
  {
    title: 'Execute',
    body: 'Design, build, write, film, launch. You review work in stages, so there are no surprises at the end.',
    output: 'Finished work, live and handed over',
  },
  {
    title: 'Optimize',
    body: 'We look at what people did, fix what got in their way and feed the lessons into the next round.',
    output: 'Regular reviews and a list of what to improve',
  },
];

export const audiences = [
  'Dental and healthcare clinics',
  'Aesthetic and beauty clinics',
  'Wellness centres',
  'Hospitality businesses',
  'Professional service firms',
  'Startups',
  'Founders',
];
