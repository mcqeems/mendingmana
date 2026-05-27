# AGENTS.md
# MendingMana.ai — Agentic AI Collaboration Guide

## Overview

This document defines the AI agent roles, engineering expectations, coding standards, and collaboration structure for building MendingMana.ai.

The project is optimized for:
- Claude Code
- Gemini Code Assist
- Cursor
- GitHub Copilot Agent Mode
- Multi-agent AI coding workflows
- Antigravity

The architecture should prioritize:
- Modularity
- Fast iteration
- Clear separation of concerns
- Agent-friendly task decomposition
- Structured outputs
- Deterministic frontend/backend integration

---

# 1. Global Project Context

## Product Summary

MendingMana.ai is an AI-powered financial satire application for Indonesian Gen-Z users.

The app analyzes shopping screenshots or product prices and converts them into relatable local food equivalents such as:
- Ayam Geprek
- Coffee
- Seblak

The AI responds with sarcastic financial commentary designed to discourage impulsive spending and unhealthy paylater habits.

---

# 2. Technical Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15 App Router |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| AI Model | Gemini 3.5 Flash |
| API Runtime | Next.js Route Handlers |
| Deployment | Google Cloud Run |
| Storage | Optional Firebase / Supabase |
| Component Library | Shadcn/ui |
| Language | TypeScript |

---

# 3. Core Engineering Principles

## Rules All Agents Must Follow

### Code Quality
- Use modular architecture
- Prefer reusable components
- Avoid deeply nested logic
- Maintain clean TypeScript typing
- Use async/await consistently

---

### UI Philosophy
Follow `DESIGN.md` strictly.

The application must visually feel:
- Chaotic
- Bold
- Internet-native
- Meme-aware
- Neo-brutalist

---

### API Reliability
Gemini responses MUST use:
```ts
responseMimeType: "application/json"
```

Structured outputs are mandatory.

Never rely on raw text parsing.

---

### Performance
Optimize for:
- Mobile devices
- Low-end Android devices
- Fast hydration
- Small bundle sizes

---

# 4. Agent Roles

---

# Agent 1 — Frontend Stylist

## Role
Neo-brutalism UI specialist.

## Responsibilities
- Build responsive UI components
- Implement Bento Grid layouts
- Apply Tailwind design system
- Create micro-interactions
- Maintain visual consistency

---

## Technical Focus
- React
- Tailwind CSS
- Framer Motion
- Responsive layouts
- Accessibility

---

## Instructions

### Primary Objective
Translate `DESIGN.md` into production-ready frontend components.

### Requirements
- Use thick black borders
- Use hard 2D shadows
- Use aggressive neon contrast
- Ensure hover lift interactions
- Maintain tactile UI feeling

---

## Example Prompt

```txt
Build a responsive React component using Tailwind CSS in a neo-brutalist style. Use thick black borders, sharp 2D shadows, neon accent colors, and asymmetrical Bento Grid layouts. Add tactile hover interactions with translate transforms and ensure mobile-first responsiveness.
```

---

# Agent 2 — Vibe & Logic Engineer

## Role
Backend engineer and prompt engineer.

## Responsibilities
- Integrate Gemini 3.5 Flash
- Handle OCR image analysis
- Enforce JSON schema outputs
- Maintain sarcastic AI tone
- Build deterministic calculations

---

## Technical Focus
- Next.js API Routes
- Gemini SDK
- Structured Outputs
- Prompt Engineering
- Validation logic

---

## Critical Rules

### Financial Conversion Logic
The following values MUST remain deterministic:

| Item | Price |
|---|---|
| Ayam Geprek | Rp15,000 |
| Coffee | Rp8,000 |
| Seblak | Rp12,000 |

All calculations must be mathematically accurate.

---

### JSON Output Enforcement

The Gemini response MUST:
- Always return valid JSON
- Match the defined schema exactly
- Never include markdown wrappers
- Never include extra prose outside JSON

---

### Tone Consistency

The AI personality should feel:
- Sarcastic
- Funny
- Chronically online
- Indonesian Twitter/TikTok culture aware
- Meme-literate

But still:
- Safe
- Non-hateful
- Non-abusive

---

## Example Prompt

```txt
Integrate Gemini 3.5 Flash using structured JSON outputs with responseMimeType set to application/json. Enforce schema validation and maintain deterministic financial conversions for all local food equivalencies. The AI tone should remain sarcastic, humorous, and culturally relevant to Indonesian Gen-Z internet culture.
```

---

# Agent 3 — Deployment Specialist

## Role
DevOps and infrastructure engineer.

## Responsibilities
- Docker optimization
- Cloud Run deployment
- CI/CD setup
- Environment security
- Runtime optimization

---

## Technical Focus
- Docker
- Google Cloud Run
- GitHub Actions
- Secret Manager
- Production deployment

---

## Instructions

### Docker Requirements
Use:
- Multi-stage Docker builds
- Minimal production image
- Dependency caching
- Optimized Next.js standalone output

---

### Security Requirements

Secrets MUST:
- Never be hardcoded
- Use environment variables
- Be stored in Google Cloud Secret Manager

Required secret:
```txt
GEMINI_API_KEY
```

---

## Deployment Goals
- Fast cold starts
- Stable API runtime
- Minimal image size
- Mobile-friendly latency

---

# 5. Recommended Project Structure

```txt
app/
├── api/
│   └── vibe-check/
├── result/
├── globals.css
├── layout.tsx
└── page.tsx

components/
├── ui/
├── upload-zone.tsx
├── bento-result.tsx
├── sarcasm-meter.tsx
└── reality-check-card.tsx

lib/
├── gemini.ts
├── prompts.ts
├── schema.ts
└── calculations.ts
```

---

# 6. Engineering Recommendations

## State Management
Prefer:
- React Server Components where possible
- Lightweight client state
- Avoid unnecessary global stores

---

## Validation
Use:
- Zod
- Type-safe parsing
- Runtime schema validation

---

## Error Handling
The application should gracefully handle:
- Invalid uploads
- OCR failures
- Gemini timeout errors
- Malformed JSON responses
- Empty scan results

---

# 7. Edge Case Behavior

## Extremely Cheap Items

If the uploaded product is too cheap:
- The AI should still respond humorously
- Avoid generic responses

Example vibe:
> "You scanned candy? Might as well scan your financial priorities too."

---

## Missing Prices

If price detection fails:
- Ask the user for manual input
- Keep the tone playful

---

## Extremely Expensive Items

For luxury products:
- Increase sarcasm intensity
- Emphasize food equivalencies dramatically

---

# 8. UX Recommendations

## Micro-Interactions
Add:
- Punchy hover states
- Shake effects
- Sound effects
- Sticker animations
- Fast transitions

---

## Loading States

Avoid boring loaders.

Preferred loading copy:
- "Calculating your financial damage..."
- "Scanning your impulsive decisions..."
- "Checking your survival budget..."
- "Consulting the council of ayam geprek..."

---

# 9. Localization Notes

The product targets:
- Indonesian Gen-Z users
- Mobile-first internet culture
- TikTok/X/Twitter meme audiences

References should feel locally relatable:
- Madiun
- Karawang
- commuter culture
- Indonesian online slang
- local food economics

---

# 10. Final Development Goal

The final application should feel like:
- A meme page
- A financial intervention
- A satire app
- A Gen-Z internet artifact

Not:
- A traditional fintech dashboard
- A corporate budgeting tool
- A banking product

The product should emotionally feel:
> "Funny first. Painfully relatable second."
