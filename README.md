# Tequorra

The Tequorra website. Built with Next.js (App Router), React, TypeScript and CSS Modules.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Environment variables

None are required to run or build the site. Set them in the hosting provider, or in `.env.local` for local work. Never commit them.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address of the site, for example `https://www.tequorra.in`. Used for canonical URLs, the sitemap and social images. Without it, the Vercel production domain is used. |
| `RESEND_API_KEY` | API key from [Resend](https://resend.com). Lets the contact form send email directly. |
| `ENQUIRY_FROM_EMAIL` | Sender address on a domain verified in Resend, for example `Tequorra website <website@tequorra.in>`. |
| `ENQUIRY_TO_EMAIL` | Optional. Where enquiries are delivered. Defaults to the address in `src/lib/site.ts`. |

Pages are prerendered, so redeploy after changing any of these.

## Contact form

The form has two modes, chosen at build time:

- **Direct sending**, when `RESEND_API_KEY` and `ENQUIRY_FROM_EMAIL` are both set. Visitors see a confirmation only after Resend accepts the message.
- **Email app**, when they are not. The form checks the details and opens a ready-written message in the visitor's own email app. It tells them that nothing has been sent yet.

There is a hidden spam trap but no rate limit. Add one at the hosting firewall if the form attracts abuse.

## Where things live

| Path | Contents |
| --- | --- |
| `src/lib/site.ts` | Contact details, links and navigation |
| `src/data/services.ts` | The seven service categories and all their copy |
| `src/data/projects.ts` | Portfolio projects |
| `src/data/home.ts` | Home page stages, principles, process and audiences |
| `src/lib/seo.ts` | Metadata and structured data |
| `src/components/brand/geometry.ts` | The logo mark and its seven pieces |
| `src/app/globals.css` | Colours, type scale and shared classes |
| `public/og` | Social share images, 1200 x 630 |

### Adding a project

Put a screenshot in `public/images/projects`, then add an entry to `src/data/projects.ts`. It appears on the work page and the home page.

### The design in brief

The logo mark divides into seven pieces, one for each service category. Those pieces are the symbols, the hero artwork and the diagrams. Type is Archivo, wide for headings. Colour is ink, paper and one marigold accent, which is used as a fill and never for text on a light background.
