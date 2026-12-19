import type { ComponentType } from 'react';
import type { ServiceSlug } from '@/data/services';
import AfterHours from './AfterHours';
import BrandSpecimen from './BrandSpecimen';
import ContentMonth from './ContentMonth';
import EnquiryPath from './EnquiryPath';
import OneConversation from './OneConversation';
import SearchJourney from './SearchJourney';
import WebsiteTypes from './WebsiteTypes';

/** The section that makes each service page its own: one worked example per category. */
export const serviceFeatures: Record<ServiceSlug, ComponentType> = {
  'branding-creative': BrandSpecimen,
  'website-digital-experience': WebsiteTypes,
  'seo-content': SearchJourney,
  'social-media-content': ContentMonth,
  'performance-marketing': EnquiryPath,
  'business-automation': AfterHours,
  'founder-growth': OneConversation,
};
