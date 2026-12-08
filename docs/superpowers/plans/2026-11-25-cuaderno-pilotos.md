# Cuaderno matemático Implementation Plan

> For agentic workers: use shared interfaces below, with independent lesson implementations and a final review. Track steps with checkboxes.

**Goal:** Deliver four reviewable notebook pilots without replacing existing lessons.
**Architecture:** Additive App Router pages, a common notebook reader and SVG interaction primitives; topic components own shared construction state across pedagogical pages.
**Tech Stack:** Existing Next.js, React, TypeScript, SVG, KaTeX, Vitest and Playwright.
**Spec:** ../specs/2026-11-25-cuaderno-pilotos-design.md

## Global constraints

No new dependencies. Preserve original dirty checkout and current lessons. Maintain 768 px gate pending clarification. Bounded finite numbers, true graph scales, direct manipulation with keyboard and numeric alternatives. No endless lesson scroll, no forced animations, no multiple-choice practice.

## Review focus

- Corrupt/blocked localStorage must not crash or restore invalid geometry.
- Editing a number or moving a point must not also change the page.
- Coincident points must not present a secant as a tangent or divide by zero.
- Reversed/equal integration bounds and sign changes must preserve oriented integral vs geometric area.
- A 768 px viewport or a short desktop must retain readable text and complete constructions.

## Tasks

1. Reader and primitives (root)
   - [x] Write and run failing tests for navigation, persistence, input validation and keyboard point movement.
   - [x] Add notebook.tsx, primitives.tsx, state.ts and notebook.css; use MathRenderer for formulas.
   - [x] Implement numbered sheets, index, direct access, last-page restore, guarded swipe, optional wide spread and reduced-motion support.
2. Geometry and algebra pilots (independent implementer)
   - [x] Test mathematical invariants first, then implement PythagorasLesson.tsx and MatricesLesson.tsx with explanation, exploration, worked examples and manipulative practice.
3. Calculus pilots (independent implementer)
   - [x] Test derivatives/integrals edge cases first, then implement DerivativesLesson.tsx and IntegralsLesson.tsx with the same composition API.
4. Integration and validation (root)
   - [x] Add /aprender/cuaderno index and /[topic] pages, minimal catalog link and maintainer documentation.
   - [x] Run unit suite, lint, build and browser checks, verify all pages and persisted interaction state, then request fresh code review and resolve material findings. Baseline suite/lint issues are recorded in docs/cuaderno-pilotos.md.

## Shared interfaces

`Notebook({lessonId,title,level,pages:string[],children:(page:number)=>ReactNode,onReset:()=>void})` owns pagination and invokes page content, once per visible sheet. Lesson state must live above this render function.

`useNotebookState<T extends object>(key:string,initial:T,validate?:(unknown)=>T):[T,Dispatch<SetStateAction<T>>]` persists a finite JSON construction. Lessons provide a validator to clamp externally loaded values.

`Formula({tex:string})`, `Note({children,tone?:'purple'|'green'|'red'|'blue'})`, `PageHeading({children,eyebrow?:string})`, `EditableNumber({label,value,onChange,min,max,step?})`, `WorkedSteps({id,steps:{tex,reason}[]})`.

`CartesianPlane({label,xMin,xMax,yMin,yMax,children:(plot:Plot)=>ReactNode})`: 480×320 SVG, Plot exposes x(value),y(value),unx(pixel),uny(pixel),path(fn),left,right,top,bottom. Child paths clipped to plot boundaries.

`DraggablePoint({x,y,label,onMove:(pixelX,pixelY)=>void,color?,step?})`: pixel positions inside SVG; Pointer Events with capture, keyboard arrows and SVG CTM conversion. Clamp/constraint is topic's responsibility. `data-notebook-interactive` guards page gestures and keys. SVG uses .nb-graph, other composition classes: .nb-columns, .nb-lead, .nb-caption, .nb-inline, .nb-section-title, .nb-feedback, .nb-controls.
