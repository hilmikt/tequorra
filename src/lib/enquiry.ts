import { services } from '@/data/services';
import { site } from './site';

/** Enquiry form rules, shared by the browser and the server action. */

export const UNSURE = 'not-sure';

export const serviceOptions = [
  ...services.map((service) => ({ value: service.slug as string, label: service.name })),
  { value: UNSURE, label: 'Not sure yet' },
];

export type Enquiry = {
  name: string;
  business: string;
  email: string;
  website: string;
  services: string[];
  details: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

const limits = { name: 100, business: 140, email: 200, website: 300, details: 4000 } as const;

const text = (data: FormData, key: string) => String(data.get(key) ?? '').trim();

export function readEnquiry(data: FormData): Enquiry {
  return {
    name: text(data, 'name'),
    business: text(data, 'business'),
    email: text(data, 'email'),
    website: text(data, 'website'),
    services: data.getAll('services').map(String),
    details: text(data, 'details'),
  };
}

export function validateEnquiry(enquiry: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const allowed = new Set(serviceOptions.map((option) => option.value));

  if (!enquiry.name) errors.name = 'Enter your name.';
  if (!enquiry.business) errors.business = 'Enter your business name.';
  if (!enquiry.email) errors.email = 'Enter your email address so we can reply.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email))
    errors.email = 'Check the email address. It should look like name@company.com.';
  if (enquiry.website && !/^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(enquiry.website))
    errors.website = 'Check the website address. It should look like company.com.';
  if (enquiry.services.length === 0 || enquiry.services.some((value) => !allowed.has(value)))
    errors.services = 'Choose at least one service, or "Not sure yet".';
  if (enquiry.details.length < 10)
    errors.details = 'Tell us a little about the project. A sentence or two is enough.';

  for (const key of Object.keys(limits) as (keyof typeof limits)[]) {
    if (enquiry[key].length > limits[key])
      errors[key] = `Keep this under ${limits[key]} characters.`;
  }

  return errors;
}

export function enquirySubject(enquiry: Enquiry) {
  // Line breaks are removed so user input can never add email headers.
  return `Project enquiry from ${enquiry.business}`.replace(/[\r\n]+/g, ' ');
}

export function enquiryText(enquiry: Enquiry) {
  const labels = serviceOptions
    .filter((option) => enquiry.services.includes(option.value))
    .map((option) => option.label);

  return [
    `Name: ${enquiry.name}`,
    `Business: ${enquiry.business}`,
    `Email: ${enquiry.email}`,
    `Website: ${enquiry.website || 'None given'}`,
    `Services: ${labels.join(', ')}`,
    '',
    'Project details:',
    enquiry.details,
  ].join('\n');
}

export function enquiryMailto(enquiry: Enquiry) {
  return `mailto:${site.email}?subject=${encodeURIComponent(enquirySubject(enquiry))}&body=${encodeURIComponent(enquiryText(enquiry))}`;
}
