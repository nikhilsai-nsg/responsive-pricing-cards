# Responsive Product Pricing Cards

A dark-themed SaaS Product Pricing Cards component built with semantic HTML5, modern CSS3 (Flexbox, Grid, Custom Properties, Media Queries), and Vanilla JavaScript (ES6+) for the InternCircle Frontend/Web Development internship project.

## Features

- **Three SaaS Pricing Tiers**:
  - **Starter**: $9/month (Monthly) · $7/month (billed annually, $84/yr) — essential features for individuals and beginners.
  - **Professional** (**Popular** badge): $19/month (Monthly) · $15/month (billed annually, $180/yr) — highlighted card with advanced team features.
  - **Enterprise** (**Best Value** badge): $39/month (Monthly) · $29/month (billed annually, $348/yr) — full-scale security and dedicated support.
- **Interactive Monthly / Yearly Toggle**:
  - Defaults to Monthly billing.
  - Smooth animated sliding pill indicator and animated price transitions.
  - Displays annual savings indicators (`Save up to 26%` on the toggle and per-plan annual savings pills) and explicit annual billing labels.
  - Full keyboard support (`Tab`, `Enter`, `Space`, `ArrowLeft`, `ArrowRight`, `Home`, `End`).
- **Responsive Design**:
  - **Desktop (`1280px`)**: Balanced 3-column CSS Grid with an elevated Professional card.
  - **Tablet (`768px`)**: Clean 2-column grid with centered Enterprise card to avoid orphan spacing.
  - **Mobile (`360px`)**: Single-column stacked layout with touch-friendly controls and zero horizontal overflow.
- **Accessibility**:
  - Semantic HTML5 landmarks and heading hierarchy (`h1` → `h2` → `h3`).
  - `aria-pressed`, `aria-live="polite"`, and `role="status"` announcements.
  - High-contrast dark palette, visible `:focus-visible` focus rings, and `prefers-reduced-motion` support.

## Project Structure

```text
C:\xampp\htdocs\pricing cards\
├── index.html   # Semantic HTML5 structure and pricing content
├── style.css    # Design tokens, dark theme, grid/flex layouts, interactions, media queries
├── script.js    # Billing toggle logic, keyboard navigation, and plan selection feedback
└── README.md    # Documentation and local preview instructions
```

## Preview with XAMPP

1. Open the **XAMPP Control Panel**.
2. Click **Start** next to **Apache**.
3. Open a web browser and visit:
   ```
   http://localhost/pricing%20cards/
   ```
   *(Or open `C:\xampp\htdocs\pricing cards\index.html` directly in your browser.)*

## Note

All pricing figures and plan features are illustrative sample data created for demonstration purposes.
