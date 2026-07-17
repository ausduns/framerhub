# Project Constitution: Next.js + Tailwind + TypeScript

## Core Philosophy
We build interfaces that look like $50,000 custom web applications. We completely reject generic, unstyled "AI slop." Every UI element must be highly polished, visually balanced, deeply interactive, and accessible.

## Build & Run Commands
- Dev Server: `npm run dev`
- Build Project: `npm run build`
- Lint Codebase: `npm run lint`
- Type Check: `npx tsc --noEmit`

## Front-End UI & Design Style Guide
- **Tailwind-First:** Do not write custom raw CSS files unless strictly necessary. Use Tailwind utility classes.
- **Strict Token Adherence:** Only use the custom spacing, border-radius, font-families, and animation easings defined in `tailwind.config.ts`.
- **Contrast & Depth:** Use clean depth hierarchies. Elevate elements with subtle borders (`border-neutral-100` or dark-mode equivalents) and precise shadow tokens instead of high-contrast solid borders.
- **Micro-Interactions:** Every interactive element (buttons, links, inputs) must have explicit hover, focus, active, and disabled states. Utilize CSS transitions (`transition-all duration-200 ease-out`).
- **Icons:** Use `lucide-react` for iconography. Keep icon sizing highly consistent (usually `w-4 h-4` or `w-5 h-5` with proportional strokes).

## Code Style & Conventions
- **Components:** Write functional React components using TypeScript. Prefer arrow functions. Use explicit prop interfaces.
- **File Structure:** Co-locate component-specific subcomponents in the same file if they are small, or place reusable primitives in `src/components/ui/`.
- **Next.js Conventions:** Use `src/app/` App Router structure. Ensure Client Components are explicitly labeled with `"use client"` at the top of the file, while keeping the layout tree Server-first wherever possible.

## Local Skill Handshake Protocols
Before generating code or structural systems, check the workspace for local skill integrations:
1. **If Design-Heavy:** Reference `claude-frontend-design-SKILL.md` or `taste-skill` specifications to eliminate basic default component grids.
2. **If Marketing/SEO-Heavy:** Run audit evaluations against guidelines in `claude-seo-prompt-pack.md` and `ads-skill` requirements.
3. **If Database/Transaction-Heavy:** Utilize memory schemas from the `claude-tone-memory-main` templates to prevent state mismatch.