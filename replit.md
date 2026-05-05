# Nixora — Nexora Labs LLC Website

A React + Vite marketing website for Nexora Labs LLC, a California-based custom software company.

## Tech Stack
- **Frontend**: React 19, React Router DOM, Vite 8
- **Backend**: Node.js (server.js) with MySQL2 for contact form storage
- **Styling**: CSS custom properties, Google Fonts (Space Grotesk + Inter)

## Run

```bash
npm run dev   # React + Vite dev server on port 5000
node server.js  # Legacy Node backend (optional, for /api/contact)
```

## Navigation Structure

- **Home** (`/`)
- **About Us** (`/about`)
- **Benefits** (`/benefits`)
- **Products** (`/products`) — dropdown with 9 sub-pages:
  - Field Staff Management (`/products/field-staff-management`)
  - Fleet Management (`/products/fleet-management`)
  - MDVR & Command Control (`/products/mdvr-command-control`)
  - Facility Management (`/products/facility-management`)
  - Perfect Store (`/products/perfect-store`)
  - Accident Prevention (`/products/accident-prevention`)
  - Corps Monitoring (`/products/corps-monitoring`)
  - Smart Irrigation (`/products/smart-irrigation`)
  - Waste Management (`/products/waste-management`)
- **Industries** (`/industries`) — dropdown with 6 sub-pages
- **Contact** (`/contact`)

## File Structure

```
src/
  main.jsx           — React entry point
  App.jsx            — Router + layout wrapper
  index.css          — Global styles, CSS variables, component styles
  components/
    Navbar.jsx       — Sticky navbar with hover dropdowns
    Footer.jsx       — 4-column footer
  pages/
    Home.jsx         — Full homepage with 7 sections
    About.jsx        — Company profile + detail table + principles
    Benefits.jsx     — 5 detailed benefit blocks
    Products.jsx     — Product overview grid
    Industries.jsx   — Industry overview grid
    IndustryDetail.jsx — Dynamic industry page (useParams)
    Contact.jsx      — Inquiry form + company details sidebar
    products/
      FieldStaff.jsx, FleetManagement.jsx, MDVR.jsx,
      FacilityManagement.jsx, PerfectStore.jsx, AccidentPrevention.jsx,
      CorpsMonitoring.jsx, SmartIrrigation.jsx, WasteManagement.jsx
```

## Company Details

- **Legal Name**: NEXORA LABS LLC
- **Address**: 3400 Cottage Way, Ste G2 #34672, Sacramento, California 95825 US
- **Email**: info@nxoralabs.com
- **Website**: nxoralabs.com
- **EIN**: 35-2955297
- **NAICS**: 541511 (Custom Computer Programming Services)

## Design System

- **Background**: `#060913` (near-black navy)
- **Surface**: `#0f1524`
- **Accent**: `#00f0ff` (cyan)
- **Text Muted**: `#94a3b8`
- **Fonts**: Space Grotesk (headings), Inter (body)
