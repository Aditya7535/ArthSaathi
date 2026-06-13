---
name: Bharat Saral Finance
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#40493d'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#707a6c'
  outline-variant: '#bfcaba'
  surface-tint: '#1b6d24'
  primary: '#0d631b'
  on-primary: '#ffffff'
  primary-container: '#2e7d32'
  on-primary-container: '#cbffc2'
  inverse-primary: '#88d982'
  secondary: '#005db7'
  on-secondary: '#ffffff'
  secondary-container: '#64a1ff'
  on-secondary-container: '#003670'
  tertiary: '#884200'
  on-tertiary: '#ffffff'
  tertiary-container: '#ad5600'
  on-tertiary-container: '#ffeee6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a3f69c'
  primary-fixed-dim: '#88d982'
  on-primary-fixed: '#002204'
  on-primary-fixed-variant: '#005312'
  secondary-fixed: '#d6e3ff'
  secondary-fixed-dim: '#a9c7ff'
  on-secondary-fixed: '#001b3d'
  on-secondary-fixed-variant: '#00468c'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb786'
  on-tertiary-fixed: '#311300'
  on-tertiary-fixed-variant: '#723600'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 30px
  body-lg-mobile:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-margin: 20px
  gutter: 16px
  touch-target-min: 48px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 40px
---

## Brand & Style
The design system is built to serve everyday Indian users, many of whom may be first-time smartphone owners or individuals seeking financial clarity in a complex landscape. The brand personality is **dependable, neighborly, and transparent**. It prioritizes clarity over cleverness, drawing inspiration from the ubiquitous and successful interfaces of Google Pay and WhatsApp.

The visual style is **Modern-Institutional**: a blend of professional reliability (similar to DigiLocker) with the soft, approachable touch of a community-focused service. We avoid "High-Tech" tropes like neon, dark modes, or complex glassmorphism. Instead, the UI feels like a clean, physical ledger—stable, high-contrast, and easy to navigate under any lighting condition.

## Colors
The palette is grounded in the colors of progress and trust within the Indian context. 

- **Primary (Forest Green):** Represents growth, prosperity, and the agricultural backbone of the country. Used for primary actions and success states.
- **Secondary (Trust Blue):** Evokes the stability of national institutions and banking. Used for information and secondary navigational cues.
- **Tertiary (Earthy Orange):** A warm, sun-baked accent used sparingly for alerts or highlighting community-centric features.
- **Neutral/Background:** We use a "Clean White" base with "Pale Leaf" (#F1F8E9) or "Dust" (#EFEBE9) for section backgrounds to reduce eye strain.

**Background Illustrations:** Large, low-opacity (5-8%) line-art illustrations of village life, marketplaces, and nature are anchored to the bottom of main screens. These must not interfere with text readability.

## Typography
This design system utilizes **Inter** for its exceptional legibility and neutral, friendly tone. To ensure accessibility for all age groups, the base font size is set slightly larger than standard web defaults.

- **Contrast:** Always maintain a high contrast ratio (minimum 7:1 for body text) against backgrounds.
- **Weight:** Use Semi-Bold and Bold weights for headers to create a clear visual hierarchy that helps users scan information quickly.
- **Hierarchy:** Headlines are kept concise. Body text uses generous line-height to assist users who may have varying levels of literacy.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a focus on vertical stacking, optimized for single-handed mobile use. 

- **Grid:** A 4-column grid for mobile and a 12-column grid for desktop/tablet.
- **Margins:** Comfortable 20px side margins ensure content doesn't feel cramped near the edges of the screen.
- **Touch Targets:** A strict minimum of 48x48px for all interactive elements to accommodate different finger sizes and motor skills.
- **Hierarchy:** Elements are grouped into "Cards" or "Tiles" with clear vertical spacing (24px) to separate different topics or tasks.

## Elevation & Depth
Depth is conveyed through **Tonal Layers** and **Soft Containment** rather than heavy shadows.

- **Surfaces:** We use light grey or pale green borders (1px) to define cards.
- **Shadows:** Use a single "Soft Lift" shadow for primary floating buttons (FAB) or active cards: `0px 4px 12px rgba(0, 0, 0, 0.08)`.
- **Flat Priority:** Most interface elements should sit flat on the surface to maintain a simple, "printed" look that feels less intimidating to new tech users.

## Shapes
The design system uses a **Rounded** shape language to appear friendly and safe. 

- **Cards & Inputs:** Use a 0.5rem (8px) radius. This provides a soft look without wasting screen real estate.
- **Action Buttons:** Use a 1rem (16px) or fully rounded (pill) shape to clearly distinguish them from informational boxes.
- **Icons:** Encased in circular or soft-square containers to reinforce their importance as navigational aids.

## Components
Consistent component styling ensures the app feels like a single, cohesive tool.

- **Buttons:** Large, full-width "Primary" buttons in Forest Green. High-contrast white text. Use "Secondary" ghost buttons (Blue outline) for less urgent actions.
- **Cards:** White background with a 1px border (#E0E0E0). These are the primary containers for financial data, tips, and AI insights.
- **Input Fields:** Thick 2px borders when focused. Labels must always be visible (never use placeholder-only labels). 
- **Chips:** Used for quick filters or selecting common rupee amounts (e.g., ₹100, ₹500). Rounded corners and clear active states using the Secondary Blue.
- **Icons:** Two-tone or solid icons from a recognizable set (like Material Symbols). Icons should always be accompanied by a text label for clarity.
- **Progress Bars:** Thick, rounded bars using the Forest Green to celebrate progress in literacy modules or savings goals.