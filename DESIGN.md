---
name: Freelance Radar
description: A dark graphite desk for reading and sorting web-development orders.
colors:
  canvas: "#121416"
  rail: "#1c1915"
  surface: "#1a1e23"
  ink: "#f3efe6"
  stone-text: "#c9c3b4"
  hairline: "#746f64"
  field-line: "#8d877a"
  stone: "#e6d7b8"
  stone-ink: "#241c12"
  stone-hover: "#d9c7a4"
  sage: "#d5e2cc"
  clay: "#f0cfc6"
  steel: "#d5e1ea"
  notice: "#24211c"
  error-surface: "#3a2420"
  error-text: "#f6ddd6"
  hover: "#2a261f"
typography:
  headline:
    fontFamily: "Source Sans 3, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
  title:
    fontFamily: "Source Sans 3, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "Source Sans 3, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Source Sans 3, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: "2px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.stone-ink}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.stone-hover}"
    textColor: "{colors.stone-ink}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "44px"
  input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
    height: "44px"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
---

# Design System: Freelance Radar

## Overview

**Creative North Star: "The Graphite Desk"**

Freelance Radar is a working desk for one person who reads orders, not a marketing page for the product. The canvas is a cool graphite, the navigation rail is a warmer graphite, and each list sits on a surface one step lighter. Borders are hairlines. The only filled action is a stone button. Relevance is a short sage bar, not a badge.

The interface is in Russian, set in Source Sans 3 at two weights. Numbers are tabular. Density is compact: a summary line, then the list. Empty space is the end of the list, not a hero.

**Key Characteristics:**

- Dark only. There is no light theme.
- One typeface, weights 400 and 600.
- 8px spacing module, with 4px only for tight gaps inside a row.
- 2px corners.
- Depth comes from tone and a 1px line, not from shadow.
- The data origin is always visible: demonstration, PostgreSQL, or a failed read.

## Colors

Warm ink on cool graphite. Stone is the only filled action. Sage, clay, and steel are reserved for score, error, and links.

### Primary

- **Stone** (#e6d7b8): The primary button and the current navigation item. Hover is **Stone pressed** (#d9c7a4). Label on the button is **Stone ink** (#241c12).

### Secondary

- **Sage** (#d5e2cc): The relevance bar only.
- **Steel** (#d5e1ea): Order titles and other text links.
- **Clay** (#f0cfc6): Error text and invalid field borders. Error fill is **Error surface** (#3a2420) with **Error text** (#f6ddd6).

### Neutral

- **Canvas** (#121416): Page background and field fill.
- **Rail** (#1c1915): Navigation column and the mobile bar.
- **Surface** (#1a1e23): List panels.
- **Notice** (#24211c): The data-origin banner.
- **Ink** (#f3efe6): Primary text.
- **Stone text** (#c9c3b4): Secondary text, hints, and column headers. Measured at about 9.5:1 on surface.
- **Hairline** (#746f64): Panel borders and row rules. Measured at 3.21:1 on the notice fill.
- **Field line** (#8d877a): Input and select borders. Measured at 5.17:1 on canvas.
- **Hover wash** (#2a261f): Navigation hover.

### Named Rules

**The One Fill Rule.** Stone is the only filled control. Sage, clay, and steel do not become button fills.

## Typography

**Display Font:** Source Sans 3 (Cyrillic and Latin)
**Body Font:** Source Sans 3
**Label/Mono Font:** none. Figures use `tabular-nums` on the same face.

**Character:** A work-order grotesque. Two weights. No display face, no mono costume.

### Hierarchy

- **Headline** (600, 1.5rem, 1.25): Page title.
- **Title** (600, 1rem, 1.25): Panel titles and order links.
- **Body** (400, 1rem, 1.45): Descriptions and form values. Prose stops at 68ch.
- **Label** (400, 0.875rem, 1.4): Meta, hints, column headers, and the summary terms.

### Named Rules

**The Two Weight Rule.** Use 400 and 600 only. Do not add a third weight to create hierarchy.

## Layout

The page is a column until 960px, then a 13rem rail plus the workspace. The dashboard becomes two columns at 1100px: the new-order list, and a 20rem side column for high relevance and the scan log. Order and source rows become columns at 800px.

Spacing steps are 4, 8, 12, 16, and 24px. Page padding is 16px, and 24px from 960px. Touch targets are at least 44px. The anchors checked in the browser are 320px and 1280px.

Interface density has two settings, stored in the browser: ordinary, and compact (tighter page gap and row padding). Hiding the score reason is the same kind of local setting.

Times use `Europe/Moscow` and the label «МСК».

## Elevation & Depth

Surfaces are flat. The rail is warmer than the canvas, the panel is lighter than the canvas, and a 1px hairline separates rows. There is no drop shadow and no blur.

The one motion is the relevance bar: it grows on the x-axis once, over 420ms, with `cubic-bezier(0.16, 1, 0.3, 1)`. `prefers-reduced-motion: reduce` removes that animation and the sheet transition.

### Named Rules

**The Flat Desk Rule.** Do not add shadow to make a panel look raised. A different tone and a hairline are the depth.

## Shapes

Corners are 2px on buttons, fields, and nothing else. Panels are square to the hairline. Focus is a 2px stone outline, offset 2px, on `:focus-visible`.

## Components

### Buttons

- **Shape:** 2px radius, 44px minimum height, horizontal padding 12px.
- **Primary:** Stone fill, stone-ink label, weight 600.
- **Hover / Focus:** Hover fill is stone pressed. Focus is the global stone outline. Disabled buttons drop to 50% opacity and do not take pointer events.
- **Ghost:** Used for the sheet close control. No fill until hover.

### Cards / Containers

- **Corner Style:** Square.
- **Background:** Surface.
- **Shadow Strategy:** None.
- **Border:** 1px hairline.
- **Internal Padding:** 12px 16px for a row or a panel header.

### Inputs / Fields

- **Style:** Canvas fill, 1px field line, 2px radius, 16px text, 44px minimum height.
- **Focus:** Stone outline. Do not remove the outline.
- **Error:** Clay border and a clay message under the field. A failed save keeps what the person typed.

### Navigation

The rail lists five sections. The current section is stone, weight 600, with a 1px underline. Hover is the hover wash. Below 960px the rail is a sheet opened by a «Меню» button; choosing a section closes the sheet. A skip link moves to the content.

### Relevance

A 4.5rem track, a sage fill, and the numeric score. The accessible name is «Релевантность N из 100». In the side column the reason is clamped to two lines. A local setting can hide reasons in lists.

### Notice

A full-width line of text on the notice fill. Demonstration data uses status semantics. A failed database read uses the error surface and an alert.

## Do's and Don'ts

### Do:

- **Do** keep the data origin in the interface: demonstration, PostgreSQL, or the read error.
- **Do** use the stone button for the one action in a form.
- **Do** keep order rows as rows. Open the order for the full description.
- **Do** show times in Europe/Moscow with the «МСК» label.

### Don't:

- **Don't** add a light theme by inverting these colors.
- **Don't** use gradients, neon accents, glass blur, or decorative icons.
- **Don't** show a successful save when `DATABASE_URL` is missing or the write failed.
- **Don't** substitute demonstration data when a configured database fails to read.
---
