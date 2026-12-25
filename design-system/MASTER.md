# Digital CV design system

Picked from UI-UX-pro-max 2.15.0. Its automatic bundle suggested a product-demo page and Inter, so these parts were chosen separately:

| Part | Database entry |
|------|----------------|
| Style | Minimalism & Swiss Style |
| Color | Portfolio/Personal, "Monochrome + blue accent" |
| Type | Developer Mono: JetBrains Mono + IBM Plex Sans |

The token values live in `src/style.css`.

## Rules

- One accent color, used only for links, focus and active states.
- IBM Plex Sans for all reading text and headings. JetBrains Mono only for dates, metadata and skill tags.
- Structure comes from the grid, whitespace and thin rules. No shadows, gradients, cards or rounded corners.
- Text is at most 70 characters wide, line height 1.6, never below 13px.
- Contrast is at least 4.5:1, focus is always visible, and touch targets are at least 44px high.
- Headings go h1 name, h2 section, h3 company or title, h4 role, without skipping levels.
- No icons or emoji, except the favicon (or fallback globe) next to a social link. Links are always labelled with words.
- Movement is limited to short color transitions and smooth scrolling, both off under reduced motion.
- Check at 375, 768, 1024 and 1440px.
- Print follows the website on A4: photo, name, title, current roles and links in a left sidebar on every page, the same sections beside it. A single entry never splits across two pages.
