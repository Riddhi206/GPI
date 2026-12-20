# Ghatge Patil Industries Ltd. (GPI) — Web Application

A modern, minimalist web application for **Ghatge Patil Industries Ltd. (GPIL)**, rebuilt with all product specifications, division capabilities, certifications, corporate governance filings, sustainability metrics, and contact directories from [gpi.co.in](https://www.gpi.co.in/).

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4
- **Routing:** React Router v7
- **Icons:** Lucide React

## Key Sections & Features

- **Home:** Editorial hero carousel, industrial KPI strip (`10,000 MT/Mo` Foundry, `15,000 PSI` API Valves, `16.5 MW` Captive Wind & Solar, `65+ Years`), 4 core business verticals, tabbed engineering showcase, global footprint, customer showcases, and official certificates.
- **About Us:** Leadership (*Union of Minds*), Vision & Mission, business verticals, core strengths, **12 official certificates** with PDF links, and the **1960–2020** heritage timeline.
- **Foundry Division:** Plant I (Uchgaon) & Plant II (Kagal Five Star MIDC) HPML and Induction Melting specifications, Gray Iron (`FG 220/260/300`) & SG Iron (`SG 450/15`–`SG 700/2`) grades, 10 interactive facility profiles, core housing galleries, and a searchable/filterable catalog of **60 OEM castings** across 11 categories.
- **Oil & Gas Division:** Catalog and technical detail views for **14 API 6A & API 6D valves and actuators** (`HDX`, `PMX`, `DX`, `HX`, `HWX`, `PX`), pressure/temperature ratings, sizing matrices, testing/coating/NABL facilities, and API/CE/ISO PDF certificates.
- **Marine Division:** Technical comparison matrix and detail pages for **11 Hydraulic & Mechanical Marine Gearboxes and Marine PTOs** (`10–550 HP`) with IRS Type Approval PDFs.
- **Transmissions Division:** Sector-filterable catalog and detail pages for **8 Power Transmission products** including Posi Torque, BD-355 Torque Converter, Steering Clutches, TATRA Winch Drive, `KSD/KRG/SKFC` Fluid Couplings, and `GP-1060 CP`–`GP-3140 SP` Mechanical PTOs.
- **Corporate, ESG, Investors & Careers:**
  - **Sustainability & QHSE:** `3,000 MT/Month` Sand Reclamation & Captive Mining, `15 MW` Wind + `1.5 MW` Solar generation, and QHSE pillars.
  - **CSR:** CSR Committee and dated community activity galleries.
  - **Investor Relationships:** Board disclosures, IEPF Nodal Officer & Form IEPF-2/Dividend records, Form DPT-1 Fixed Deposit circulars, Form MGT-7 Annual Returns, 58th–66th AGM Notices, Environmental Clearances, Corporate Policies, and Code of Conduct.
  - **Careers & Contact:** Filterable directory of **14 job openings**, Plant I/II & Mumbai office maps, and division marketing/purchase directories.
- **Utilities:** Global command search (`Ctrl/⌘ + K`), pre-filled division-routed Enquiry Modal, and legacy `.aspx` route redirects.

## Local Development

```powershell
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build production bundle
npm run build

# Preview production build locally
npm run preview
```

## GitHub Pages Deployment

Deployment is automated via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`:

1. In your GitHub repository, open **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. The workflow runs `tsc -b && vite build --base=/GPI/`, adds a `404.html` SPA fallback, and publishes `./dist` to GitHub Pages.

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD workflow
├── index.html                     # Entry HTML & typography fonts
├── src/
│   ├── components/                # Navbar, Footer, Layout, PageHeader, Modals, SmartImage
│   ├── data/                      # Structured company, product, PDF & corporate data
│   ├── pages/                     # Route views for all divisions and corporate pages
│   ├── App.tsx                    # Router configuration with subpath support
│   ├── index.css                  # Tailwind v4 & minimalist design tokens
│   └── main.tsx                   # Application entry point
├── package.json
├── tsconfig.json
└── vite.config.ts
```
