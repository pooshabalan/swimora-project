# SWIMMING POOL WEBSITE — DESIGN SYSTEM
## Strict Colour Palette & Typography Guidelines

This document defines the mandatory colour palette and typography for the entire Swimming Pool Website.

**These design rules are strict and must be followed throughout the project.** Do not introduce unrelated colours or alternative font families.

---

# 1. COLOUR SYSTEM

The website must consistently use the following three brand colours, extracted from the Happy Fins reference website.

## 1.1 Primary Colour — Deep Blue

- **Colour Name:** Deep Blue
- **HEX:** `#264A5C`
- **RGB:** `38, 74, 92`
- **CSS Variable:** `--color-primary`

**Usage:**
- Primary website identity and branding.
- Navigation bar and important interface backgrounds.
- Headings and prominent text on light backgrounds.
- Footer and major design elements.
- Primary visual accents and borders.

This colour establishes the professional, premium aquatic identity of the website.

## 1.2 Secondary Colour — Sky Blue

- **Colour Name:** Sky Blue
- **HEX:** `#A3D1E8`
- **RGB:** `163, 209, 232`
- **CSS Variable:** `--color-secondary`

**Usage:**
- Secondary backgrounds and highlighted sections.
- Important heading highlights.
- Interactive elements and hover effects.
- Buttons and links.
- Decorative accents and gradients.

This colour provides a fresh, bright aquatic appearance.

## 1.3 Third Colour — Mint Green

- **Colour Name:** Mint Green
- **HEX:** `#CCE4DC`
- **RGB:** `204, 228, 220`
- **CSS Variable:** `--color-accent`

**Usage:**
- Subtle background highlights.
- Supporting visual elements.
- Small badges and decorative accents.
- Secondary button styling.
- Borders, cards and subtle hover states.

This colour provides a soft, refreshing contrast to the deep blue and sky blue.

---

# 2. STRICT COLOUR RULES

1. The three specified colours are the website's mandatory brand palette.
2. Do not replace these colours with unrelated blue, green, purple, orange or other brand colours.
3. Do not introduce additional accent colours.
4. Use opacity variations of the three brand colours when transparency is required.
5. Maintain sufficient contrast between text and backgrounds.
6. White and black may be used as neutral readability colours where necessary, such as white text over dark backgrounds and dark video overlays.
7. Gradients must be created using the approved brand colours only.
8. Buttons, cards, navigation elements, icons and interactive states must follow the same colour system.

---

# 3. TYPOGRAPHY SYSTEM

## 3.1 Primary Font — Nunito Sans

**Font Family:** Nunito Sans

**CSS Font Stack:**

`'Nunito Sans', sans-serif`

Nunito Sans is the mandatory primary font for the entire website.

It was identified as the dominant rendered font in the Happy Fins reference website.

**Font weights permitted:**

- 400 — Regular
- 500 — Medium
- 600 — Semi-bold
- 700 — Bold
- 800 — Extra-bold
- 900 — Black

**Usage:**
- Navigation labels.
- Main headings.
- Section headings.
- Paragraphs and descriptions.
- Buttons and call-to-action text.
- Badges and labels.
- Cards and other interface content.

## 3.2 Typography Restrictions

1. Nunito Sans must be used consistently throughout the entire website.
2. Do not introduce Roboto, Arial, Poppins, Inter, Montserrat or other alternative font families.
3. Do not use Quicksand as an additional font family.
4. Use different font weights and sizes to establish visual hierarchy.
5. Maintain readable line heights and appropriate letter spacing.
6. Avoid unnecessarily small text.
7. Typography must remain responsive across desktop, tablet and mobile devices.

---

# 4. FONT LOADING

Load Nunito Sans from Google Fonts.

Add the following inside the `<head>` element of `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
```

Apply Nunito Sans globally through the project's CSS.

---

# 5. CSS DESIGN TOKENS

Use the following CSS variables consistently throughout the project.

```css
:root {
  /* Brand Colours */
  --color-primary: #264A5C;
  --color-secondary: #A3D1E8;
  --color-accent: #CCE4DC;

  /* Typography */
  --font-primary: 'Nunito Sans', sans-serif;
}

body {
  font-family: var(--font-primary);
}
```

All components should reuse these design tokens instead of repeatedly introducing arbitrary colour and font values.

---

# 6. DESIGN CONSISTENCY REQUIREMENTS

The following rules apply to every page and section:

- Maintain the same brand identity throughout the website.
- Use only Nunito Sans as the font family.
- Follow the three-colour brand palette.
- Maintain a consistent typography hierarchy.
- Use professional, clean and premium aquatic styling.
- Keep colour contrast and readability in mind.
- Apply consistent button, border, card and interaction styling.
- Ensure responsive typography and spacing.

---

# 7. REFERENCE SEPARATION

**Happy Fins Reference Website**

Reference: https://www.happyfins.co.uk/what-we-offer

Use this website exclusively as the reference for:
- Colour palette.
- Font family.
- Typography styling.

Do not copy its content, section structure or layouts.

**Swimora Reference Website**

Reference: https://www.swimora.co/

Use this website as the reference for:
- Exact website content.
- Navigation labels.
- Section names and order.
- Existing text and information.

The new website must preserve Swimora's original content while using its own original layouts and user interface.

---

# FINAL STRICT INSTRUCTION

This document is the authoritative design-system reference for the Swimming Pool Website.

Before implementing or modifying any component, follow these colour and typography specifications.

**Do not independently change the brand colours, introduce additional font families or create a different visual identity.**

Any future design decisions must remain consistent with this document.