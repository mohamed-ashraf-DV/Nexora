# Nixora — Nexora Labs LLC Website

A React + Vite marketing website for Nexora Labs LLC, based in Nasr City, Egypt.

## Run & Operate

```bash
npm run dev   # React + Vite dev server on port 5000
node server.js  # Optional Node backend for /api/contact
```

Required env vars: none (frontend only; server.js uses MySQL if configured).

## Stack

- **Frontend**: React 19, React Router DOM, Vite 8
- **Styling**: CSS custom properties, DM Sans + Syne (Google Fonts)
- **Animations**: CSS keyframes, IntersectionObserver scroll reveal, AnimatedCounter component
- **Backend**: Optional Node.js + MySQL2 (server.js) for contact form

## Where things live

```
src/
  main.jsx              — React entry point
  App.jsx               — Router + layout
  index.css             — Design system, CSS variables, all global styles
  components/
    Navbar.jsx          — Click-based dropdown navbar (Products + Industries)
    Footer.jsx          — 4-column footer
    PageTransition.jsx  — Fade/slide page enter animation
    AnimatedCounter.jsx — IntersectionObserver-driven count-up
  pages/
    Home.jsx            — Homepage: video hero, stats, who we are, clients marquee, products, CTA
    About.jsx           — Company profile, detail table, principles
    Benefits.jsx        — 5 benefit blocks
    Products.jsx        — Product overview grid
    Industries.jsx      — Industry overview grid
    IndustryDetail.jsx  — Dynamic industry page (useParams)
    Contact.jsx         — Inquiry form + company details sidebar
    products/           — 9 individual product pages (shared ProductPage layout)
```

## Architecture decisions

- All dropdowns are click-based (not CSS hover) with outside-click dismissal via `useRef`
- Product pages share a single `ProductPage` function component inside each file (avoids a separate shared component while keeping each page self-contained)
- Background video in hero uses `autoPlay muted loop playsInline` for mobile Safari compatibility; dark overlay is always rendered so the page looks good even if video fails to load
- CSS scroll-reveal uses a single `IntersectionObserver` in a `useScrollReveal()` hook scoped to each page mount

## Product

- **Home**: Full-screen video hero → animated stats (38K users, 11 countries, 58 distributors, 12+ years) → Who We Are timeline (2009/2012/2018) → clients marquee (Doha, Dunkin' Donuts, Unionair, La Zurdé, Sanofi) → 9 product cards → delivery process → CTA
- **9 Product pages**: Field Staff, Fleet, MDVR, Facility, Perfect Store, Accident Prevention, Corps Monitoring, Smart Irrigation, Waste Management
- **6 Industry pages**: IT, Logistics, Maintenance, Package Delivery, FMCG, Pharmaceuticals
- **Contact**: Inquiry form + company sidebar (El Tayaran St, Nasr City / info@united-gs.org)

## User preferences

- Address: El Tayaran St, Nasr City
- Email: info@united-gs.org / Website: united-gs.org
- Accent color: `#4338ca` (indigo) with `#00f0ff` (cyan) used in hero accent text
- Fonts: Syne (headings/display), DM Sans (body)

## Gotchas

- Template literals inside JSX with `backgroundImage` must use string concatenation (`"url('" + bgImage + "')"`) — Vite's oxc parser rejects escaped backtick template literals
- The `PageTransition` component uses `useLocation` so it must be rendered inside a `<Router>` context
- Navbar dropdowns close on `location.pathname` change via a `useEffect`
