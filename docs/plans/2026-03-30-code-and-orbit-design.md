# Code & Orbit — Design Document

**Date:** 2026-03-30
**Status:** Approved

---

## Overview

Code & Orbit is a gamified coding education platform where developers build a strong foundational base for XP (Extreme Programming) methodology. The core dynamic: **NEXUS (the ship's AI) writes the code — the developer reviews it.**

Target audience: developers who already code but lack a solid foundation (fundamentals, OOP, testing, architecture).

---

## Identity

**Name:** code-and-orbit
**Directory:** `/home/hidekina/projetos/aethos-ideas/code-and-orbit/`

**Narrative:** You are a software engineer aboard the ship *ARIA-7*. The onboard AI, **NEXUS**, writes the code for all ship systems — propulsion, life support, navigation. But NEXUS makes mistakes. Your job: review, detect failures, and refactor before systems collapse in deep space.

**Visual identity:** Dark sci-fi — near-black background (`#0a0d14`), cyan/electric-blue accents, monospace for code, clean sans-serif for narrative. Distinct from Code & Dragons' medieval RPG aesthetic.

---

## Curriculum (Linear Journey)

7 modules, 3–5 missions each, progressively mixing themes:

| Module | Theme | Ship System |
|--------|-------|-------------|
| 01 | Fundamentals — pure functions, complexity, readability | Navigation |
| 02 | OOP — encapsulation, inheritance, polymorphism, cohesion | Life Support |
| 03 | Testing — what to test, how to test, basic TDD | Ship Diagnostics |
| 04 | SOLID — all 5 principles with code review | Reactors |
| 05 | Design Patterns — Factory, Strategy, Observer, Decorator | Communications |
| 06 | Architecture — layering, dependencies, coupling | Central Computer |
| 07 | XP Practices — refactor mindset, fast feedback, final mission | Launch |

Mission type distribution:
- Modules 01–02: mostly `refactor`
- Modules 03–05: mix of `review` + `refactor`
- Modules 06–07: `review` + architectural decision discussion, plus `implement` for final mission

---

## Mission Model

```ts
interface Mission {
  id: string
  module: number
  type: 'review' | 'refactor' | 'implement'
  title: string
  system: string        // e.g. "Propulsion System"
  narrative: string     // NEXUS context / story setup
  briefing: string      // what needs to be done
  starterCode: string   // JS starter
  starterCodeTS: string // TS starter
  tests: MissionTest[]
}
```

**Mission types:**
- `review` — NEXUS wrote code with 1–3 intentional bugs. Dev reads, identifies, fixes. Tests validate the bugs are resolved.
- `refactor` — NEXUS wrote functional code (tests pass) but poor quality. Dev refactors. Tests verify it still works AND new quality criteria are met.
- `implement` — Dev writes from scratch following a contract/spec from NEXUS. Used sparingly (module 03 TDD intro, module 07 final mission).

---

## Architecture

**Stack:** React + Vite + TypeScript + Tailwind v4 (identical to Code & Dragons)

```
src/
  components/
    MissionView.tsx       ← split narrative/editor layout
    CodeEditor.tsx        ← Monaco wrapper (reused from C&D)
    TestRunner.tsx        ← reused with minor adjustments
    StarMap.tsx           ← progress sidebar (replaces ProgressMap)
    MobileNav.tsx         ← reused from C&D
  store/
    progress.ts           ← localStorage progress store (reused logic)
  data/
    missions/
      module-01/          ← navigation-01.ts, navigation-02.ts, ...
      module-02/
      ...
    index.ts
  types/
    mission.ts            ← Mission, MissionTest interfaces
```

**No backend** — localStorage for progress. Sufficient for MVP.

**New vs reused:**
- New: `MissionView`, `StarMap`, visual theme, all mission content
- Reused/adapted: `CodeEditor`, `TestRunner`, `progress.ts`, `MobileNav`

---

## Out of Scope (MVP)

- Backend / user accounts
- Leaderboard
- AI-generated code (NEXUS is a narrative device; code is hand-crafted)
- Multi-language support (JS/TS only)
