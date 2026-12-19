import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { serviceHref, services } from '@/data/services';
import { absoluteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl('/'), priority: 1 },
    { url: absoluteUrl('/services'), priority: 0.9 },
    ...services.map((service) => ({ url: absoluteUrl(serviceHref(service.slug)), priority: 0.8 })),
    {
      url: absoluteUrl('/work'),
      priority: 0.8,
      images: projects.map((project) => absoluteUrl(project.image.src)),
    },
    { url: absoluteUrl('/malaysia'), priority: 0.8 },
    { url: absoluteUrl('/about'), priority: 0.6 },
    { url: absoluteUrl('/contact'), priority: 0.7 },
    { url: absoluteUrl('/privacy'), priority: 0.1 },
  ];
}
