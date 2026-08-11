// ─── Tequorra Site Content ───────────────────────────────────────────────────
// All site copy lives here - decoupled from components for easy updates.

export const nav = {
  links: [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  cta: { label: 'Get Started', href: '#contact' },
};

export const hero = {
  eyebrow: 'Digital Growth Partners',
  headline: 'Helping Businesses Achieve Digital Success',
  body: 'Tequorra is a results-driven digital agency that partners with ambitious businesses to craft strategies that generate real, measurable growth.',
  primaryCta: { label: 'Start Your Project', href: '#contact' },
  secondaryCta: { label: 'View Our Work', href: '#work' },
  markCaption: 'Strategy · Design · Growth',
};

export const about = {
  eyebrow: 'Who We Are',
  headline: 'We are Tequorra - your digital growth partner.',
  body: [
    'We believe every business deserves a powerful digital presence. Tequorra was built to bridge the gap between ambitious goals and real digital results, combining strategic thinking, creative design, and data-driven execution.',
    'From startups finding their footing to established brands scaling new heights, we bring the same relentless commitment to every project we take on.',
  ],
  cta: { label: 'Our Story', href: '#about' },
};

export const projects = {
  eyebrow: 'Featured Work',
  headline: 'Web Development & Projects',
  body: 'A selection of high-impact digital products, web platforms, and growth engines crafted for our clients.',
  items: [
    {
      id: 'growth-company',
      title: 'The Growth Company',
      url: 'thegrowthco.in',
      description: 'The landing page for The Growth Company, a focused digital entry point showcasing marketing, sales pipelines, and operations.',
      tags: ['Landing page', 'Portfolio'],
      link: 'https://thegrowthco.in',
      image: '/images/projects/project-1.png',
      type: 'growth',
    },
    {
      id: 'ax-ventures',
      title: 'AX Ventures',
      url: 'axventures.in',
      description: 'The official landing page for AX Ventures, featuring strategic venture building, digital innovation, and portfolio showcase.',
      tags: ['Landing page', 'Venture Capital'],
      link: 'https://axventures.in',
      image: '/images/projects/project-2.png',
      type: 'axventures',
    },
    {
      id: 'kubz-coworking',
      title: 'Kubz Coworking',
      url: 'kubz.in',
      description: 'A modern coworking space landing page highlighting flexible desk solutions, private offices, and community amenities.',
      tags: ['Landing page', 'Coworking Space'],
      link: 'https://kubz.in',
      image: '/images/projects/project-3.png',
      type: 'kubz',
    },
    {
      id: 'guidance-arc',
      title: 'Guidance Arc Consultancy',
      url: 'guidancearcconsultancy.com',
      description: 'A corporate landing page for Guidance Arc Consultancy, presenting executive advisory, strategic growth, and consulting services.',
      tags: ['Landing page', 'Consultancy'],
      link: 'https://guidancearcconsultancy.com',
      image: '/images/projects/project-4.png',
      type: 'guidance',
    },
    {
      id: 'travel-shopee',
      title: 'The Travel Shopee',
      url: 'thetravelshopee.com',
      description: 'An engaging travel agency landing page showcasing curated holiday packages, flight bookings, and destination guides.',
      tags: ['Landing page', 'Travel & Tourism'],
      link: 'https://thetravelshopee.com',
      image: '/images/projects/project-5.png',
      type: 'travelshopee',
    },
    {
      id: 'penumbra',
      title: 'Penumbra',
      url: 'penumbra-five.vercel.app',
      description: 'A cutting-edge prototype of a zero-knowledge blockchain project privatizing order flow and liquidity in institutional trading.',
      tags: ['Blockchain', 'Institutional Trading', 'Prototype'],
      link: 'https://penumbra-five.vercel.app',
      image: '/images/projects/project-6.png',
      type: 'penumbra',
    },
  ],
};

export const services = {
  eyebrow: 'What We Do',
  headline: 'Full-spectrum digital services',
  body: 'From brand foundation to ongoing growth campaigns, we offer everything your business needs to thrive in the digital landscape.',
  items: [
    { num: '01', name: 'Brand Strategy & Identity' },
    { num: '02', name: 'Web & Digital Design' },
    { num: '03', name: 'Digital Marketing' },
    { num: '04', name: 'SEO & Content Strategy' },
    { num: '05', name: 'Analytics & Reporting' },
    { num: '06', name: 'Founder Personal Branding' },
  ],
};

export const why = {
  eyebrow: 'Why Tequorra',
  headline: 'Built differently. Driven by results.',
  body: 'We operate on five core principles that set us apart from the rest.',
  items: [
    {
      title: 'Results-Driven',
      body: 'Every strategy we build is anchored in measurable outcomes. No vanity metrics, only growth that matters.',
    },
    {
      title: 'Transparent',
      body: 'Clear communication, honest reporting, and no hidden agendas. You always know exactly where your investment is going.',
    },
    {
      title: 'Collaborative',
      body: 'We work as an extension of your team, deeply invested in your goals and fully aligned with your vision.',
    },
    {
      title: 'Adaptive',
      body: 'Digital landscapes shift constantly. We stay ahead so your strategy always evolves with the market.',
    },
    {
      title: 'Long-Term Focus',
      body: 'We build for lasting success, not quick wins. Every decision we make is designed to compound value over time.',
    },
  ],
};

export const process = {
  eyebrow: 'How We Work',
  headline: 'A clear, proven process',
  body: 'Our four-stage approach ensures every project starts with deep understanding and ends with measurable impact.',
  steps: [
    { index: '01', title: 'Discover', body: 'We immerse ourselves in your business, your market, and your goals to uncover the insights that shape everything.' },
    { index: '02', title: 'Strategize', body: 'We translate discovery into a clear, actionable plan built around your specific growth objectives.' },
    { index: '03', title: 'Execute', body: 'Our team brings the strategy to life with precision, craft, and relentless attention to detail.' },
    { index: '04', title: 'Optimize', body: 'We continuously measure, learn, and refine to make sure results keep improving over time.' },
  ],
  note: 'Every engagement is tailored, no copy-paste strategies, no off-the-shelf solutions.',
};

export const cta = {
  eyebrow: 'Schedule a Session',
  headline: 'Ready to grow your business digitally?',
  body: "Schedule a discovery call with our team. Tell us about your goals, and we'll map out a clear, actionable growth roadmap together.",
  calendlyUrl: 'https://calendly.com/muhammedhilmi46/30-minutes-discovery-call',
};

export const footer = {
  tagline: 'Helping businesses achieve digital success through strategy, design, and growth.',
  contact: [
    { label: 'hello@tequorra.com', href: 'mailto:hello@tequorra.com' },
    { label: 'linkedin.com/company/tequorra', href: 'https://linkedin.com' },
  ],
  legal: `© ${new Date().getFullYear()} Tequorra. All rights reserved.`,
  privacy: 'Privacy Policy',
};
