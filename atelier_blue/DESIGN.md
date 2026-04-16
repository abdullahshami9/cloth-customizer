# Design System Philosophy: The Tailored Canvas

This design system is built for a fashion customization platform that demands the precision of a high-end atelier and the effortless usability of a modern digital tool. While inspired by the functional clarity of Google’s design language, we are moving beyond "standard" UI. 

Our **Creative North Star is "The Tailored Canvas."** We treat the screen as a luxury editorial space where white space is not "empty," but a deliberate structural element. We replace rigid grids with intentional asymmetry and trade harsh borders for sophisticated tonal shifts. This is a system that feels bespoke, trustworthy, and invisibly premium.

---

## 1. Colors & Atmospheric Depth

The palette utilizes "Google Blue" (`primary: #005bc2`) as an authoritative anchor, surrounded by a sophisticated range of cool grays and architectural whites.

### The "No-Line" Rule
To achieve a premium, editorial feel, **1px solid borders are strictly prohibited for sectioning.** Boundaries must be defined through background color shifts or tonal transitions.
- Use `surface_container_low` for secondary content areas sitting on a `surface` background.
- Use `surface_container_highest` only for small, high-contrast utility elements.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of fine, heavy-weight paper. 
- **The Base:** `surface` (#f8f9fa).
- **The Inset:** Use `surface_container_lowest` (#ffffff) to make interactive cards "pop" subtly.
- **The Depth:** Nest a `surface_container` element inside a `surface_container_low` area to create immediate visual hierarchy without a single line of CSS border.

### The "Glass & Gradient" Rule
To add "soul" to the minimalist aesthetic:
- **Glassmorphism:** For floating navigation or overlays, use `surface_container_low` at 80% opacity with a `backdrop-filter: blur(20px)`. This integrates the component into the environment rather than making it look "pasted on."
- **Signature Textures:** Main CTAs and Hero backgrounds should utilize a subtle linear gradient (135°) transitioning from `primary` (#005bc2) to `primary_container` (#4d8efe). This adds a three-dimensional richness that flat color cannot replicate.

---

## 2. Typography: The Editorial Voice

We use a high-contrast typographic scale to establish a clear narrative.

| Level | Token | Font Family | Size | Character |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | `display-lg` | Plus Jakarta Sans | 3.5rem | Architectural, bold, fashion-forward. |
| **Headline** | `headline-md` | Plus Jakarta Sans | 1.75rem | Clear, confident, and rhythmic. |
| **Title** | `title-lg` | Inter | 1.375rem | Professional and functional. |
| **Body** | `body-md` | Inter | 0.875rem | Optimized for long-form readability. |
| **Label** | `label-sm` | Inter | 0.6875rem | Utilitarian, all-caps for metadata. |

**The Signature Look:** Always pair a large `display-lg` headline with generous leading (1.2) and significant `body-md` white space. This creates an "Editorial Asymmetry" where text feels like it’s breathing.

---

## 3. Elevation & Depth

In this design system, we do not use "shadows" in the traditional sense; we use **Ambient Light.**

- **Tonal Layering:** Priority depth is achieved by stacking. A `surface_container_lowest` card sitting on a `surface_container_low` section creates a soft, natural lift.
- **Ambient Shadows:** When a floating effect is required (e.g., a "Confirm Selection" FAB), use a large blur (24px to 40px) with low-opacity (4%-8%). The shadow color must be a tinted version of `on_surface` rather than pure black to mimic natural light.
- **The "Ghost Border" Fallback:** If a border is essential for accessibility (e.g., in a high-density customization matrix), use a **Ghost Border**: the `outline_variant` token at 15% opacity. Never use 100% opaque borders.

---

## 4. Components

### Buttons: The Tactile Interaction
- **Primary:** Gradient from `primary` to `primary_dim`. Roundedness: `full`. No shadow. On hover, apply a subtle inner-glow.
- **Secondary:** Surface-tinted. Use `secondary_container` with `on_secondary_container` text.
- **Tertiary:** Text only, using `primary` color, with a `0.5rem` (sm) rounded hover state in `surface_container_high`.

### Cards & Customization Containers
- **Forbid Dividers:** Do not use lines to separate "Fabric Selection" from "Sizing." Use vertical white space or a subtle shift from `surface` to `surface_container_low`.
- **Corner Radius:** Use `xl` (1.5rem) for large containers and `md` (0.75rem) for internal interactive elements to create a nested, "fitted" look.

### Interactive Swatches (Fashion Specific)
- **Selection State:** Use a `primary` ring with a `2px` white "breath" gap between the swatch and the ring.
- **States:** Hovering over a customization option should elevate the card from `surface_container` to `surface_container_lowest` with an ambient shadow.

### Input Fields
- **Styling:** Use the "Ghost Border" approach. A soft `surface_container_high` fill with no border. On focus, transition to a `2px` `primary` bottom-bar or a very subtle `primary` ghost-glow.

---

## 5. Do’s and Don’ts

### Do:
- **Embrace Asymmetry:** Allow images to bleed off-center to create a sense of movement.
- **Layer for Importance:** Use `surface_container_lowest` (pure white) for the most important interactive elements.
- **Trust the Type:** Let the typography scale do the work of a divider.

### Don’t:
- **Don’t use 100% Black:** Avoid `#000000` for text or shadows. Use `on_surface` (#2d3335) for a softer, more premium look.
- **Don’t Over-elevate:** If everything has a shadow, nothing is important. Use tonal layering first.
- **Don’t Crowd the Content:** If a component feels "tight," double the padding. In this design system, space is luxury.

---

## 6. Accessibility & Trust
While we prioritize a high-end aesthetic, usability is the foundation of trust. 
- Ensure all `primary` on `surface` combinations pass WCAG AA contrast ratios.
- All interactive targets (chips, buttons) must maintain a minimum hit area of 48dp, even if the visual "chip" appears smaller through the use of `label-md` and generous internal padding.