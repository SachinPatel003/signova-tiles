# 01 — Product & Pages Scope

## Brand Overview

- **Brand:** Signova Tiles
- **Tagline:** Leading Ceramic Tile Experts
- **Location:** Ceramic City, Dalpur, Katwad Road, Near Ahmedabad, Ta. Prantij, Dist. Sabarkantha 383120, Gujarat, India
- **Established:** Since 2001 (25+ years)
- **Key Metrics:** `25+` Years of Ceramic Mastery · `450+` Curated Tile Designs · `350+` Authorized Dealers · `18+` Export Countries
- **Primary Contact:** `+91 6358097600`, `+91 82388 44499`, `info@signovatiles.com`, `pravin@signovatiles.com`

---

## Stitch Source Project

- **Project Title:** `Signova Tiles Website Redesign`
- **Project ID:** `8750578613481282318`
- **Design System Asset:** `Signova Tiles — Editorial Architectural` (`assets/canvas_node_node_17696098810730117062`)

---

## Route & Page Inventory (9 Pages)

| # | Stitch Screen Title | Next.js Route | Status | Priority |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Signova Tiles — Home | `/` | In Progress | Batch A |
| 2 | Signova Tiles — About Us | `/about` | Planned | Batch A |
| 3 | Signova Tiles — Contact Us | `/contact` | Planned | Batch A |
| 4 | Signova Tiles — Gallery & Collections | `/gallery` | Planned | Batch B |
| 5 | Signova Tiles — Catalogue | `/catalogue` | Planned | Batch B |
| 6 | Signova Tiles — Tiles Adhesive | `/tiles-adhesive` | Planned | Batch B |
| 7 | Signova Tiles — Tile Visualizer | `/visualizer` | Planned | Batch C |
| 8 | Signova Tiles — Blog | `/blog` | Planned | Batch C |
| 9 | Signova Tiles — Career | `/career` | Planned | Batch C |

---

## Home Page (`/`) Section Breakdown

The Home page implements the Stitch `SignovaHome` editorial layout in 8 main content sections (between the Sticky Header and Footer):

1. **Hero Section** — Dark architectural band (`#1A1C1F`), badge (`Ceramic City, Gujarat · Since 2001`), `display-lg` headline, primary CTA (`Explore Collections` -> `/gallery`), secondary CTA (`Download Catalogue` -> `/catalogue`), arched hero interior image (`4:5`), circular Marque Carving medallion, and `600×1200 MM · Rectified Porcelain` floating spec pill.
2. **Stats Strip** — Deep navy (`#0A3D6B`) 4-column metrics strip (`25+`, `450+`, `350+`, `18+`) with `tabular-nums`.
3. **About Signova** — Organic leaf-cropped (`shape-leaf`) studio photo paired with editorial heading (`25 Years of Craftsmanship Inspired by Nature`) and CTA to `/about`.
4. **Surface Collections (Seven Signature Finishes)** — Bento/grid showcase of 7 finishes with signature geometric crops (`shape-angle`, `shape-leaf`, `shape-arch`, `rounded-full`):
   - `Marque Carving` (featured 2-column card)
   - `Rock Matt`
   - `Silk Smooth`
   - `Wood`
   - `Continuity`
   - `High Gloss`
   - `Mountain`
5. **Why Signova** — 4 architectural value cards (`StepWise Non-Slip`, `Digital Scanning & Print`, `Design Expertise`, `Quality & Reliability`).
6. **Tile Visualizer Promo** — Deep navy split band promoting `/visualizer` with an angled (`shape-angle`) 16:9 room preview.
7. **Trusted By Strip** — 6 rounded pill badges for partner architects, builders, and hospitality groups (`AARAV INFRA`, `STUDIO VASTU`, `Saffron Hotels`, `KSHITIJ BUILD`, `Atelier Narmada`, `GULF STONE CO.`).
8. **Product Catalogues, Adhesive Teaser, Latest Blog & Enquiry CTA/Form:**
   - **Product Catalogues:** 4 specification cards (`600×600 Parking Tiles`, `600×1200 Glossy`, `Marco 600×1200`, `600×1200 Matt & Carving`) linking to `/catalogue`.
   - **Tiles Adhesive Teaser:** Circular studio crop + overview linking to `/tiles-adhesive`.
   - **Latest from Signova Blog:** 3 article cards (`Sep 20, 2024`, `Nov 12, 2025`, `Jan 08, 2026`) linking to `/blog`.
   - **Trade CTA + Enquiry Form:** Dealer/Distributor highlight card + interactive Web3Forms enquiry form (`Full Name`, `Phone Number`, `City`, `Role`, `Message`).

*(Note: Header and Footer are shared global chrome rendered via the root layout.)*
