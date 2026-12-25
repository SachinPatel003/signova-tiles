# 03 — Design System (`Signova Tiles — Editorial Architectural`)

Derived directly from Google Stitch project `8750578613481282318` (`Signova Tiles — Design System`).

---

## 1. Color Tokens

### Brand Accent
- `accent`: `#B91E14` (Terracotta Crimson)
- `on-accent`: `#FFFFFF`
- `accent-container`: `#FFEDEA`
- `on-accent-container`: `#690001`

### Light Theme (Default Site Surface)
- `light-primary`: `#0A3D6B` (Deep Architectural Navy)
- `light-on-primary`: `#FFFFFF`
- `light-primary-container`: `#D3E4FF`
- `light-on-primary-container`: `#001C38`
- `light-secondary`: `#515F74`
- `light-on-secondary`: `#FFFFFF`
- `light-secondary-container`: `#D5E3FC`
- `light-on-secondary-container`: `#0E1C2E`
- `light-background`: `#F9F9FD`
- `light-on-background`: `#1A1C1F`
- `light-surface`: `#FFFFFF`
- `light-surface-dim`: `#DADADE`
- `light-surface-container-lowest`: `#FFFFFF`
- `light-surface-container-low`: `#F3F3F8`
- `light-surface-container`: `#EEEDF2`
- `light-surface-container-high`: `#E8E8EC`
- `light-surface-container-highest`: `#E2E2E6`
- `light-on-surface`: `#1A1C1F`
- `light-on-surface-variant`: `#42474F`
- `light-outline`: `#737780`
- `light-outline-variant`: `#C3C6D0`
- `light-inverse-surface`: `#1A1C1F`
- `light-inverse-on-surface`: `#F1F0F5`

### Dark Theme Tokens
- `dark-primary`: `#A2C9FF` | `dark-on-primary`: `#00315B`
- `dark-primary-container`: `#0A3D6B` | `dark-on-primary-container`: `#D3E4FF`
- `dark-secondary`: `#B9C7DF` | `dark-on-secondary`: `#233144`
- `dark-secondary-container`: `#3A485B` | `dark-on-secondary-container`: `#D5E3FC`
- `dark-background`: `#121317` | `dark-on-background`: `#E2E2E6`
- `dark-surface`: `#121317` | `dark-surface-dim`: `#0C0E11`
- `dark-surface-container-lowest`: `#0C0E11`
- `dark-surface-container-low`: `#1A1C1F`
- `dark-surface-container`: `#1E2023`
- `dark-surface-container-high`: `#282A2D`
- `dark-surface-container-highest`: `#333538`
- `dark-on-surface`: `#E2E2E6` | `dark-on-surface-variant`: `#C3C6D0`
- `dark-outline`: `#8C919A` | `dark-outline-variant`: `#42474F`
- `dark-inverse-surface`: `#E2E2E6` | `dark-inverse-on-surface`: `#1A1C1F`

---

## 2. Typography

| Token | Family | Size | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `display-lg` | Playfair | `64px` | `600` | `70px` | `-1px` |
| `display-lg-mobile` | Playfair | `32px` | `600` | `38px` | `-0.5px` |
| `display-md` | Playfair | `48px` | `600` | `54px` | `-0.5px` |
| `display-md-mobile` | Playfair | `28px` | `600` | `34px` | `-0.25px` |
| `headline-lg` | Playfair | `36px` | `600` | `44px` | `-0.25px` |
| `headline-lg-mobile` | Playfair | `26px` | `600` | `32px` | `0px` |
| `headline-md` | Playfair | `28px` | `500` | `36px` | `0px` |
| `headline-sm` | Poppins | `20px` | `600` | `28px` | `0px` |
| `title-lg` | Poppins | `18px` | `600` | `26px` | `0px` |
| `title-md` | Poppins | `16px` | `500` | `24px` | `0.1px` |
| `body-lg` | Poppins | `16px` | `400` | `26px` | `0px` |
| `body-md` | Poppins | `14px` | `400` | `22px` | `0.1px` |
| `label-lg` | Poppins | `14px` | `500` | `20px` | `0.2px` |
| `label-md` | Poppins | `12px` | `500` | `16px` | `0.4px` |
| `label-sm` | Poppins | `12px` | `500` | `16px` | `0.5px` |
| `mono-sm` | Source Code Pro | `13px` | `500` | `18px` | `0px` |

---

## 3. Layout, Spacing, Radii & Shapes

- **Container:** `max-w-[1320px] mx-auto px-gutter-lg lg:px-page-margin`
- **Spacing:** `gutter-xs: 4px`, `gutter-sm: 8px`, `gutter-md: 16px`, `gutter-lg: 24px`, `gutter-xl: 32px`, `section-sm: 48px`, `section-md: 64px`, `section-lg: 96px`, `page-margin: 32px`
- **Radii:** `none: 0px`, `sm: 4px`, `DEFAULT: 6px`, `md: 8px`, `lg: 12px`, `full: 9999px`
- **Editorial Signature Crops:**
  - `.shape-arch`: `border-radius: 9999px 9999px 12px 12px;`
  - `.shape-leaf`: `border-radius: 48px 8px 48px 8px;`
  - `.shape-angle`: `clip-path: polygon(6% 0, 100% 0, 100% 90%, 94% 100%, 0 100%, 0 10%);`

---

## 4. Motion Tokens

- `state-change`: `150ms ease-out`
- `image-zoom`: `500ms cubic-bezier(0.22, 1, 0.36, 1)`
- `section-reveal`: `450ms cubic-bezier(0.22, 1, 0.36, 1)` (respects `prefers-reduced-motion: reduce`)
