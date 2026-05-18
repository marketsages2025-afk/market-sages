# Design System Specification: Editorial Precision

## 1. Overview & Creative North Star
**Creative North Star: "The Curated Gallery"**

This design system is built on the philosophy of intentionality and quiet authority. It moves away from the noisy, dense layouts of traditional SaaS platforms and toward an editorial, high-end digital experience. By leveraging extreme whitespace (the "spacious grid"), high-quality Manrope typography, and a "light-on-light" color palette, we create an atmosphere of premium service and professional calm.

The design breaks the "generic template" look by prioritizing **Asymmetric Air**. Do not feel obligated to fill every corner of a container. Instead, use the expansive `surface` to frame content as if it were a singular piece of art in a gallery.

---

## 2. Colors
Our palette is a sophisticated range of cool grays and muted slates, designed to feel breathable and "airy."

### Tonal Foundations
- **Primary (`#565e74`)**: Reserved for high-signal moments—brand-defining CTAs and active states.
- **Surface (`#f7f9fb`)**: The canvas. This is a bright, "off-white" that provides more warmth than pure hex white.
- **On-Surface (`#2a3439`)**: Our primary text color. It is a deep charcoal rather than black, ensuring soft contrast that remains legible.

### The "No-Line" Rule
Standard UI relies on `1px` borders to separate content. In this system, **borders are prohibited for sectioning.** Boundaries must be defined through background tonal shifts. Use `surface-container-low` (`#f0f4f7`) to define a section against a `surface` background. 

### Surface Hierarchy & Nesting
Treat the UI as physical layers of fine paper:
- **Base Layer:** `surface` (`#f7f9fb`)
- **Nesting Tiers:** Use `surface-container-lowest` (`#ffffff`) for elevated cards to create a subtle "pop" without the need for heavy shadows.
- **Glass & Texture:** For floating navigation or hero elements, use `surface` with a 70% opacity and a `24px` backdrop-blur. Apply a subtle linear gradient from `primary` to `primary_container` for primary buttons to give them "soul."

---

## 3. Typography
We utilize **Manrope** exclusively. It is a modern geometric sans-serif that strikes a balance between technical precision and organic warmth.

- **Display Scale (`display-lg`: 3.5rem / `display-md`: 2.75rem)**: Used for high-impact hero statements. Letter-spacing should be set to `-0.02em` to feel tighter and more premium.
- **Headline Scale (`headline-lg`: 2rem)**: Used for section headers. Ensure significant padding-bottom (at least `48px`) to allow the headline to breathe.
- **Title Scale (`title-lg`: 1.375rem)**: Used for service card titles. These should be semi-bold to establish immediate hierarchy.
- **Body Scale (`body-lg`: 1rem)**: Used for general descriptions. Line-height must be generous (1.6x) to maintain the editorial feel.
- **Label Scale (`label-md`: 0.75rem)**: Used for overlines or small metadata. Always use `uppercase` with `0.05em` letter-spacing for these small elements.

---

## 4. Elevation & Depth
Depth in this system is achieved through **Tonal Layering**, not structural lines.

- **The Layering Principle:** To create a "card" effect, place a `surface-container-lowest` (`#ffffff`) object on a `surface-container-low` (`#f0f4f7`) background. The difference is subtle but communicates elevation naturally.
- **Ambient Shadows:** If a card requires a "floating" state (e.g., on hover), use an extra-diffused shadow: `0px 20px 40px rgba(42, 52, 57, 0.06)`. The shadow color is a tint of our `on-surface` token, never pure black.
- **The Ghost Border:** If accessibility requires a stroke (e.g., in a high-contrast mode), use `outline_variant` at **15% opacity**. A solid, opaque border is a failure of the system's aesthetic.

---

## 5. Components

### Service Cards
- **Structure:** `xl` rounded corners (`1.5rem`). Background: `surface-container-lowest`. 
- **Iconography:** Icons should be minimal, housed in a `md` rounded container with a `surface-variant` background.
- **Spacing:** Forbid divider lines. Use `2.5rem` of internal padding to ensure content never feels "cramped."

### Buttons
- **Primary:** `full` (pill) shape. Background gradient: `primary` to `primary_dim`. Text: `on_primary`. 
- **Secondary:** `full` shape. Background: `secondary_container`. Text: `on_secondary_container`.
- **States:** On hover, primary buttons should slightly increase in shadow diffusion rather than changing color dramatically.

### Inputs & Fields
- **Container:** `surface_container_high`. No border.
- **Focus State:** A `2px` soft glow using `primary_fixed_dim` at 40% opacity. 
- **Typography:** Labels use `label-md` and sit above the input, never inside it.

### Selection Elements (Chips)
- Use `surface_container_highest` for unselected states and `primary` for selected. Forbid checkboxes within chips; let the background shift communicate the state.

---

## 6. Do's and Don'ts

### Do:
- **Use "White Space" as a Component:** Treat empty space as an intentional design element that guides the eye.
- **Embrace Subtle Contrast:** Rely on the difference between `#f7f9fb` and `#ffffff` to define shapes.
- **Tighten Leading on Heads:** Keep large display type compact to feel like a high-end magazine.

### Don't:
- **Don't use 1px Dividers:** Use vertical spacing or a change in `surface-container` tiers instead.
- **Don't use Vibrant Accents:** This system thrives on a professional, muted palette. Avoid using "Error Red" or "Success Green" unless absolutely necessary for functional feedback.
- **Don't Crowd the Grid:** If a service section has six items, ensure the grid gap is at least `32px` to `48px`.
- **Don't use Standard Drop Shadows:** Avoid the "Default CSS" look. Shadows must be wide, soft, and nearly invisible.