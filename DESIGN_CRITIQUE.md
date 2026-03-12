# Beacon Product Studio — Design Critique

**Perspective:** Senior product designer, design-studio lens. Focus on craft, consistency, and distinctiveness.

---

## 1. Visual inconsistencies

### Section headers
- **Capabilities:** Title + intro are **centered** (`text-center`); **Services, Why Beacon, Projects, Contact** are **left-aligned**. Same content type (title + optional intro) is treated differently without a clear rule. For a product studio, pick one: either all section intros centered (editorial) or all left-aligned (scannable). Recommendation: **left-align** all section headers and intros for a clearer, more confident rhythm; reserve center for the single CTA block only.

### Intro paragraph spacing
- **Capabilities:** `mt-6` between title and intro.
- **Services, Projects, Contact:** `mt-6` as well — consistent.
- **Why Beacon:** No intro paragraph, only title — fine, but the section feels heavier than others because there’s no breathing text between title and cards. Consider a short intro line or slightly more space below the title.

### Card internal spacing
- **Capabilities / Projects:** `p-8 lg:p-10` (32px / 40px).
- **Services / Why Beacon:** `p-8` only (32px).
- Cards are the same component family; padding should be **one rule** (e.g. `p-8 lg:p-10` everywhere) so the layout feels intentional, not ad hoc.

### Title → content spacing
- Most sections: `mt-16` then `lg:mt-20` for the grid.
- **Trust:** `mt-12` then `lg:mt-16` — tighter. Either give Trust a short intro (and use standard spacing) or document why it’s different. Right now it reads as inconsistent.

### Border radius
- Cards and inputs use `rounded-xl` (12px) in components; `.card-base` in CSS also uses `border-radius: 12px`. Buttons use 12px. **Consistent** — no change needed. Just keep one radius for “soft” UI (cards, inputs, buttons): 12px.

---

## 2. Spacing problems

### Horizontal padding
- Sections use `px-6 lg:px-8`. At 1200px max-width, 32px side padding is a bit tight for a “premium” feel. Consider **lg:px-10** or **lg:px-12** so content doesn’t sit on the glass. Navbar already uses `lg:px-8`; body content can afford slightly more.

### Footer
- Footer uses `py-16 md:py-20` while sections use `py-16 md:py-20 lg:py-[7.5rem]`. Footer feels a bit **light** vertically compared to section blocks. Either add `lg:py-[5rem]` (or similar) so the footer has a clear “block” weight, or keep it deliberately lighter but then reduce top padding of the last section so the transition is obvious. Right now it’s in between.

### CTA section
- Single centered column with `max-w-[65ch]` is good. The gap between paragraph and button is `mt-12`; between title and paragraph is `mt-8`. For a single-message CTA, **title → paragraph → button** could use a bit more air (e.g. `mt-10` and `mt-12`) so the block feels like one composed unit, not stacked defaults.

### Process section
- Step blocks have `gap-12` on sm and `lg:gap-16`. The connector line is `w-12` and `-right-6`. The line doesn’t quite reach the next step visually; either lengthen the line or align it so the “bridge” between steps is clear. Small craft fix.

### Trust pills
- `gap-4 lg:gap-5` is fine. Pills use `px-5 py-2.5`; consider **py-3** for a slightly more substantial touch target and visual weight.

---

## 3. Typography issues

### Headline scale
- Hero: custom scale (2.75rem → 4rem) — good.
- Section titles: all `text-3xl sm:text-4xl`. There’s **no differentiation** between “major” sections (e.g. Services, Why Beacon) and “supporting” ones (e.g. Trust). A simple hierarchy: give the first 2–3 content sections a slightly larger title (e.g. `sm:text-4xl` with optional `lg:text-[2.5rem]`) and keep Trust/Process as `text-3xl sm:text-4xl`. Or use **letter-spacing**: hero and key section titles with `tracking-tight`, secondary sections with default. Right now everything is the same weight and size — no rhythm.

### Card titles
- Capabilities/Projects: `text-xl lg:text-2xl`.
- Services/Why Beacon: `text-xl` only.
- Again, **one rule**: e.g. all card titles `text-xl` with optional `lg:text-2xl` for the more “hero” cards (Capabilities, Projects) if you want, or unify to `text-xl` everywhere for calm.

### Body and labels
- Body is `text-base` or `text-lg`, `leading-[1.7]` — good.
- Form labels are `text-sm`. For a premium form, **text-sm** is fine but ensure there’s enough space between label and input (`mt-3` is good). No change needed if contrast is sufficient.

