# Design Brief: Blockchain Land Management

## Overview
Blockchain land registry and marketplace with premium tech aesthetic. Electric teal + sunset orange. Interactive map visualization. Mobile-first responsive. Light + dark mode.

## Tone & Differentiation
Futuristic-premium meets trustworthy. Bold geometric typography. Blockchain immutability via transparent design language. Interactive map tiles with hover states. Avoid corporate sterility — execution is distinctive and memorable.

## Color Palette (OKLCH)

| Role | Light | Dark | Notes |
|------|-------|------|-------|
| **Primary (Teal)** | 0.68 0.14 196 | 0.78 0.15 196 | Electric, technical, core CTAs |
| **Secondary (Orange)** | 0.72 0.15 42 | 0.73 0.16 42 | Warm, approachable, secondary actions |
| **Background** | 0.98 0 0 | 0.13 0 0 | Clean, minimal |
| **Card** | 0.99 0 0 | 0.17 0 0 | Elevated surfaces |
| **Foreground** | 0.16 0 0 | 0.96 0 0 | Body text, high contrast |
| **Muted** | 0.92 0 0 | 0.23 0 0 | Secondary text, disabled states |
| **Border** | 0.88 0 0 | 0.25 0 0 | Structural dividers |
| **Status-Available** | Green 100/900 | Green 900/200 | Land parcel available |
| **Status-Pending** | Amber 100/900 | Amber 900/200 | Transaction in progress |
| **Status-Sold** | Red 100/900 | Red 900/200 | Land sold/unavailable |

## Typography
- **Display**: GeneralSans (geometric, modern, headlines & navigation)
- **Body**: DMSans (clean, readable, content)
- **Mono**: GeistMono (technical IDs, transaction hashes, blockchain data)

## Shape Language
- **Base radius**: 8px (rem: 0.5)
- **Cards**: 8px with 1px border
- **Buttons**: 8px rounded, scale-95 on press
- **Tiles**: 8px with 2px teal border on hover

## Structural Zones

| Zone | Treatment | Contrast |
|------|-----------|----------|
| **Header** | bg-card, border-b, elevated shadow | Distinct from content |
| **Main Content** | bg-background with card grid | Neutral backdrop |
| **Sidebar** | bg-sidebar with primary accent | Optional right panel for tx history |
| **Footer** | bg-muted/30, border-t, text-muted-foreground | Recessive |

## Spacing & Rhythm
- **Grid**: 4px base, 8/12/16/24/32px intervals
- **Padding**: 1rem card inner, 2rem section, 0.5rem button
- **Gap**: 12px between cards, 16px between sections

## Component Patterns
- **Buttons**: `.btn-primary` (teal), `.btn-secondary` (orange) with active:scale-95
- **Cards**: `.card-elevated` with hover shadow transition
- **Tiles**: `.tile-land` with border-2 teal on hover, 2-3 column responsive grid
- **Badges**: `.status-available`, `.status-pending`, `.status-sold` with semantic colors

## Motion
- **Default transition**: 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- **Fade-in**: 0.3s, content entrance
- **Slide-up**: 0.4s, cards/modals pop-in from bottom
- **Pulse-subtle**: 2s infinite, pending/loading states
- **Active button**: scale-95 on click

## Constraints
- No raw hex or RGB colors — OKLCH only
- No default Tailwind shadows — use custom elevation tokens
- No generic gradients — use solid colors with subtle opacity shifts
- Min text contrast AA+ in both modes
- Interactive elements (buttons, tiles) must have hover states

## Signature Detail
**Blockchain Glyph Accent**: Subtle chain-link icon or immutability symbol in transaction list headers. Reinforces transparency and trust narrative without overdesign.
