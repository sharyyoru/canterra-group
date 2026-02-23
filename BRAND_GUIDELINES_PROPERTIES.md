# Canterra Properties Brand Guidelines

## 1) Brand Positioning

Canterra Properties communicates elevated real estate experiences with clarity, confidence, and refinement. Messaging should balance aspiration with credibility.

### Brand Priorities
- Confident market presence
- Curated quality and presentation
- Client-focused guidance
- Clarity in listing and location details

### Core Message Direction
- "Thoughtfully curated properties with a quality-first standard."
- "A clear, trustworthy path to the right property decision."
- "Detail-driven property presentation with client care at every step."

---

## 2) Voice & Tone (Properties)

### Tone Profile
- Refined, welcoming, and confident
- Aspirational but grounded
- Informative and easy to scan
- Service-forward and trustworthy

### Copy Rules
- Lead with property value, location context, and practical differentiators.
- Keep listing and feature descriptions clear and specific.
- Avoid exaggerated luxury claims without substance.

### Example Style
- Prefer: "Contemporary residence with generous natural light and flexible living space."
- Avoid: "Unbelievably perfect dream home that changes everything forever."

---

## 3) Visual System (Properties)

Use existing app tokens only:
- `charcoal` `#382F2F`
- `orange` `#EE5246`
- `light-clay` `#D6D3D2`
- `white` `#FFFFFF`

### Usage Emphasis
- Maintain clean, high-contrast reading surfaces for listing clarity.
- Use **orange** for selective highlights, active filters, and primary CTAs.
- Use **light-clay** for filter/form backgrounds and subtle visual separation.

---

## 4) Typography & Layout

Follow global system styles:
- Inter as the primary font
- Heading/body metrics from `src/app/globals.css`

### Layout Character
- Visual clarity and quick scanning for property discovery
- Balanced whitespace with strong section rhythm
- Prominent but clean CTAs on cards and detail pages

### CTA Guidance
- Primary CTAs should be client-action focused:
  - "Schedule a Viewing"
  - "Request Property Details"

---

## 5) Component & UX Guidance

- Prioritize clear search/filter usability.
- Keep property cards clean with focused information hierarchy.
- Use imagery to support decisions, not distract from key facts.
- Ensure contact/lead forms remain short, clear, and trustworthy.

---

## 6) Accessibility & QA (Properties)

- Keep text contrast and button legibility strong.
- Ensure filters/forms are keyboard-friendly and clearly labeled.
- Validate responsive behavior for listing grids and detail views.
- Check listing metadata for consistency before publish.

---

## 7) Implementation Source of Truth

- Global tokens and typography: `src/app/globals.css`
- Font and metadata baseline: `src/app/layout.tsx`
- Properties pages: `src/app/properties/`
- Properties components: `src/components/properties/`
