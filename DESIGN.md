# DESIGN.md
# MendingMana.ai — Neo-Brutalism Design System

## Overview

This document defines the visual identity and UI behavior for MendingMana.ai.

The interface should feel loud, chaotic, playful, internet-native, and intentionally imperfect — inspired by:
- Protest posters
- Sticker-bomb aesthetics
- Zines
- Underground digital culture
- Gen-Z meme interfaces
- Early internet visual overload

The UI must NOT feel:
- Minimalist
- Corporate
- Elegant
- Soft
- Clean in a traditional SaaS sense

The target emotional response:
> "This app roasted me financially before I even clicked checkout."

---

# 1. Core Visual Philosophy

## Design Principle: "Sticker-Slapped Chaos"

Every screen should feel layered and energetic.

UI elements should:
- Slightly overlap
- Use aggressive contrast
- Have exaggerated borders and shadows
- Look tactile and clickable
- Feel intentionally "DIY internet"

Avoid:
- Glassmorphism
- Smooth gradients
- Soft blur shadows
- Excessive whitespace
- Overly symmetrical layouts

---

# 2. Color Palette (High-Contrast Pop)

| Purpose | Color | Hex |
|---|---|---|
| Main Background | Pure Black | `#000000` |
| Surface / Card | Pure White | `#FFFFFF` |
| Primary Accent | Neon Lime | `#ADFF00` |
| Secondary Accent | Electric Orange | `#FF3D00` |
| Tertiary Accent | Vivid Purple | `#7000FF` |
| Error / Danger | Hot Red | `#FF1744` |
| Text Primary | Black | `#000000` |
| Text Inverted | White | `#FFFFFF` |

---

# 3. Typography

## Headings
Recommended fonts:
- Archivo Black
- Public Sans (900)

Rules:
- Bold
- All caps for major headings
- Tight spacing
- High visual weight

Example:
```css
font-weight: 900;
text-transform: uppercase;
letter-spacing: -0.04em;
```

---

## Body Text

Recommended fonts:
- Space Grotesk
- JetBrains Mono

The tone should feel:
- Technical
- Internet-native
- Slightly chaotic
- Casual but readable

---

# 4. Layout System

## Bento Grid Structure

The result page should use an asymmetric Bento Grid layout.

Characteristics:
- Uneven card sizes
- Dynamic visual hierarchy
- Controlled chaos
- Mobile-first responsiveness

Recommended sections:
- Sarcasm Score
- Reality Check Text
- Food Equivalency Cards
- Vibe Status Badge
- Share Button

---

# 5. UI Component Rules

## Borders

Every major component must have visible borders.

Standard:
```css
border: 4px solid black;
```

Tailwind:
```txt
border-4 border-black
```

---

## Shadows

Shadows must be:
- Hard
- Sharp
- Non-blurred
- Offset in 2D style

Example:
```css
box-shadow: 8px 8px 0px 0px rgba(0,0,0,1);
```

Tailwind:
```txt
shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
```

Avoid:
- Blur shadows
- Glow effects
- Realistic elevation

---

## Hover Interactions

Elements should physically move on hover.

Recommended:
```txt
hover:-translate-x-1
hover:-translate-y-1
hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]
transition-all duration-150
```

The interaction should feel punchy and tactile.

---

# 6. Visual Components

## Progress Bar

Do NOT use:
- Circular loaders
- Soft animated rings

Use:
- Horizontal bars
- Chunky indicators
- Hard edges
- Neon Lime fill

The bar should visually feel like a "danger meter."

---

## Vibe Status Badge

Badges should:
- Be rectangular
- Slightly rotated
- Feel like stickers

Examples:
```txt
rotate-2
-rotate-3
rotate-1
```

Suggested vibe:
- "DOMPET KRITIS"
- "GAYA ELIT"
- "PAYLATER WARRIOR"
- "AKHIR BULAN CORE"

---

## Food Equivalency Cards

Cards representing:
- Ayam Geprek
- Coffee
- Seblak

Should include:
- Large numbers
- Cartoonish icons
- Loud labels
- Asymmetric placement

---

# 7. Motion & Animation

Use Framer Motion sparingly but intentionally.

Recommended interactions:
- Pop-in entrance
- Slight shake on high sarcasm score
- Button smash effect
- Sticker-like bounce

Animation timing:
- Fast
- Snappy
- Comedic

Avoid:
- Slow luxury animations
- Smooth premium transitions

---

# 8. Audio Feedback (Optional)

Recommended sound effects:
- Cash register
- "Cha-ching!"
- Item falling
- Error buzz
- Meme-style impact sounds

Trigger moments:
- Scan completed
- Sarcasm score revealed
- Rem Darurat button clicked

---

# 9. Mobile-First Requirements

Primary audience:
- Indonesian Gen-Z mobile users

Requirements:
- Thumb-friendly buttons
- Large typography
- Responsive Bento stacking
- Fast loading
- No tiny interactions

---

# 10. Accessibility Notes

Despite the chaotic visual style:
- Maintain readable contrast
- Ensure text remains legible
- Avoid excessive motion
- Preserve keyboard accessibility
- Maintain semantic HTML structure

---

# 11. Tailwind CSS Utility Presets

## Primary Button
```txt
bg-[#ADFF00]
text-black
border-4
border-black
font-black
uppercase
px-6
py-3
shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
hover:-translate-x-1
hover:-translate-y-1
transition-all
```

---

## Neo-Brutal Card
```txt
bg-white
border-4
border-black
p-6
shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
```

---

## Warning Card
```txt
bg-[#FF3D00]
text-white
border-4
border-black
```

---

# 12. Forbidden Design Patterns

Do NOT use:
- Glassmorphism
- Apple-style minimalism
- Smooth SaaS gradients
- Tiny subtle shadows
- Thin borders
- Overly polished fintech visuals
- Corporate dashboard aesthetics

This product should feel rebellious, loud, funny, and culturally online.
