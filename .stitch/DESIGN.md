---
name: Security-Grade Modernism
colors:
  surface: '#f4f6fb'
  surface-dim: '#e2e8f0'
  surface-bright: '#ffffff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8fafc'
  surface-container: '#f1f5f9'
  surface-container-high: '#e2e8f0'
  surface-container-highest: '#cbd5e1'
  on-surface: '#0f172a'
  on-surface-variant: '#475569'
  inverse-surface: '#0a192f'
  inverse-on-surface: '#ffffff'
  outline: '#cbd5e1'
  outline-variant: '#e2e8f0'
  surface-tint: '#0052cc'
  primary: '#0052cc'
  on-primary: '#ffffff'
  primary-container: '#deebff'
  on-primary-container: '#0040a8'
  inverse-primary: '#93c5fd'
  secondary: '#0a192f'
  on-secondary: '#ffffff'
  secondary-container: '#112240'
  on-secondary-container: '#cbd5e1'
  tertiary: '#6c5ce7'
  on-tertiary: '#ffffff'
  tertiary-container: '#efeffd'
  on-tertiary-container: '#5641e5'
  error: '#ef4444'
  on-error: '#ffffff'
  error-container: '#fef2f2'
  on-error-container: '#991b1b'
  background: '#f4f6fb'
  on-background: '#0f172a'
  surface-variant: '#ffffff'
  brand-navy: '#0a192f'
  brand-navy-light: '#112240'
  brand-navy-dark: '#020c1b'
  brand-blue: '#0052cc'
  brand-blue-hover: '#0747a6'
  brand-blue-light: '#deebff'
  brand-violet: '#6c5ce7'
  brand-violet-hover: '#5641e5'
  brand-violet-light: '#efeffd'
  brand-magenta: '#e84393'
  brand-magenta-light: '#fde8f3'
  success: '#10b981'
  success-bg: '#ecfdf5'
  success-border: '#a7f3d0'
  warning: '#f59e0b'
  warning-bg: '#fffbeb'
  warning-border: '#fde68a'
  danger: '#ef4444'
  danger-bg: '#fef2f2'
  danger-border: '#fecaca'
  info: '#3b82f6'
  info-bg: '#eff6ff'
  info-border: '#bfdbfe'
  purple: '#8b5cf6'
  purple-bg: '#f5f3ff'
  purple-border: '#ddd6fe'
  gold: '#f59e0b'
  silver: '#94a3b8'
  bronze: '#d97706'
typography:
  display-hero:
    fontFamily: Outfit
    fontSize: 36px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Outfit
    fontSize: 28px
    fontWeight: '800'
    lineHeight: '1.25'
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Outfit
    fontSize: 20px
    fontWeight: '700'
    lineHeight: '1.3'
    letterSpacing: -0.02em
  title-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '700'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '500'
    lineHeight: '1.5'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.55'
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.45'
  eyebrow:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.06em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.04em
rounded:
  xs: 0.25rem
  sm: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 20px
  xl: 24px
  2xl: 32px
  3xl: 48px
  4xl: 64px
  sidebar-width: 270px
  navbar-height: 64px
---

# IAKA HUB 360° — Design System Specification
**Origin**: Extracted directly from `./src` (`src/index.css`, `src/components/`, `src/views/`, `src/context/`)
**Target System**: Enterprise Innovation & Kaizen Repository (PERURI)
**Theme**: Security-Grade Modernism

---

## 1. Brand Identity & Aesthetic Vision

The design system is extracted from the enterprise codebase of **IAKA HUB 360°**, built for **PERURI (Perum Percetakan Uang Republik Indonesia)**.

The aesthetic fuses **Institutional Security Trust** with **High-Performance SaaS Precision**:
- **Corporate Modernism**: Clean grids, high-contrast information density, and structured typographic hierarchy.
- **Glassmorphism & Depth Layers**: Frosted backdrops (`backdrop-filter: blur(4px)` to `blur(12px)`) on modals, navigation drawers, and floating panels.
- **Security Printing Accents**: Subtle guilloche patterns, cryptographic hash indicators (`JetBrains Mono`), and anti-screenshot/print protection protocols.

---

## 2. Color Palette & Semantic System

