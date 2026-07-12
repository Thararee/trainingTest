---
name: Elite Automotive Design System
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0edec'
  surface-container-high: '#ebe7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#454652'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#767683'
  outline-variant: '#c6c5d4'
  surface-tint: '#4c56af'
  primary: '#000666'
  on-primary: '#ffffff'
  primary-container: '#1a237e'
  on-primary-container: '#8690ee'
  inverse-primary: '#bdc2ff'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fed488'
  on-secondary-container: '#785a1a'
  tertiary: '#191b1d'
  on-tertiary: '#ffffff'
  tertiary-container: '#2e3032'
  on-tertiary-container: '#969799'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e0e0ff'
  primary-fixed-dim: '#bdc2ff'
  on-primary-fixed: '#000767'
  on-primary-fixed-variant: '#343d96'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#e2e2e4'
  tertiary-fixed-dim: '#c6c6c8'
  on-tertiary-fixed: '#1a1c1d'
  on-tertiary-fixed-variant: '#454749'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Be Vietnam Pro
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Be Vietnam Pro
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-gap: 80px
---

## Brand & Style

The brand personality is defined by **discreet luxury, precision, and effortless prestige**. Designed for high-net-worth individuals and corporate executives, the UI avoids flashy gimmicks in favor of a "concierge-level" digital experience.

The design style is **Modern Minimalism with subtle Glassmorphic accents**. It prioritizes clarity and high-end aesthetics through the use of expansive whitespace (macro-typography), a deep indigo-focused palette, and technical precision. The emotional response should be one of complete confidence—users should feel they are interacting with a high-performance machine rather than just a rental application.

## Colors

The palette is anchored in **Executive Navy (#1A237E)**, providing a foundation of stability and institutional trust. 

- **Primary:** Deep Indigo/Navy used for core branding, primary actions, and high-level navigation.
- **Secondary:** A muted **Champagne Gold (#C5A059)** used sparingly for "Elite" status indicators, premium tier badges, and subtle call-to-actions that denote exclusivity.
- **Neutrals:** We utilize a "Cool Slate" scale. Backgrounds should use the Tertiary Off-White (#F5F5F7) to reduce eye strain compared to pure white, while text utilizes a rich Graphite (#121212) for maximum legibility.
- **Functional:** Success, Warning, and Error states are desaturated to maintain the premium aesthetic, ensuring they inform without disrupting the elegant color harmony.

## Typography

This design system utilizes **Be Vietnam Pro** across all levels to maintain a contemporary, approachable, yet highly professional tone. 

The typographic hierarchy is "top-heavy," meaning headlines are significantly larger than body text to create an editorial, high-fashion feel.
- **Display and Headline levels** use tighter letter-spacing and heavier weights to project authority.
- **Body text** uses generous line-heights (1.5x+) to ensure readability during travel or quick glancing.
- **Labels** utilize uppercase styling with increased letter-spacing to act as clear navigational anchors without competing with primary content.

## Layout & Spacing

The layout philosophy follows a **Fixed-Width Centered Grid** for desktop to evoke the feeling of a premium printed catalogue, transitioning to a **Fluid Grid** for mobile.

- **Rhythm:** A strict 8px base unit governs all dimensions.
- **Whitespace:** Use "Luxury Padding." Elements should never feel crowded. Section gaps of 80px or more are encouraged to separate different car categories or service offerings.
- **Mobile Adaptivity:** On mobile, margins reduce to 20px, and vertical stacking becomes the primary layout driver. Complex data (car specs) should transition from horizontal rows to structured 2-column grids.

## Elevation & Depth

To maintain a "Premium Automotive" feel, depth is conveyed through **Tonal Layers** and **Ambient Shadows**.

1.  **Base Surface:** The main background is the Tertiary Off-White (#F5F5F7).
2.  **Surface Containers:** Content cards use pure White (#FFFFFF) with a very thin, low-contrast border (1px, #E0E0E0).
3.  **Shadows:** Use "Large-Format Ambient Shadows." Shadows should be highly diffused (20px - 40px blur), low opacity (4-6%), and slightly tinted with the Primary Indigo color to create a sense of the object floating gracefully.
4.  **Glassmorphism:** Navigation bars and selection overlays should use a Backdrop Blur (12px - 20px) with a 70% opacity white fill, mimicking the frosted glass found in high-end vehicle interiors.

## Shapes

The design system uses a **Soft (0.25rem)** roundedness level. 

Luxury automotive design is about precision. While sharp corners (0px) can feel too aggressive, overly rounded corners (pill-shaped) feel too casual/playful. The Soft setting provides enough radius to feel modern and "human" while maintaining the structural integrity and technical "cut" of a premium vehicle's chassis. 
- **Buttons and Inputs:** 4px (0.25rem)
- **Cards and Modals:** 8px (0.5rem)
- **Feature Images:** 12px (0.75rem)

## Components

### Buttons
Primary buttons use the Executive Navy background with White text. The "hover" state should involve a slight darkening of the indigo and a subtle lift in shadow. Secondary buttons should use a ghost style (navy border, navy text) to maintain hierarchy.

### Input Fields
Inputs are minimalist. Use a subtle bottom-border-only approach or a very light gray stroke. Labels should always be visible (never placeholder-only) using the `label-md` style to ensure the user feels guided throughout the booking process.

### Cards (Vehicle Selection)
Vehicle cards are the hero of the application. They must feature high-quality imagery on a white background with a "Floating" shadow. Car specifications (Engine, Seats, Transmission) should be represented by thin-stroke custom icons in the Primary color.

### Chips & Badges
Used for car categories (e.g., "Luxury Sedan," "SUV," "Electric"). These should have a very light Indigo tint background with Navy text, or the Secondary Gold for "Special Offers."

### Lists & Tables
For corporate booking history, use high-density lists with subtle horizontal dividers. Ensure every row has a clear "Action" or "Status" indicator using desaturated functional colors.