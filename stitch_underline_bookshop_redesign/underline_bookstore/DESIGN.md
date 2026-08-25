---
name: Underline Bookstore
colors:
  surface: '#fff8f5'
  surface-dim: '#e3d8d0'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fef1e9'
  surface-container: '#f8ece4'
  surface-container-high: '#f2e6de'
  surface-container-highest: '#ece0d8'
  on-surface: '#201b16'
  on-surface-variant: '#57423d'
  inverse-surface: '#362f2a'
  inverse-on-surface: '#fbeee6'
  outline: '#8b716c'
  outline-variant: '#dec0b9'
  surface-tint: '#a43c24'
  primary: '#943019'
  on-primary: '#ffffff'
  primary-container: '#b4472e'
  on-primary-container: '#ffe6e0'
  inverse-primary: '#ffb4a3'
  secondary: '#9f4123'
  on-secondary: '#ffffff'
  secondary-container: '#fd8864'
  on-secondary-container: '#732105'
  tertiary: '#005b69'
  on-tertiary: '#ffffff'
  tertiary-container: '#007587'
  on-tertiary-container: '#c7f3ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad2'
  primary-fixed-dim: '#ffb4a3'
  on-primary-fixed: '#3d0600'
  on-primary-fixed-variant: '#84250f'
  secondary-fixed: '#ffdbd1'
  secondary-fixed-dim: '#ffb59f'
  on-secondary-fixed: '#3a0a00'
  on-secondary-fixed-variant: '#802a0d'
  tertiary-fixed: '#a7eeff'
  tertiary-fixed-dim: '#7ed3e7'
  on-tertiary-fixed: '#001f25'
  on-tertiary-fixed-variant: '#004e5b'
  background: '#fff8f5'
  on-background: '#201b16'
  surface-variant: '#ece0d8'
typography:
  display:
    fontFamily: Literata
    fontSize: 42px
    fontWeight: '700'
    lineHeight: '1.3'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Literata
    fontSize: 30px
    fontWeight: '600'
    lineHeight: '1.4'
  headline-md:
    fontFamily: Literata
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Literata
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.95'
  body-md:
    fontFamily: Literata
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.95'
  label-sm:
    fontFamily: Literata
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.34em
  body-md-mobile:
    fontFamily: Literata
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.8'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  max-width: 46rem
  section-gap: 4rem
  container-padding: 1.5rem
  stack-sm: 0.75rem
  stack-md: 1.5rem
---

## Brand & Style

The design system is built upon the sensory experience of a quiet bookstore—the tactile quality of thick paper, the smell of ink, and the contemplative silence of reading. It targets a thoughtful audience that values depth over speed, seeking an "Analog Digital" refuge.

The design style is **Minimalist-Tactile**. It eschews modern gloss and vibrant gradients in favor of a palette that mimics physical stationery. The interface should feel static and reliable, using white space not just as a gap, but as a deliberate "breath" between ideas. The primary visual metaphor is the **underline**, which serves as the only emotive highlight within an otherwise restrained environment.

## Colors

The palette is strictly divided into `Paper`, `Ink`, and `Underline`. 

- **Paper (Base):** A warm, off-white beige (#F9F6F1) that reduces eye strain and evokes book stock. In dark mode, this transitions to a deep charcoal-sepia (#1C1B19).
- **Ink (Neutral):** A desaturated, dark umber (#2C2621) used for all primary text and borders. Avoid pure black (#000000).
- **Underline (Primary/Secondary):** A terracotta red (#B4472E) and its lighter tint (#E0714F). This is used sparingly to draw attention to key thoughts, links, and active states.

Transitions between light and dark modes should be instantaneous or use a very brief, subtle fade (200ms) to maintain the "analog" feel.

## Typography

This design system uses a singular serif typeface (MaruBuri / Literata equivalent) to maintain the aesthetic of a printed monograph. 

The core of the system is the **1.95 line-height** for body text, creating a rhythmic, airy reading experience that invites the user to linger. 

**Label Style:** The `.label` class is a critical brand element. It should be used for metadata, section headers, and breadcrumbs. It uses a smaller font size with a dramatic **0.34em letter spacing** to create a distinct visual contrast without changing the font family.

For mobile, font sizes are slightly reduced, and line heights are tightened to 1.8 to ensure content remains digestible on narrower viewports.

## Layout & Spacing

The layout philosophy is **Centered & Columnar**. To mimic the proportions of a book page, the main content area (`.wrap`) is restricted to a maximum width of **46rem (736px)**. 

- **Alignment:** All major content blocks are center-aligned with generous horizontal margins.
- **Dividers:** Use a 1px solid line in a light `Ink` tint (15% opacity) to separate major sections. Do not use heavy containers; let the lines provide the structure.
- **Vertical Rhythm:** Use a consistent 4rem gap between major sections to emphasize the "quiet" nature of the brand.
- **Mobile:** On devices smaller than 768px, the layout transitions to a fluid width with 1.5rem side padding.

## Elevation & Depth

This design system avoids traditional "floating" elevations. Instead, it uses **Tactile Shifting**:

1.  **Flat Base:** All elements exist on the same plane by default, separated only by thin lines or color blocks.
2.  **Subtle Lift:** Interactive cards use a 2px offset shadow (`0px 2px 8px rgba(0,0,0,0.05)`).
3.  **Active Hover:** On hover, a card or button should lift by **5px** (translateY) and increase its shadow slightly, signaling it has been "picked up" from the table.
4.  **The Underline Effect:** Emphasized text (`.u`) uses a background-gradient technique to create a highlighter effect. The gradient should be a solid block of `--underline` color that covers the bottom 40% of the text height, mimicking a felt-tip marker.

## Shapes

The shape language is nearly **Geometric and Sharp**. 

A universal corner radius of **2px** is applied to buttons, cards, and input fields. This extremely small radius removes the "childish" roundness of modern SaaS apps while avoiding the aggressive sharpness of raw 90-degree corners. It suggests a stack of hand-cut paper or a hardbound book cover.

Avoid using circles or heavy rounding except for toggle switches, which should remain functional and recognizable.

## Components

- **Buttons (.more):** Buttons should not have heavy fills. Instead, they feature a simple text label with a 1px underline that spans the width of the text. On hover, the underline weight increases to 2px and shifts in color to `--primary`.
- **Cards (.card):** Neutral background slightly lighter/darker than the base. Border is 1px solid ink (10% opacity). On hover, it lifts 5px and the border opacity increases to 30%.
- **Input Fields:** Bottom-border only by default, mimicking a lined notebook. On focus, the bottom border changes to `--primary` 2px.
- **Chips/Tags:** Small, 2px rounded boxes with a light beige fill and `--ink` text. No shadows.
- **Lists:** Bullet points are replaced with short horizontal dashes (`—`) to maintain the literary feel.
- **Images:** Apply a slight 98% opacity or a very subtle sepia filter to images so they feel integrated into the "Paper" background rather than sitting on top of it.