### 2.1 Core Brand Colors
Extracted from `src/index.css` CSS variables (`:root`):
* `--brand-navy` (`#0A192F`): Master background for the fixed sliding sidebar, top-tier contrast surfaces, and institutional branding.
* `--brand-navy-light` (`#112240`): Elevated dark containers, drawer headers, and dark cards.
* `--brand-navy-dark` (`#020C1B`): Deep background shadows and high-contrast borders.
* `--brand-blue` (`#0052CC`): Primary interactive color for CTA buttons (`.btn-primary`), active tabs, focus rings (`#0052CC`), and brand gradients.
* `--brand-blue-hover` (`#0747A6`): Interactive hover state for primary controls.
* `--brand-blue-light` (`#DEEBFF`): Selected state backgrounds, focus halos, and secondary badges.
* `--brand-violet` (`#6C5CE7`): Accents for the Juri / Evaluation Center, AI similarity badges, and PERURI pill chips.
* `--brand-magenta` (`#E84393`): Accents for Admin PSP coordinators and breakthrough innovation categories.

### 2.2 Surface & Background Neutrals
* `--bg-main` (`#F4F6FB`): Page background canvas to reduce eye fatigue across data-heavy administrative tables.
* `--bg-surface` / `--bg-card` (`#FFFFFF`): Pure white surfaces for proposal cards, forms, and data tables.
* `--border-light` (`#E2E8F0`): Subtle 1px dividing lines for card outlines and section dividers.
* `--border-medium` (`#CBD5E1`): Border for form inputs, table headers, and outline buttons.

### 2.3 Semantic Status & Badges
Extracted from `StatusBadge.jsx` and `src/index.css`:
* **Success / Approved / Replicated / Clean**: Text `#065F46`, Bg `#ECFDF5`, Border `#A7F3D0` (Icon: `CheckCircle2`, `Star`).
* **Warning / Screening / Pending**: Text `#92400E`, Bg `#FFFBEB`, Border `#FDE68A` (Icon: `ShieldCheck`, `Clock`, `AlertTriangle`).
* **Danger / Rejected / High Similarity**: Text `#991B1B`, Bg `#FEF2F2`, Border `#FECACA` (Icon: `XCircle`, `AlertCircle`).
* **Info / Submitted / In Review / Rollout**: Text `#1E40AF`, Bg `#EFF6FF`, Border `#BFDBFE` (Icon: `Eye`, `Layers`, `FileText`).
* **Purple / Finalis / 16 Besar**: Text `#5B21B6`, Bg `#F5F3FF`, Border `#DDD6FE` (Icon: `Sparkles`, `Award`).
* **Podium Juara (Hall of Fame)**:
  * **Juara 1 (Emas)**: Gold Medal `#F59E0B`
  * **Juara 2 (Perak)**: Silver Medal `#94A3B8`
  * **Juara 3 (Perunggu)**: Bronze Medal `#D97706`

---

## 3. Typography Hierarchy

Extracted from `@import` fonts and font families in `src/index.css`:
* **Heading Font**: `Outfit`, sans-serif (`--font-heading`)
* **Body & UI Font**: `Plus Jakarta Sans`, -apple-system, BlinkMacSystemFont, sans-serif (`--font-sans`)
* **Monospace / Code**: `JetBrains Mono`, monospace (used for hashes, document IDs, and security checksums)

### Scale & Tracking Rules
* **Hero Display**: 36px (`2.25rem`), Weight 800, Line Height 1.2, Letter Spacing `-0.03em`
* **Section Title (H1/H2)**: 28px (`1.75rem`), Weight 800, Line Height 1.25, Letter Spacing `-0.025em`
* **Card Heading (H3/H4)**: 20px (`1.25rem`), Weight 700, Line Height 1.3, Letter Spacing `-0.02em`
* **Body Text**: 14px (`0.875rem`), Weight 400, Line Height 1.55
* **Form Labels**: 14px (`0.875rem`), Weight 600, Color `#0F172A`
* **Eyebrows / Badges**: 11px - 12px, Weight 600 - 700, Uppercase, Tracking `0.06em`

---

## 4. Spacing, Grids & Responsive Layouts

