/**
 * The complete Tequorra service inventory.
 * Seven categories, one for each piece of the Tequorra mark (see components/brand/Mark).
 */

export type ServiceSlug =
  | 'branding-creative'
  | 'website-digital-experience'
  | 'seo-content'
  | 'social-media-content'
  | 'performance-marketing'
  | 'business-automation'
  | 'founder-growth';

export type Offering = {
  id: string;
  name: string;
  description: string;
  includes: string[];
  /** What the client has in hand at the end. */
  deliverable: string;
};

export type Service = {
  slug: ServiceSlug;
  number: string;
  /** Index of the mark piece this category owns, 1 to 7. */
  piece: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  name: string;
  /** One line, used in navigation and indexes. */
  summary: string;
  meta: { title: string; description: string };
  hero: { title: string; lead: string };
  overview: { heading: string; body: string[] };
  signals: { heading: string; items: string[] };
  offeringsHeading: string;
  offerings: Offering[];
  outcomes: { heading: string; items: { title: string; body: string }[] };
  related: { slug: ServiceSlug; reason: string }[];
  cta: { heading: string; body: string };
};

export const services: Service[] = [
  {
    slug: 'branding-creative',
    number: '01',
    piece: 1,
    name: 'Branding & Creative',
    summary: 'Positioning, identity and creative work that people recognize and remember.',
    meta: {
      title: 'Branding and Creative Services for Businesses',
      description:
        'Brand strategy, logo and visual identity design, marketing creative and creative direction for SMEs, clinics and startups. One clear brand, applied everywhere.',
    },
    hero: {
      title: 'Branding that makes your business easy to recognize',
      lead: 'We work out what your business should be known for, then design the identity, messaging and creative that make it stick.',
    },
    overview: {
      heading: 'A brand is the decision everything else copies from',
      body: [
        'Your website, your ads, your clinic signage and the PDF your sales team sends out all make an impression. When each one was designed by a different person in a different year, customers see several businesses instead of one.',
        'Our branding and creative services settle the basics first: who you serve, what you do better than the alternatives, and how that should look and sound. From there, every design decision has something to refer back to, and new material takes hours to produce where it used to take weeks of debate.',
      ],
    },
    signals: {
      heading: 'Usually the right starting point when',
      items: [
        'You are launching, and need to look established from the first day.',
        'Your logo exists, but nothing around it matches.',
        'Customers confuse you with a competitor, or compare you only on price.',
        'You have outgrown the identity you started with.',
      ],
    },
    offeringsHeading: 'From first positioning decision to finished artwork',
    offerings: [
      {
        id: 'brand-strategy',
        name: 'Brand Strategy & Positioning',
        description:
          'We study your market, your customers and the businesses they compare you with, then write down the position you can credibly own. It becomes the reference for every headline, page and campaign that follows.',
        includes: [
          'Brand discovery and research',
          'Brand positioning',
          'Target audience identification',
          'Brand messaging',
          'Competitive differentiation',
        ],
        deliverable: 'A short positioning and messaging document your whole team can use.',
      },
      {
        id: 'visual-identity',
        name: 'Visual Identity Design',
        description:
          'A logo is one part of an identity. We design the complete set of elements, and the rules that connect them, so your brand holds together on a phone screen, a shopfront and a name card.',
        includes: [
          'Logo design',
          'Brand identity systems',
          'Typography selection',
          'Colour systems',
          'Visual language',
          'Brand guidelines',
        ],
        deliverable: 'Logo files for every use, plus guidelines that other suppliers can follow.',
      },
      {
        id: 'creative-design',
        name: 'Creative Design',
        description:
          'The day-to-day material a business runs on, designed to one standard. Useful when you need a steady supply of good creative without hiring a full in-house designer.',
        includes: [
          'Marketing creatives',
          'Social media graphics',
          'Campaign design',
          'Promotional materials',
          'Digital brand assets',
        ],
        deliverable: 'Ready-to-publish artwork, with editable templates where they save you time.',
      },
      {
        id: 'creative-direction',
        name: 'Creative Direction',
        description:
          'One person responsible for how everything looks and reads. We set the concept for a campaign or a season, brief the people producing it and keep the output consistent.',
        includes: [
          'Visual consistency',
          'Campaign concepts',
          'Creative planning',
          'Brand communication direction',
        ],
        deliverable: 'A campaign concept and a creative plan, carried through to final output.',
      },
    ],
    outcomes: {
      heading: 'What a settled brand changes',
      items: [
        {
          title: 'People remember who you are',
          body: 'Consistent names, colours and messages mean the fifth time someone sees you builds on the first four.',
        },
        {
          title: 'Price stops being the only comparison',
          body: 'A clear position gives customers another reason to choose you, and gives your team the words for it.',
        },
        {
          title: 'Everything after it moves faster',
          body: 'Web pages, ads and posts start from agreed rules, so less time goes into revisions.',
        },
      ],
    },
    related: [
      {
        slug: 'website-digital-experience',
        reason: 'Your website is where most customers meet the brand properly. The identity carries straight into its design.',
      },
      {
        slug: 'social-media-content',
        reason: 'Templates, tone and visual rules from the brand work make regular content quicker and more consistent.',
      },
    ],
    cta: {
      heading: 'Show us what your brand looks like today',
      body: 'Send your logo, website and a few recent designs. We will tell you what is worth keeping and what is holding it back.',
    },
  },
  {
    slug: 'website-digital-experience',
    number: '02',
    piece: 2,
    name: 'Website & Digital Experience',
    summary: 'Websites, interfaces and web applications designed to win the enquiry.',
    meta: {
      title: 'Website Design and Development for Businesses',
      description:
        'Business website design and development, UI/UX design, custom web applications and ongoing website maintenance for SMEs in Malaysia and internationally.',
    },
    hero: {
      title: 'Website design and development that earns the enquiry',
      lead: 'Fast, clear websites and web applications, planned around the questions your customers ask before they contact you.',
    },
    overview: {
      heading: 'Most visitors arrive with a question. The site should answer it.',
      body: [
        'Can you help with my problem? Do I trust you? What happens if I get in touch? A business website has perhaps a minute to settle those three questions, usually on a phone, often on a slow connection.',
        'We plan the structure and content before we design the screens, and we build with modern frameworks so pages load quickly and stay easy to update. Search engines, ad campaigns and WhatsApp links all send people to your website, so it has to do its job well for any of them to pay off.',
      ],
    },
    signals: {
      heading: 'Worth a conversation if',
      items: [
        'Your site is slow, dated or hard to use on a phone.',
        'You get traffic, but very few enquiries.',
        'Nobody on your team can update the site without help.',
        'You need a tool or portal that off-the-shelf software does not cover.',
      ],
    },
    offeringsHeading: 'Design, build and upkeep under one roof',
    offerings: [
      {
        id: 'website-development',
        name: 'Website Design & Development',
        description:
          'Complete websites, from page structure and copy to design, development and launch. Each is built around one clear goal, whether that is a booking, a call, a form or a WhatsApp message.',
        includes: [
          'Business websites',
          'Corporate websites',
          'Landing pages',
          'Service-based business websites',
          'Portfolio websites',
          'Conversion-focused websites',
        ],
        deliverable: 'A live, search-ready website that you own, with a handover for your team.',
      },
      {
        id: 'ui-ux',
        name: 'UI/UX Design',
        description:
          'We map how people move through your site or product, test the structure in wireframes while changes are still cheap, then design the interface in detail.',
        includes: [
          'User research and flow planning',
          'Information architecture',
          'Wireframing',
          'Interface design',
          'User experience optimization',
        ],
        deliverable: 'User flows, wireframes and finished interface designs, ready for development.',
      },
      {
        id: 'web-applications',
        name: 'Web Applications & Custom Digital Solutions',
        description:
          'When a standard website is not enough, we design and build the thing you actually need: a booking tool, a client portal, a calculator, an internal system or a connection between the two systems you already use.',
        includes: [
          'Custom web applications',
          'Business-specific digital platforms',
          'Interactive digital experiences',
          'Custom functionality and integrations',
        ],
        deliverable: 'A working application scoped to your process, released in usable stages.',
      },
      {
        id: 'maintenance',
        name: 'Website Maintenance & Optimization',
        description:
          'Websites decay when nobody looks after them. We keep yours current, quick and secure, and make small improvements based on how people use it.',
        includes: [
          'Website updates',
          'Technical maintenance',
          'Mobile responsiveness',
          'Performance improvements',
          'Security and technical monitoring',
        ],
        deliverable: 'Ongoing updates and fixes, with a clear record of what changed and why.',
      },
    ],
    outcomes: {
      heading: 'What a better website does for the business',
      items: [
        {
          title: 'More of your existing traffic gets in touch',
          body: 'Clear answers and an obvious next step turn visits you already have into conversations.',
        },
        {
          title: 'Your marketing has somewhere to land',
          body: 'Search, social and ads all work harder when the page behind the click loads fast and makes sense.',
        },
        {
          title: 'Your team stops apologizing for the website',
          body: 'Sales can send the link with confidence, and updates no longer wait for a developer who left.',
        },
      ],
    },
    related: [
      {
        slug: 'seo-content',
        reason: 'Site structure and page copy decide how well you can rank. It is cheaper to plan both together.',
      },
      {
        slug: 'business-automation',
        reason: 'Connect forms, WhatsApp and your CRM so an enquiry reaches the right person straight away.',
      },
    ],
    cta: {
      heading: 'Tell us what the website needs to do',
      body: 'Share your current site, or a rough idea of the new one. We will come back with questions, a suggested scope and next steps.',
    },
  },
  {
    slug: 'seo-content',
    number: '03',
    piece: 3,
    name: 'SEO & Content Strategy',
    summary: 'Technical, local and on-page SEO, with content people search for.',
    meta: {
      title: 'SEO Services, Local SEO and Content Strategy',
      description:
        'Technical SEO, on-page SEO, local SEO and content development for businesses that want to be found on Google. Practical SEO services for SMEs and clinics.',
    },
    hero: {
      title: 'SEO services that put you where customers are already looking',
      lead: 'We fix what stops search engines reading your site, then build the pages and content that match what people type in.',
    },
    overview: {
      heading: 'Search is slow to build and hard to take away',
      body: [
        'Someone searching for a clinic, an accountant or a hotel has already decided they need one. If your business does not appear, that person goes to one that does, and you never hear about it.',
        'SEO takes months, and no honest provider can promise a position on Google. What we can do is remove the technical faults, build pages around real searches and keep improving them. Unlike an ad, a useful page goes on bringing people in after the month it was paid for.',
      ],
    },
    signals: {
      heading: 'SEO is likely to help when',
      items: [
        'You only appear when someone searches your exact business name.',
        'Competitors show up on Google Maps and you do not.',
        'You depend on paid ads for nearly every enquiry.',
        'You are about to rebuild your site and want to keep the rankings you have.',
      ],
    },
    offeringsHeading: 'Four parts of search, handled together',
    offerings: [
      {
        id: 'technical-seo',
        name: 'Technical SEO',
        description:
          'A check of everything a search engine has to get through before it can rank you: whether pages can be found, read, loaded quickly and understood. We fix the faults, or give your developer precise instructions.',
        includes: [
          'Technical website audits',
          'Crawlability and indexability',
          'Core Web Vitals',
          'Site architecture',
          'Structured data implementation',
        ],
        deliverable: 'A prioritized audit, with the fixes implemented or specified line by line.',
      },
      {
        id: 'on-page-seo',
        name: 'On-Page SEO',
        description:
          'We research what your customers search for and what they expect to find, then give each topic one strong page. Titles, headings, copy and links all work towards the same question.',
        includes: [
          'Keyword research',
          'Search intent mapping',
          'Metadata optimization',
          'Heading structures',
          'Internal linking',
          'Content optimization',
        ],
        deliverable: 'A keyword map and optimized pages, each with a clear search purpose.',
      },
      {
        id: 'local-seo',
        name: 'Local SEO',
        description:
          'For businesses that serve an area. We make sure your Google Business Profile, website and listings agree with each other, and that nearby searches have a relevant page to land on.',
        includes: [
          'Google Business Profile optimization',
          'Local search visibility',
          'Business information consistency',
          'Local keyword targeting',
          'Location-based landing pages',
        ],
        deliverable: 'A complete business profile and location pages for the areas you serve.',
      },
      {
        id: 'content-development',
        name: 'Content Development',
        description:
          'Copy written to be useful first and found second. We interview you, or your specialists, so that articles and service pages carry knowledge that a competitor cannot copy.',
        includes: [
          'SEO website copywriting',
          'Blog articles',
          'Service page content',
          'Website content strategy',
          'Search-oriented content planning',
        ],
        deliverable: 'A content plan and published pages, written in your voice.',
      },
    ],
    outcomes: {
      heading: 'What to expect from steady SEO work',
      items: [
        {
          title: 'Visitors who already want the service',
          body: 'People who search with intent need less convincing than people interrupted by an ad.',
        },
        {
          title: 'Less dependence on ad spend',
          body: 'Organic visibility gives you a second source of enquiries when click costs rise or budgets pause.',
        },
        {
          title: 'A clearer picture of demand',
          body: 'Search data shows which services people want and the words they use. That helps well beyond marketing.',
        },
      ],
    },
    related: [
      {
        slug: 'website-digital-experience',
        reason: 'Many SEO problems are website problems. Fixing speed and structure at the source is usually quicker.',
      },
      {
        slug: 'performance-marketing',
        reason: 'Search ads bring in enquiries while rankings build, and show which keywords lead to customers.',
      },
    ],
    cta: {
      heading: 'Find out what is keeping you off page one',
      body: 'Send us your website and the searches you want to appear for. We will look at where you stand and what it would take.',
    },
  },
  {
    slug: 'social-media-content',
    number: '04',
    piece: 4,
    name: 'Social Media & Content Production',
    summary: 'Strategy, management, design, video and photography for a steady presence.',
    meta: {
      title: 'Social Media Management and Content Production',
      description:
        'Social media strategy, account management, Reels and video editing, graphic design and business photography. A consistent presence without the last-minute posts.',
    },
    hero: {
      title: 'Social media management with a reason behind every post',
      lead: 'Strategy, design, video, photography and publishing from one team, planned a month ahead.',
    },
    overview: {
      heading: 'Consistency beats the occasional brilliant post',
      body: [
        'Before they book, customers check your Instagram or Facebook page. An account last updated in March makes them wonder if you are still open. One full of festival greetings tells them nothing about what you do.',
        'We decide what your accounts are for, plan the month in advance, then produce and publish the content. Your part is reviewing the plan and answering the questions only you can answer. Where a shoot is needed, we coordinate local photography and media support.',
      ],
    },
    signals: {
      heading: 'A good fit when',
      items: [
        'Posting depends on whoever has a spare hour that week.',
        'You post often, but it rarely leads to a message.',
        'Your feed looks like it belongs to five different businesses.',
        'You have plenty to say and no time to film, design or write it.',
      ],
    },
    offeringsHeading: 'Everything between the idea and the published post',
    offerings: [
      {
        id: 'social-strategy',
        name: 'Social Media Strategy',
        description:
          'Which platforms deserve your time, who you are talking to and what you will be known for. We set a few themes and turn them into a calendar, so nobody starts the month with a blank page.',
        includes: [
          'Platform selection',
          'Audience research',
          'Content positioning',
          'Content pillars',
          'Monthly content calendars',
        ],
        deliverable: 'A written strategy, content pillars and a calendar you approve each month.',
      },
      {
        id: 'social-management',
        name: 'Social Media Management',
        description:
          'We run the accounts day to day: writing, scheduling and publishing, watching comments and messages, and passing genuine enquiries to your team.',
        includes: [
          'Account management',
          'Content publishing',
          'Caption writing',
          'Community engagement',
          'Performance monitoring',
        ],
        deliverable: 'Active accounts and a monthly report in plain language.',
      },
      {
        id: 'graphic-content',
        name: 'Graphic & Visual Content',
        description:
          'Posts designed to be understood while someone scrolls. Carousels that explain a treatment or a process, promotions that are easy to act on, all in your brand.',
        includes: [
          'Social media posters',
          'Carousels',
          'Educational content',
          'Promotional graphics',
          'Campaign creatives',
        ],
        deliverable: 'A month of finished designs, sized for each platform.',
      },
      {
        id: 'video-production',
        name: 'Video Production & Editing',
        description:
          'Short video is a good way to reach people who do not follow you yet. We script, edit and caption it, and get several useful pieces out of each recording.',
        includes: [
          'Short-form video',
          'Instagram Reels',
          'Video editing',
          'Promotional videos',
          'Educational videos',
          'Content repurposing',
        ],
        deliverable: 'Edited, captioned videos in the right format for each channel.',
      },
      {
        id: 'photography',
        name: 'Photography & Visual Production',
        description:
          'Real photographs of your people, place and product do more for trust than any stock image. We plan the shot list and coordinate local photographers when a project calls for it.',
        includes: [
          'Business photography',
          'Product photography',
          'Service photography',
          'Brand-oriented visual content',
        ],
        deliverable: 'An edited image library for your website, profiles and campaigns.',
      },
    ],
    outcomes: {
      heading: 'What a steady presence gives you',
      items: [
        {
          title: 'Customers arrive reassured',
          body: 'They have seen your work, your team and your answers before they send the first message.',
        },
        {
          title: 'Content you can use more than once',
          body: 'One shoot or interview feeds your feed, your website, your ads and your sales conversations.',
        },
        {
          title: 'Your evenings back',
          body: 'The month is planned and approved in one sitting, so posting stops being a daily chore.',
        },
      ],
    },
    related: [
      {
        slug: 'performance-marketing',
        reason: 'Posts that do well organically make strong ads. We put budget behind what has already worked.',
      },
      {
        slug: 'branding-creative',
        reason: 'A defined visual identity is what makes a feed recognizable without the logo.',
      },
    ],
    cta: {
      heading: 'Send us your account and an honest opinion of it',
      body: 'Tell us what you post now and what you wish it did for the business. We will suggest where to take it next.',
    },
  },
  {
    slug: 'performance-marketing',
    number: '05',
    piece: 5,
    name: 'Performance Marketing',
    summary: 'Meta and Google advertising measured by enquiries and customers.',
    meta: {
      title: 'Performance Marketing, Meta and Google Ads',
      description:
        'Meta Ads management, Google Ads management and lead generation campaigns with proper conversion tracking. Performance marketing for SMEs that need to see where budget goes.',
    },
    hero: {
      title: 'Performance marketing you can trace to an enquiry',
      lead: 'Google and Meta campaigns planned, tracked and improved around one question: what did this bring in?',
    },
    overview: {
      heading: 'An ad is one step out of five',
      body: [
        'When a campaign disappoints, the ad gets the blame. Often the real problem is the page behind it, a form that is too long, or an enquiry that waited two days for a reply.',
        'We look after the whole path. That means setting up tracking before spending, matching each ad to a page that continues the same message, and checking with you which leads turned into customers. Your ad accounts and data stay in your name.',
      ],
    },
    signals: {
      heading: 'Time to talk if',
      items: [
        'You boost posts and hope for the best.',
        'You know what you spent, and not what it produced.',
        'Leads come in, but most are the wrong fit.',
        'A new branch, service or season needs enquiries soon.',
      ],
    },
    offeringsHeading: 'Campaigns, and the work that makes them pay',
    offerings: [
      {
        id: 'meta-ads',
        name: 'Meta Advertising',
        description:
          'Facebook and Instagram campaigns for creating demand among people who are not searching yet. We test different messages and creative, keep what works and retire the rest quickly.',
        includes: [
          'Facebook Ads',
          'Instagram Ads',
          'Campaign planning',
          'Audience targeting',
          'Creative testing',
          'Campaign optimization',
        ],
        deliverable: 'Live campaigns with a testing plan and regular creative updates.',
      },
      {
        id: 'google-ads',
        name: 'Google Advertising',
        description:
          'Search campaigns for people looking for your service right now. We choose keywords by intent, exclude the ones that waste money, and use Display only where it has a clear job to do.',
        includes: [
          'Google Search Ads',
          'Google Display Ads where relevant',
          'Search campaign management',
          'Keyword targeting',
          'Conversion tracking',
        ],
        deliverable: 'A structured Google Ads account with working conversion tracking.',
      },
      {
        id: 'lead-generation',
        name: 'Lead Generation Campaigns',
        description:
          'Campaigns designed from the enquiry backwards. We agree what a good lead looks like, then align the offer, the page, the form and the follow-up to attract more of them.',
        includes: [
          'Lead acquisition strategy',
          'Campaign funnels',
          'Landing page alignment',
          'Enquiry generation',
          'Lead quality optimization',
        ],
        deliverable: 'A complete campaign funnel, from ad to landing page to follow-up.',
      },
      {
        id: 'performance-monitoring',
        name: 'Performance Monitoring',
        description:
          'Reports that lead to decisions. We track cost and quality of enquiries, explain what changed, and recommend where the next part of the budget should go.',
        includes: [
          'Campaign analysis',
          'Conversion tracking',
          'Budget monitoring',
          'Reporting',
          'Continuous optimization',
        ],
        deliverable: 'A regular performance review with recommendations you can act on.',
      },
    ],
    outcomes: {
      heading: 'What well-run campaigns give you',
      items: [
        {
          title: 'A budget you can explain',
          body: 'You can see what each channel costs and what it returns, so spending more or less becomes a business decision.',
        },
        {
          title: 'Better leads as well as more of them',
          body: 'Feedback from your sales team goes back into targeting, which improves who gets in touch.',
        },
        {
          title: 'Enquiries when you need them',
          body: 'Campaigns can be timed to a launch, a quiet period or a new location.',
        },
      ],
    },
    related: [
      {
        slug: 'website-digital-experience',
        reason: 'A focused landing page is often the cheapest way to improve the results of a campaign.',
      },
      {
        slug: 'business-automation',
        reason: 'Paid leads go cold quickly. Automated replies and routing protect the money spent on them.',
      },
    ],
    cta: {
      heading: 'Bring us your numbers, or your lack of them',
      body: 'Tell us what you spend on ads today and what a new customer is worth. We will tell you if it makes sense to spend more.',
    },
  },
  {
    slug: 'business-automation',
    number: '06',
    piece: 6,
    name: 'Business Automation & Integrations',
    summary: 'WhatsApp, chatbots and workflows that stop enquiries slipping through.',
    meta: {
      title: 'Business Automation and WhatsApp Integration',
      description:
        'WhatsApp Business API integration, website chatbots, enquiry handling and CRM workflow automation for clinics, service firms and growing SMEs.',
    },
    hero: {
      title: 'Business automation that stops enquiries going cold',
      lead: 'We connect WhatsApp, your website forms and your customer records, so every enquiry gets a prompt reply and an owner.',
    },
    overview: {
      heading: 'Start with the job your team repeats all day',
      body: [
        'Copying form submissions into a spreadsheet. Sending the same price list. Asking every new contact the same four questions. None of it is difficult, but it takes hours each week, and the busiest days are when things get missed.',
        'We map how enquiries move through your business today and automate the parts that follow a rule. Anything that needs judgement, care or a personal answer stays with your people, who now have time for it.',
      ],
    },
    signals: {
      heading: 'You will notice the difference if',
      items: [
        'Messages arrive after hours and wait until morning.',
        'Enquiries live in WhatsApp, email and someone’s notebook.',
        'Nobody is sure who followed up with whom.',
        'Staff type the same answers many times a day.',
      ],
    },
    offeringsHeading: 'Practical systems, built around tools you know',
    offerings: [
      {
        id: 'whatsapp-integration',
        name: 'WhatsApp Business Integrations',
        description:
          'For many customers, WhatsApp is the front desk. We set it up to greet people, answer routine questions and collect details, then bring in a colleague at the right moment.',
        includes: [
          'WhatsApp enquiry workflows',
          'WhatsApp Business API integrations',
          'Automated responses',
          'Customer communication workflows',
        ],
        deliverable: 'A working WhatsApp enquiry flow, with approved message templates.',
      },
      {
        id: 'chatbots',
        name: 'Chatbot & Enquiry Automation',
        description:
          'A website assistant that handles common questions and asks a few useful ones back. It tells visitors it is automated, and it hands over to a person when it should.',
        includes: [
          'Website chatbots',
          'Automated enquiry handling',
          'Lead qualification workflows',
          'Customer interaction automation',
        ],
        deliverable: 'A configured chatbot trained on your services and your real questions.',
      },
      {
        id: 'workflow-automation',
        name: 'Business Workflow Automation',
        description:
          'The connections behind the scenes. A form submission creates a contact, assigns it, notifies someone and sets a reminder, without anyone copying and pasting.',
        includes: [
          'Lead management workflows',
          'Form and enquiry integrations',
          'CRM-oriented workflows',
          'Cross-platform integrations',
        ],
        deliverable: 'Documented, connected workflows that your team can see and adjust.',
      },
    ],
    outcomes: {
      heading: 'What changes in the working day',
      items: [
        {
          title: 'First replies in minutes',
          body: 'Customers hear back while they are still interested, including in the evening and at weekends.',
        },
        {
          title: 'One place to see every enquiry',
          body: 'Each lead has a status and an owner, so follow-up no longer depends on memory.',
        },
        {
          title: 'Time for the work that needs people',
          body: 'Your team spends less of the day copying, pasting and repeating, and more of it with customers.',
        },
      ],
    },
    related: [
      {
        slug: 'performance-marketing',
        reason: 'More enquiries only help if each one is answered. Build the follow-up before you raise the budget.',
      },
      {
        slug: 'website-digital-experience',
        reason: 'Forms, booking and chat work best when they are designed into the website from the beginning.',
      },
    ],
    cta: {
      heading: 'Describe the task your team is tired of',
      body: 'Walk us through what happens when an enquiry comes in. We will point out which steps can run by themselves.',
    },
  },
  {
    slug: 'founder-growth',
    number: '07',
    piece: 7,
    name: 'Founder Branding & Business Growth',
    summary: 'Personal branding, LinkedIn, business development and growth consulting.',
    meta: {
      title: 'Founder Branding, LinkedIn and Growth Consulting',
      description:
        'Personal branding and LinkedIn growth for founders, plus lead generation support and digital growth consulting for businesses planning their next stage.',
    },
    hero: {
      title: 'Founder branding and growth, built on what you already know',
      lead: 'We help founders share their expertise in public, and help their businesses turn that attention into opportunities.',
    },
    overview: {
      heading: 'People look up the founder before they trust the company',
      body: [
        'Investors, partners, senior hires and bigger clients all do it. What they find is often a half-finished LinkedIn profile that undersells years of experience.',
        'We help you decide what you want to be known for and say it regularly, in your own words. Alongside that, we work on the commercial side: who you should be talking to, how to reach them, and which digital channels deserve your next investment.',
      ],
    },
    signals: {
      heading: 'Made for founders who',
      items: [
        'Win business in the room, and are invisible outside it.',
        'Rely on referrals and want a second source of work.',
        'Have plenty of opinions and never find time to write them down.',
        'Need an outside view on what to do next, and in what order.',
      ],
    },
    offeringsHeading: 'For the person, and for the pipeline',
    offerings: [
      {
        id: 'personal-branding',
        name: 'Personal Branding',
        description:
          'We find the overlap between what you know, what you enjoy talking about and what your market cares about. That becomes your position, and a guide to what you publish.',
        includes: [
          'Founder positioning',
          'Personal brand strategy',
          'Digital presence development',
          'Content direction',
        ],
        deliverable: 'A founder positioning guide and a consistent set of public profiles.',
      },
      {
        id: 'linkedin-growth',
        name: 'LinkedIn Growth',
        description:
          'A profile that explains your value quickly, and posts that sound like you. We draw the ideas out through conversation, draft and edit them, and you approve every word.',
        includes: [
          'LinkedIn profile optimization',
          'Content strategy',
          'Founder-led content',
          'Audience development',
          'Professional positioning',
        ],
        deliverable: 'A rewritten profile and a regular schedule of posts in your voice.',
      },
      {
        id: 'business-development',
        name: 'Lead Generation & Business Development Support',
        description:
          'We research who buys what you sell, build a focused list and plan outreach that respects their time. Visibility then has a pipeline to feed.',
        includes: [
          'Target audience research',
          'Prospect identification',
          'Outreach strategy',
          'Lead generation systems',
          'Pipeline-oriented digital strategies',
        ],
        deliverable: 'A qualified prospect list, outreach messages and a way to track replies.',
      },
      {
        id: 'growth-consulting',
        name: 'Digital Growth Consulting',
        description:
          'An outside review of your whole digital presence, followed by a plan in priority order. Useful when you have ten possible projects and budget for three.',
        includes: [
          'Digital presence audits',
          'Growth opportunity identification',
          'Digital strategy development',
          'Channel planning',
          'Ongoing strategic guidance',
        ],
        deliverable: 'An audit and a sequenced growth plan, with regular reviews if you want them.',
      },
    ],
    outcomes: {
      heading: 'What visible expertise leads to',
      items: [
        {
          title: 'Warmer first meetings',
          body: 'People arrive having read your thinking, so the conversation starts further along.',
        },
        {
          title: 'Opportunities beyond your network',
          body: 'Referrals reach the people your contacts know. Published expertise reaches the ones they do not.',
        },
        {
          title: 'A plan you can follow',
          body: 'You know which channel comes next and why, and can say no to the rest.',
        },
      ],
    },
    related: [
      {
        slug: 'branding-creative',
        reason: 'The founder and the company should sound related. Positioning both together keeps the story straight.',
      },
      {
        slug: 'social-media-content',
        reason: 'One recorded conversation with a founder can supply posts, short videos and articles.',
      },
    ],
    cta: {
      heading: 'Tell us what you want to be known for',
      body: 'A thirty-minute call is enough to work out if founder branding, outreach or a wider growth plan should come first.',
    },
  },
];

export const serviceSlugs = services.map((service) => service.slug);

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function serviceHref(slug: ServiceSlug) {
  return `/services/${slug}`;
}
