# Edura Corporate Website

The official Edura marketing website for schools and school proprietors.

**Brand:** Edura by Black-Box Tech  
**Tagline:** A Smarter Education Era.  
**Official email:** info@edura.us.ci

## Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- Framer Motion
- React Icons
- Poppins + Inter via `next/font`

## Run locally

```bash
npm install
npm run dev
```

The site runs on `http://localhost:3202`.

## Production build

```bash
npm run build
npm start
```

## Pages

- `/` — Home
- `/solutions` — Solution hub with anchored sections
- `/benefits` — Financial benefits and expense estimator
- `/platform` — Platform ecosystem, offline capability and implementation
- `/demo-apps` — Live portal links, portable app downloads and test-account request
- `/about` — Edura and Black-Box Tech
- `/demo` — Demo request via WhatsApp
- `/contact` — Contact and WhatsApp sales
- `/faq` — Sales objections and platform questions
- `/privacy`, `/terms` — Legal pages

## Live demos

`/demo-apps` links to the live portals at:

- `https://admin.edura.us.ci`
- `https://student.edura.us.ci`
- `https://staff.edura.us.ci`
- `https://web.edura.us.ci` (public demo school website, no login)

The Attendance APK and the portable Inventory and Offline CBT Windows apps are
hosted as public assets on the GitHub release `demo-apps-v1` in this repository.
The page links to the portable builds first, with installers as secondary
downloads. Test accounts are created manually by the Edura team through
WhatsApp; no demo credentials are published on the site.

`/admissions` redirects to `/demo`; school-specific admissions belong to the separate school website service.

## WhatsApp demo request

The demo form prepares a structured WhatsApp message and opens:

```text
https://wa.me/2349024787192?text=...
```

The default sales number lives in `lib/site.js`. Change `whatsappNumber` there, or set:

```env
NEXT_PUBLIC_EDURA_WHATSAPP=234XXXXXXXXXX
```

The official email is also defined in `lib/site.js`. There is no lead database: the request is only sent when the visitor presses send inside WhatsApp.

## Design direction

The corporate site deliberately shares the visual language of the Edura school
website and the admin platform rather than using a separate “startup” style:

- Deep navy `#012465`, bright blue `#004bb5`, gold `#fea919` and soft blue `#e8f0fb`
- Poppins display type, Inter body type
- White bordered cards, generous spacing, light blue section bands
- Real product screenshots in browser frames, not CSS mockups
- Gold used for accents and the primary conversion path, not for large gradients

## Screenshots

`public/screens/` contains real captures from the Edura ecosystem:

- Admin dashboard, payments, students and attendance
- Student and staff portals
- Offline CBT and desktop inventory
- The school website service

The screens contain sample/demo school data; the interface labels this on the
product tour. Replace or refresh the images in `public/screens/` when the
product UI changes.

## Content guardrails

- No fabricated school logos, client names or testimonials.
- No invented savings percentages or guaranteed profit claims.
- Financial outcomes are described as intended benefits, with the limitation
  stated on the Benefits page and in the Terms.
- The one-time implementation model and free school website are explained in
  the FAQ and implementation sections.

## Social share image

`public/og-edura.png` is a 1200 × 630 branded image using the current design and
a real dashboard screenshot. Update it if the product UI or sales number
changes.
# edura-corporate