### 4.1 Base Spacing Scale
* `4px` base step: `xs: 4px`, `sm: 8px`, `md: 16px`, `lg: 20px`, `xl: 24px`, `2xl: 32px`, `3xl: 48px`, `4xl: 64px`.

### 4.2 Layout Dimensions
* **Max Container Width**: `1440px` (centered with `margin: 0 auto; padding: 2rem 1.5rem`).
* **Sidebar**: Fixed width `270px` (Collapsible sliding off-canvas drawer with smooth transition `0.3s cubic-bezier(0.4, 0, 0.2, 1)`).
* **Navbar**: Sticky top `0`, height `64px`, `z-index: 1100`, border-bottom `1px solid var(--border-light)`.

### 4.3 Responsive Breakpoints
* **Desktop Wide (`>= 1200px`)**: Page padding `2.25rem 2rem`, 2-column catalog grid (`.responsive-card-grid`), 5-column pipeline (`.pipeline-grid`).
* **Tablet / Small Laptop (`<= 1024px`)**: Sidebar transitions to fixed off-canvas overlay with backdrop filter (`rgba(10, 25, 47, 0.5)`), single-column responsive grids.
* **Mobile (`<= 768px`)**: Form rows collapse to 1 column, stat KPI grids reflow to 2 columns, table containers enable horizontal scrolling with `-webkit-overflow-scrolling: touch`.
* **Mobile Small (`<= 480px`)**: Single-column KPI cards and pipeline stages, reduced padding `1rem 0.65rem`.

---

## 5. Elevation, Shadows & Depth

Extracted from CSS shadow tokens in `src/index.css`:
* **`--shadow-xs`**: `0 1px 2px 0 rgba(0, 0, 0, 0.05)`
* **`--shadow-sm`**: `0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)` (Default card shadow)
* **`--shadow-md`**: `0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -2px rgba(0, 0, 0, 0.06)` (Hover lift state)
* **`--shadow-lg`**: `0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.05)`
* **`--shadow-xl`**: `0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.06)` (Modals & overlays)
* **`--shadow-glow`**: `0 0 20px rgba(0, 82, 204, 0.2)` (Active innovation glow)

---

## 6. Component Library Specifications

### 6.1 Buttons (`.btn`)
* **Primary (`.btn-primary`)**: Linear gradient `135deg, #0052CC 0%, #0040A8 100%`, color `#FFFFFF`, shadow `0 2px 4px rgba(0, 82, 204, 0.25)`, border-radius `8px`.
* **Secondary (`.btn-secondary`)**: Background `#F8FAFC`, border `1px solid #CBD5E1`, text `#0F172A`.
* **Violet (`.btn-violet`)**: Linear gradient `135deg, #6C5CE7 0%, #5641E5 100%`, white text.
* **Danger (`.btn-danger`)**: Background `#EF4444`, hover `#DC2626`.
* **Success (`.btn-success`)**: Background `#10B981`, hover `#059669`.
* **Outline (`.btn-outline`)**: Transparent background with `1px solid var(--border-medium)`.

### 6.2 Proposal Cards (`.card`)
* Border: `1px solid #E2E8F0` with smooth transition on hover (`border-color: #CBD5E1; transform: translateY(-2px); box-shadow: var(--shadow-md)`).
* Border-radius: `12px` (`--radius-md`).
* Padding: `1.5rem`.

### 6.3 Form Controls (`.form-control`)
* Border: `1px solid #CBD5E1`, border-radius `8px`, padding `0.625rem 0.875rem`.
* Focus State: Border color `#0052CC` with 3px focus ring `box-shadow: 0 0 0 3px rgba(0, 82, 204, 0.15)`.

### 6.4 Modals (`.modal-overlay` & `.modal-content`)
* Backdrop: `rgba(10, 25, 47, 0.65)` with `backdrop-filter: blur(4px)`.
* Content: Max width `680px`, max-height `90vh`, border-radius `16px` (`--radius-lg`), box-shadow `--shadow-xl`.

### 6.5 Security & Anti-Screenshot Protection
* Print Protection: `@media print { body, .protected-preview-paper, .modal-overlay, .app-container { display: none !important; } }`.
* Selection Protection: `user-select: none !important; -webkit-user-select: none !important;`.
