# Design System Document: The Intelligent Surface

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Curator"**

This design system is built to transform the chaotic nature of digital clutter into a serene, curated gallery of information. We move beyond the "utilitarian SaaS" look by embracing **Soft Minimalism**—an approach that prioritizes cognitive ease through high-end editorial layouts. 

To break the "template" feel, we reject rigid grids in favor of **Intentional Asymmetry**. Larger display type should be paired with generous, offset whitespace (using our `16` or `20` spacing tokens) to create a sense of breathing room. Elements should feel like they are floating on a liquid medium rather than locked into a box. We use overlapping layers and a sophisticated scale of "Display" vs. "Body" typography to signal authority and intelligence.

---

## 2. Colors: Tonal Architecture
The palette is not just a set of colors; it is a tool for building depth without visual noise.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to define sections. Layout boundaries must be established solely through background color shifts. Use `surface-container-low` for secondary sections sitting on a `surface` background. If you feel the need for a line, use a wider margin of whitespace (`spacing-8`) instead.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of frosted glass.
- **Base Layer:** `surface` (#f7f9fb)
- **Primary Content Area:** `surface-container-lowest` (#ffffff) to provide a "lifted" feel.
- **Nested Controls:** Use `surface-container-high` (#e6e8ea) for utility bars or sidebars to create a "recessed" effect.

### Glass & Gradient Soul
- **Glassmorphism:** For floating modals or navigation bars, use `surface` with a 70% opacity and a `20px` backdrop-blur. This allows the primary brand blues to bleed through, softening the interface.
- **Signature Textures:** Main Action CTAs must use a linear gradient from `primary` (#0058bc) to `primary_container` (#0070eb) at a 135-degree angle. This adds a "jewel-like" premium finish that flat buttons lack.

---

## 3. Typography: The Editorial Voice
We utilize a dual-typeface system to balance professional intelligence with modern readability.

*   **Display & Headlines (Manrope):** Use `display-lg` and `headline-md` to anchor pages. These should be set with tighter letter-spacing (-0.02em) to feel cohesive and authoritative.
*   **Body & UI (Inter):** Use `body-md` for all functional text. Inter’s high x-height ensures readability even at the `label-sm` scale.
*   **Hierarchy Tip:** Always pair a `display-sm` headline with `body-lg` introductory text to create a high-contrast editorial "lead-in."

---

## 4. Elevation & Depth: Tonal Layering
In this system, depth is felt, not seen. We avoid heavy shadows in favor of ambient light.

*   **The Layering Principle:** Instead of a shadow, place a `surface-container-lowest` card on a `surface-container-low` background. This creates a natural "step" in the UI.
*   **Ambient Shadows:** For high-priority floating elements (e.g., AI Insight Cards), use: `0px 20px 40px rgba(25, 28, 30, 0.06)`. The shadow color is a tinted version of `on-surface` to ensure it feels like a natural obstruction of light.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility in input fields, use `outline-variant` at **15% opacity**. Never use a 100% opaque border.
*   **Rounding Scale:** Adhere strictly to the `DEFAULT` (1rem / 16px) for cards and `xl` (3rem) for large containers to maintain the "Soft" aesthetic.

---

## 5. Components: Fluid Primitives

### Buttons
- **Primary:** Gradient (`primary` to `primary_container`), `DEFAULT` rounding, white text.
- **Secondary:** `secondary_container` background with `on_secondary_container` text. No border.
- **Tertiary:** Ghost style. No background, `primary` text. Use `spacing-2` horizontal padding.

### Input Fields
- **Style:** `surface_container_lowest` background. 
- **Interaction:** On focus, the background transitions to `surface_bright` with a 2px `primary` "Ghost Border" at 20% opacity. 
- **Rounding:** `sm` (0.5rem) to differentiate functional inputs from decorative cards.

### Cards & Lists
- **The No-Divider Rule:** Forbid the use of horizontal rules (`<hr>`). 
- **Separation:** Use `spacing-4` (1.4rem) of vertical whitespace between list items. For complex lists, use alternating background tints: Item 1 (`surface`), Item 2 (`surface-container-low`).

### AI Insight Chips
- **Style:** Use `tertiary_fixed` (#ffdbcc) with `on_tertiary_fixed` text for AI-generated suggestions. This warm pop breaks the cool blue palette, signaling "Intelligence" and "Action."

---

## 6. Do's and Don'ts

### Do:
- **Do** use asymmetrical margins (e.g., `spacing-20` on the left, `spacing-12` on the right) for hero sections to create a premium editorial feel.
- **Do** use `9999px` (full) rounding for small tags and chips to make them feel like organic "pebbles."
- **Do** leverage `surface_dim` for footer areas to ground the application.

### Don't:
- **Don't** use pure black (#000000) for text. Use `on_surface` (#191c1e) to maintain the soft, high-end vibe.
- **Don't** use standard 1px borders. If you can't see the separation without a line, you need more whitespace or a tonal background shift.
- **Don't** crowd the interface. If a screen feels "busy," increase the spacing token by two levels (e.g., move from `spacing-6` to `spacing-10`).

---

## 7. Token Reference Summary

| Token Type | Value | Use Case |
| :--- | :--- | :--- |
| **Corner Radius** | `DEFAULT: 1rem` | Standard Cards, Modals |
| **Corner Radius** | `xl: 3rem` | Large Hero Sections, Containers |
| **Spacing** | `8: 2.75rem` | Standard Section Padding |
| **Elevation** | `Ambient` | `0 20px 40px rgba(25,28,30,0.06)` |
| **Primary Color** | `#0058bc` | Primary Brand/CTAs |
| **Surface Base** | `#f7f9fb` | Main App Background |