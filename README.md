# Coyotee Detailing

The website for **Coyotee Detailing**, a mobile car detailing service in Dallas, Frisco, and McKinney. We come to you — the site presents the services, pricing, gallery, and FAQ, and routes visitors to book.

## What it includes

Single-page marketing site with these sections:

- **Hero** — headline, call to action, booking entry point
- **TrustBar** — credibility strip (ratings, guarantees)
- **About** — who Coyotee Detailing is and how mobile detailing works
- **Services** — full service menu, with a featured **System X Ceramic Coating** section (molecular-bond paint protection for gloss, hydrophobicity, and environmental resistance)
- **Gallery** — before/after and finished-work imagery
- **Pricing** — three packages:
  - **Basic — $99:** exterior wash, wheel cleaning, vacuum interior, window cleaning
  - **Standard — $189** (Most Popular): Basic plus hand wax, interior shampoo, leather conditioning, tire shine
  - **Premium — $299:** Standard plus clay bar treatment, engine bay detail, odor removal, ceramic sealant
- **Testimonials** — customer reviews
- **FAQ** — common questions answered
- **Contact** — booking/contact form
- **Footer** — navigation, service area, contact details

### Presentation

Dark theme (`#0B0B0F`), Inter typeface, gradient accents, Lucide icons throughout, smooth-scroll navigation, and hover/transition micro-interactions on cards and gallery images.

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript 5 · Tailwind CSS v4 · lucide-react · ESLint 9

## Getting started

```bash
git clone https://github.com/wizora-studio/coyoteedetailing.git
cd coyoteedetailing
npm install
npm run dev     # start the dev server at http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # lint
```

## Project structure

```
app/              # page.tsx (section composition), layout.tsx (metadata + fonts), globals.css
app/components/   # Navbar, Hero, TrustBar, About, Services, Gallery, Pricing, FAQ, Contact, Footer, Testimonials
public/           # static assets
images/           # site imagery
```

## Deployment

Deploys on Vercel. Connect the repository; every push to `main` builds and deploys automatically. No environment variables required.

---

Built by [Wizora Studio](https://wizora.studio)
