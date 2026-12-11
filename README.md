# Frontend Mentor - Room homepage solution

This is a solution to the [Room homepage challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/room-homepage-BtdBY_ENq). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [How the CSS is organised: ITCSS layers with BEM names](#how-the-css-is-organised-itcss-layers-with-bem-names)
  - [Layout: one grid object for both rows](#layout-one-grid-object-for-both-rows)
  - [The slider](#the-slider)
  - [The mobile menu](#the-mobile-menu)
  - [Motion](#motion)
  - [Where I changed the design, and why](#where-i-changed-the-design-and-why)
  - [What I learned](#what-i-learned)
  - [What tripped me up](#what-tripped-me-up)
  - [Checks](#checks)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A furniture store homepage: a three-slide hero slider, a menu that opens as a modal on phones and tablets, and an About row of two photos around a text panel. Built for Frontend Mentor's Advanced CSS techniques path, to practise an ITCSS architecture in Sass and motion that respects `prefers-reduced-motion`.

### The challenge

Users should be able to:

- Navigate the slider using either their mouse/trackpad or keyboard
- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page

### Screenshot

![The Room homepage at desktop width: hero photo with the header, the first slide's text panel and slider buttons, and the About row](./screenshot.jpg)

<img src="./screenshot-mobile.jpg" alt="The Room homepage on a 375px phone" width="375">

### Links

- Solution URL: [Room homepage with ITCSS in Sass, an APG carousel and a dialog menu](https://www.frontendmentor.io/solutions/room-homepage-with-itcss-in-sass-an-apg-carousel-and-a-dialog-menu-l0xguMLh3i)
- Repository URL: [github.com/Avi-E-Koenig/room-homepage](https://github.com/Avi-E-Koenig/room-homepage)
- Live Site URL: [avi-e-koenig.github.io/room-homepage](https://avi-e-koenig.github.io/room-homepage/)

## My process

Colours, type presets, spacing and every box size come from the Figma file. It has tablet frames (768px) as well as mobile (375px) and desktop (1440px), plus an active-states frame and a menu frame for each small size, so the page has three layouts and each was compared with its frame.

### Built with

- Semantic HTML5: `<header>` with the nav, `<main>` with a visually hidden `<h1>` and two labelled `<section>`s, a `<footer>`
- Sass modules (`@use`, no `@import`) in an ITCSS structure, BEM class names with ITCSS namespaces (`o-`, `c-`, `u-`)
- CSS Grid for both page rows, Flexbox inside the blocks
- TypeScript for the slider and the menu (two small modules, compiled with `tsc`)
- A native `<dialog>` for the mobile and tablet menu
- League Spartan, self-hosted as one variable-weight file (SIL OFL, from Fontsource)
- Stylelint (`stylelint-config-standard-scss`) and Prettier
- GitHub Actions to build and deploy to GitHub Pages

### Running it locally

The compiled CSS and JS go to `build/`, which the supplied `.gitignore` ignores, so build it first:

```bash
npm ci
npm run build
npm run lint:css
npm run serve
```

### How the CSS is organised: ITCSS layers with BEM names

ITCSS ("Inverted Triangle CSS") sorts rules from far-reaching and low-specificity to narrow and explicit. Each layer is a folder, and `scss/main.scss` loads them in that order, so the `@use` order is the cascade order:

```scss
@use 'generic/font-face';
@use 'generic/reset';
@use 'elements/page';
@use 'objects/grid';
@use 'components/site-header';
// …one partial per component…
@use 'utilities/visually-hidden';
```

| Layer      | Folder        | What lives there                                                                                                                             | Outputs CSS? |
| ---------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| Settings   | `settings/`   | The Figma tokens as Sass variables: colours, spacing, fade duration, breakpoints                                                             | no           |
| Tools      | `tools/`      | Mixins: `mq()` and `mq-below()` breakpoints, the five Figma text presets, the hover bar                                                      | no           |
| Generic    | `generic/`    | `@font-face`, box-sizing, the reset, the reduced-motion rule                                                                                 | yes          |
| Elements   | `elements/`   | Bare elements only: `body`, `a`, `h2`, the one `:focus-visible` ring                                                                         | yes          |
| Objects    | `objects/`    | `.o-grid`, the four-column layout both rows share. It knows nothing about what goes in it                                                    | yes          |
| Components | `components/` | One partial per BEM block: `c-site-header`, `c-nav`, `c-menu`, `c-hero`, `c-slide`, `c-slider-controls`, `c-cta`, `c-about`, `c-attribution` | yes          |
| Utilities  | `utilities/`  | `.u-visually-hidden`, the only rule meant to win over everything                                                                             | yes          |

The prefixes say what kind of class you are looking at: `o-` is layout with no look, so it can be reused anywhere; `c-` is a styled piece of UI; `u-` is a single-purpose helper. Behaviour hooks are `data-` attributes (`data-carousel`, `data-menu`), never classes, so restyling can't break the JavaScript. Slide state is `data-state="active" | "inactive"`, set in the HTML and switched by the script.

Everything in `settings/` is a Sass variable, because nothing changes at runtime. Settings and tools produce no CSS on their own; each partial `@use`s the ones it needs.

### Layout: one grid object for both rows

At 1440px the design's columns are 420 | 420 | 160 | 440. The 160px column is exactly the two 80px slider buttons, and the hero photo (840px) ends where the About row's light photo begins. So `.o-grid` defines one template on desktop:

```scss
grid-template-columns: minmax(0, 420fr) minmax(0, 420fr) 10rem minmax(0, 440fr);
```

The hero places the photo on columns 1–2 and the text panel on 3–4, with the buttons in column 3 of the second row, on top of the panel. The About row places the dark photo on column 1, the text on 2–3 and the light photo on 4. The button column is fixed and the other three share the rest in the design's proportions, so both rows line up at any desktop width. Below 1024px everything stacks in one column.

Two details keep the rows' heights coming from their text, not their photos: the hero photos are absolutely positioned inside their box, and the About photos use `contain: size`, so their own height doesn't push the row taller. The photos crop with `object-fit: cover`.

The hero photos come in two crops: the mobile files frame the scene wider, the desktop files closer. That's art direction, so each photo is a `<picture>` with a `(min-width: 48em)` source for the desktop crop. An `srcset` with width descriptors (my first version) lets the browser choose by pixel density, so 2x and 3x phones skipped the 375px mobile file and downloaded the desktop crop (found in a community review). The trade-off: the mobile files are only 375px wide, so on high-density phones they look a little soft.

### The slider

It follows the [WAI-ARIA carousel pattern](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/) without auto-rotation:

- The hero is a `<section>` with `aria-roledescription="carousel"`, and each slide is a group with `aria-roledescription="slide"` and the label "1 of 3".
- The Previous and Next buttons come before the slides in the source, as the pattern recommends, and the slides wrap both ways (3 → 1, 1 → 3).
- With focus on the Previous or Next button, the Left and Right arrow keys change the slide too. Alt, Ctrl and Cmd combinations are left alone, so Alt+← still goes back. They used to work anywhere in the slider, but pressing one on a slide's "Shop now" link hid that slide with the link still focused, and focus fell back to the top of the page (found in a community review).
- A polite live region says "Slide 2 of 3: We are available all across the globe". Reading out the whole slide on every click would be too long.
- Hidden slides get `visibility: hidden`, which takes their headings, text and "Shop now" links out of the accessibility tree and the tab order.
- All three slides sit in one grid cell, so the panel is as tall as the longest slide and the page below never jumps when the slide changes.
- Without JavaScript the HTML already marks slide 1 active and the buttons stay `hidden`, so the page shows one complete slide.

Each slide's heading is an `<h2>`. Only one is visible at a time, and three `<h1>`s would break the outline, so the page has one visually hidden `<h1>`: "Room: modern furniture for every space".

### The mobile menu

Below 1024px the menu button opens a `<dialog>` with `showModal()`. The browser handles the focus trap, Escape and returning focus to the button. The dim layer from the design is the dialog's `::backdrop`, and clicking it closes the menu. Widening the window to desktop closes it too, because the button is hidden there. Closing would send focus back to that hidden button, so focus moves to the same link in the desktop nav instead. Without JavaScript the header keeps its nav at every width.

The four links are written twice in the HTML: once in the header for desktop and no-JS, once in the dialog. I kept that on purpose. Building one list from the other in JavaScript would leave the no-JS page without a nav, and moving one `<nav>` element in and out of the dialog would make the markup depend on the script. With four static links, keeping the two copies in step costs less than either of those.

### Motion

Following the path's animations article:

- Only `opacity`, `visibility`, `color` and `background-color` animate, so the browser never has to recalculate layout.
- The photos cross-fade over 0.6s. The text fades out in 0.3s and the next slide's text fades in over the next 0.3s, so two paragraphs never overlap. `visibility` waits for the fade-out before it hides the old slide.
- The menu fades in using `@starting-style`.
- Hover effects fade over 0.2s and also show on `:focus-visible`.
- One rule in `generic/_reset.scss` sets every transition to 0s under `prefers-reduced-motion: reduce`. The slide still changes and is still announced, it just doesn't fade.

### Where I changed the design, and why

All three changes fix a measured WCAG AA failure; everything else matches the Figma file.

- **Body text and the "Shop now" hover are #767676, not #a0a0a0.** The design's grey is 2.61:1 on white, and 16px text needs 4.5:1. #767676 is 4.54:1, the lightest grey that passes.
- **A soft dark band over the top of the hero photos.** The white nav over the light wall in slide 1 measured 1.9:1, and 3.9:1 on slide 2. A black gradient, 40% for the top 80px and fading out by 160px, lifts the worst nav pixel to 4.7:1 at every width from 1024px to 1920px, and also helps the white menu icon on phones. The rest of each photo is unchanged.
- **The menu's × is grey #767676 and turns black on hover.** The design draws it at 20% black (about 1.6:1), and icons need 3:1.

### What I learned

**ITCSS is about specificity, not folders.** Each layer may only be as specific as, or more specific than, the one before. The utility class goes last, so it wins without `!important`, and the components never fight the reset.

**One object can serve two unrelated rows.** I first planned separate grids for the hero and the About row. Seeing that the 160px button column is the seam between both rows meant one shared `.o-grid` template, and the components only choose their columns.

**A shared grid cell is the simplest slide stack.** Placing every slide in `grid-area: 1 / 1` stacks them with no absolute positioning, and the cell is sized by the tallest slide, so nothing below shifts.

### What tripped me up

- **The photos covered the slider buttons on mobile.** The photos are absolutely positioned, so they painted over the buttons sharing their grid cell, and a click on "Previous" hit the photo. Grid items accept `z-index` without `position`, so `z-index: 1` on the controls fixed both mobile and desktop (where the white text panel comes after them in the source).
- **The logo shrank to 0px at 200% text size on a 320px screen.** The reset's `img { max-width: 100% }` made the logo count as 0px wide in the header's `1fr auto 1fr` grid once the 1fr columns needed all the room. The logo has a fixed size, so it opts out with `max-width: none`.
- **The page scrolled sideways at 200% text size.** The grid's one column was `auto`, so it grew to fit "SHOP NOW" with its 12.5px letter-spacing. `minmax(0, 1fr)`, a wrapping "Shop now" row and `overflow-wrap: anywhere` on headings fixed it.

### Checks

- Every plain text colour passes WCAG AA. The nav over the three photos was measured pixel by pixel behind the glyphs at 1024px, 1440px and 1920px: the lowest ratio is 4.71:1.
- Behaviour tests in Chromium, Firefox and WebKit: slider buttons, arrow keys, wrapping, the live announcement, only the active slide's link in the tab order, the buttons clickable over the photo on mobile; the menu opens with Enter, keeps Tab inside, and closes with Escape (focus back on the button), the ×, the backdrop or widening to desktop; without JavaScript, one slide and the header nav.
- axe-core (WCAG 2.2 A/AA and best practices): no violations at 375px, 768px and 1440px, with the menu open, and on slide 2.
- A sweep from 320px to 1920px in Chromium, Firefox and WebKit, with landscape phones, 200% and 400% zoom and 20px and 32px root fonts: no sideways scroll and no covered links.
- html-validate and Stylelint: no errors.

### Continued development

- Try CSS cascade layers (`@layer generic, elements, objects, components, utilities`) so the browser enforces the ITCSS order, not just the `@use` order.
- Swipe gestures for the slider on touch screens.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose the stack (Sass + TypeScript rather than React), ITCSS with BEM, the slider and menu patterns, and each change from the design. Claude read the values from the Figma file and drafted the markup, Sass, scripts and this README.
- Scripted checks compared the build with the design, ran axe-core and html-validate, measured contrast over the photos, ran the behaviour tests and swept screen sizes, zoom and text size in three browser engines.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
