# Md Asif — UI/UX Designer Portfolio

A premium, single-page portfolio built with **Vue 3**, **Vite**, and **SCSS**.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Editing content

Almost everything on the site — name, contact info, social links, services,
portfolio projects, testimonials, tools, and process steps — is centralized in:

```
src/data/content.js
```

Edit that file and the whole site updates. No need to touch individual components
for copy changes.

## Replacing the portrait

The hero image currently uses a placeholder from Unsplash. To use your own photo:

1. Drop your image into `src/assets/images/` (create the folder if needed).
2. Import it in `src/data/content.js` and set `profile.portrait` to the import,
   or simply point `profile.portrait` at a hosted image URL.

## Replacing project images

Portfolio and case-study images live in `src/data/content.js` under
`portfolioProjects` and `caseStudy`. Swap the `image` URLs for your own project
screenshots (ideally exported as optimized WebP/AVIF for best performance).

## Wiring up the contact form

The contact form (`src/components/Contact.vue`) is frontend-only and currently
just simulates a successful submission. To connect it to a real backend:

1. Open `src/components/Contact.vue`.
2. Find the `handleSubmit` function — the `setTimeout` block is a placeholder.
3. Replace it with a real request, e.g.:

```js
await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
});
```

Or connect it to a form service like Formspree, Resend, or your own API route.

## Favicon

`public/favicon.svg` is a simple gradient "MA" mark. Replace it with your own
SVG or PNG at the same path (update the `<link rel="icon">` in `index.html` if
you switch to a different file format).

## SEO

Title, meta description, Open Graph tags, and structured data live in
`index.html`. Update the placeholder domain (`mdasif-design.com`) once you have
a live URL, and update `public/robots.txt` and `public/sitemap.xml` to match.

## Project structure

```
src/
├── components/       # one component per section
├── composables/       # scroll-reveal + animated counter logic
├── data/content.js    # ← all editable site content lives here
├── assets/styles/      # design tokens (_tokens.scss) + base styles
├── App.vue
└── main.js
```
