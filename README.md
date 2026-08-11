# Electro Mart

Electro Mart is a mini product showcase website built with Next.js, TypeScript, and Tailwind CSS. The theme is an electronics store featuring smartphones, laptops, headphones, smartwatches, cameras, and gaming devices.

## Project Setup

```bash
npx create-next-app@latest electro-mart
cd electro-mart
npm install
npm run dev
```
During the setup, select the following options:

TypeScript: Yes
ESLint: Yes
Tailwind CSS: Yes
Use src/ directory: No
Use App Router: Yes
Customize import alias: Yes

Open `http://localhost:3000` in your browser.

Useful checks:

```bash
npm run lint
npm run build
```

## Features Implemented

- Home page with hero section and featured products
- Product listing page with product grid, search, and category filtering
- Dynamic electronics product detail pages with image, description, specifications, rating, and price
- Cart page with add, remove, quantity update, subtotal, and persisted local cart state
- Login page with simple member session and guest checkout handling
- About/contact page
- Static product data with typed TypeScript models
- SEO metadata on core routes and dynamic product metadata
- Semantic HTML structure with clear heading hierarchy
- Responsive Tailwind CSS layout

## Architecture

- `app/` contains App Router pages and route-specific client components.
- `components/` contains reusable UI and state components such as `Header`, `ProductCard`, `ProductFilters`, and `CartProvider` etc.
- `lib/products.ts` centralizes typed electronics product data, category derivation, product lookup, and price formatting.
- Cart and user mode state are managed with React context and `localStorage` because this demo does not include a backend.
- Product detail pages are statically generated from local product data via `generateStaticParams`.

## AI Tools Utilized

- OpenAI Codex was used as the AI-assisted development partner for implementation, documentation, and verification.
- Local Next.js `16.3.0` docs in `node_modules/next/dist/docs/` were consulted before coding because this version has breaking App Router conventions.

## Assumptions and Limitations

- Product data is static and stored locally instead of coming from a live commerce API.
- Login is a front-end demo session only; no authentication provider or protected backend exists.
- Checkout is represented by cart summary UI and does not process payments.
- Electronics product images are generated local JPG assets for a self-contained assignment submission.

## AI Prompts Used

- Implement Home, Products, Product Details, Cart, Login, About, Contact pages, product search and category filtering using Next.js, TypeScript, and Tailwind CSS.
- Implement complete responsive design for mobile, tablet, desktop and other devices.
- Review and fix TypeScript, lint, build, responsive design issues and SEO metadata for all core pages.