### Eyebrow
- Hero eyebrow is `text-sm font-medium uppercase tracking-wider text-[var(--accent)]`. It’s the only “eyebrow” on the page. Consider reusing this treatment for **Projects** category labels (they already use accent + uppercase) so the pattern is recognizable. Already consistent; just don’t add more eyebrow styles elsewhere without a system.

---

## 4. Weak hierarchy

### Section order
- The page order is: Hero → Capabilities → Services → Why Beacon → Process → Projects → Trust → CTA → Contact → Footer. The **first thing** after the hero is Capabilities (what you do), then Services (how). That’s logical. But “Why Beacon” and “Process” are both conceptual; having them back-to-back without a clear visual break (e.g. a section with a different background or a subtle divider) can blur the two. The alternating `--section` / `--background` helps; ensure **Why Beacon** and **Process** sit on different backgrounds so the flip is visible.

### Single CTA block
- The CTA section is the only centered, single-column block. That’s correct. To make it **the** moment before contact, give it a bit more prominence: e.g. slightly larger title (`text-4xl` or `lg:text-[2.5rem]`), or a very subtle background tint (e.g. `--highlight` at 20% opacity) so it reads as “this is the turn.”

### Contact section
- Contact has a long form. The **contact info** (email, phone) is above the form and could get lost. Consider a small visual separation (e.g. a soft rule or extra margin) between “Get in touch” copy + contact links and the form, so the block splits into “direct contact” vs “send a message.”

### Footer
- Footer has brand block + nav links. The **copyright** is in a separate row with a border — good. The nav links use the same style as in-header links; that’s fine. To elevate: make the **brand name** in the footer slightly more prominent (e.g. same size but slightly heavier, or one size up) so the footer has a clear “anchor” (logo/name) and then supporting links.

---

## 5. Generic UI patterns

### Cards
- All cards are white, same border, same hover (lift + shadow). **Good** for consistency. To feel less “template”: add a **single** distinctive touch. Options: (a) a very subtle left border in accent on hover (3px, `--accent` at 0.2 opacity), or (b) a soft gradient border on hover (only one of these). Don’t overdo it — one signature is enough.

### Buttons
- Primary: solid accent, hover lift. Secondary: text + arrow. **Good.** To refine: ensure the **nav CTA** and **hero primary** and **form submit** use the same `.btn-primary` class so padding and radius are identical. Already the case — keep it.

### Nav
- Transparent when at top, solid when scrolled is a common pattern. To feel more “studio”: when scrolled, use a **very subtle** border (e.g. `border-[var(--border)]`) and a background that’s not 100% opaque (e.g. `bg-[var(--background)]/95`) so the bar feels layered, not flat.

### Form
- Standard two-column grid, labels on top. For a premium feel: **increase the first tap target** (e.g. first input group) and add a bit more vertical rhythm between field groups (already `gap-8` and `mt-8` — good). Optional: placeholder text in a slightly lighter shade than body so it doesn’t compete.

### Trust pills
- Rounded pills with border are a common “badge” pattern. To differentiate: use a **slightly softer** background (e.g. `--highlight` at 0.3) instead of pure white, so they feel part of the warm palette and not floating chips.

---

## 6. Summary: what’s working

- **Palette:** Warm neutrals + accent are consistent and on-brand.
- **Spacing scale:** Section padding and content max-width are systematic.
- **Prose width:** 65ch for intros is appropriate.
- **Link underlines:** `.link-underline` adds a clear interaction cue.
- **Focus states:** Accent outline supports accessibility.
- **Hero visual:** Abstract beacon is distinctive and not generic.

---

## 7. Proposed improvements (prioritized)

1. **Unify section header alignment:** Left-align all section titles and intros; keep center only for the CTA section.
2. **Unify card padding:** Use `p-8 lg:p-10` for all cards.
3. **Unify title → content spacing:** Use `mt-16 lg:mt-20` (or one standard) for all sections; align Trust with the same rule.
4. **Increase horizontal padding on large screens:** Use `lg:px-10` or `lg:px-12` for section content.
5. **CTA section prominence:** Slightly larger title and/or subtle background tint; slightly more vertical spacing in the block.
6. **Contact block separation:** Clear visual break between contact info (email/phone) and the form.
7. **Footer weight:** Slightly more vertical padding and/or stronger brand block (name size/weight).
8. **Trust pills:** Softer background (e.g. `--highlight` low opacity) and slightly larger vertical padding.
9. **Process connector:** Slightly longer connector line or adjusted position so the bridge between steps is clear.
10. **Optional card signature:** One subtle hover detail (e.g. soft left accent border) on cards for distinctiveness.

Implementing these will make the site feel more **intentional**, **consistent**, and **premium** without changing structure or copy.
