# Style Guide — applying this system to a new project

## Setup
```html
<html lang="ar" dir="rtl">
<link rel="stylesheet" href="design-tokens.css">
<link rel="stylesheet" href="components.css">
```
Load the font (e.g. IBM Plex Sans Arabic from your own host) or change `--font-sans`. For LTR languages set `dir="ltr"`; components use logical properties (`inline-start/end`, `margin-inline`) so they mirror automatically.

## Re-skinning
Change only `design-tokens.css` (or generate from `design-system.json`). Never hard-code hex values in components. To keep this identity: one action color (teal), navy for text, gold as decoration only.

## Page recipe (matches the reference)
```html
<header class="site-header"><div class="container site-header__inner">…logo… <a class="nav-link">Log in</a></div></header>
<section class="hero"><div class="container">
  <span class="badge">Label</span>
  <h1 class="hero__title">First line <span class="accent">Accent line</span></h1>
  <p class="hero__lead">Supporting text.</p>
  <div class="hero__actions"><a class="btn btn--primary">Primary</a><a class="btn btn--secondary">Secondary</a></div>
  <p class="hero__aside">Question? <a class="link">Action</a></p>
  <figure class="media-frame"><img src="…" alt=""></figure>
</div></section>
<section class="section"><div class="container">
  <h2 class="section__title">Title</h2>
  <div class="steps"><article class="step-card"><div class="step-card__num">1</div><h3 class="step-card__title">…</h3><p class="step-card__text">…</p></article>…</div>
</div></section>
<footer class="site-footer"><div class="container site-footer__inner">…</div></footer>
```

## Do
- Use teal only for the main action, links, and one accent word per heading.
- Keep radii large (14–24px) and shadows soft and low-opacity.
- Keep icons thin-stroke, rounded; pair with button labels.
- Use generous vertical whitespace (64–96px between sections).

## Don't
- Don't use gold for buttons or text on white (low contrast).
- Don't add dark section backgrounds other than the navy footer.
- Don't use small text on teal fills.
- Don't invent patterns for modals/tables/forms without checking the live site first.

## Mobile
Below 768px the kit stacks the card grid to one column, makes buttons full-width, and scales type down. These rules are **estimates**; verify against the real site.

## Hand-off prompt for AI assistants
"Use `design-tokens.css` and `components.css` from `extracted-design-system/`. Follow DESIGN_SYSTEM.md. Only use classes/tokens defined there; anything tagged [E] or UNVERIFIED may be changed if I provide better reference."
