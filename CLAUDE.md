# Portfolio Project

## Project Overview
Personal portfolio website for Un Sovannara (Full-Stack & AI Developer, Korea Software HRD Center trainee). A static one-page "developer journey" timeline, adapted from a Figma Community portfolio template (dark theme, hand-drawn arrows, polaroid visuals). All content comes from the CV in `docs/`.

### Privacy rules (owner decisions)
- `docs/` (CV PDF, original photo, design SVG export) is private and gitignored. Never commit it, never copy the CV into `public/`.
- Allowed on the site: name, email, phone, profile photo, "Phnom Penh, Cambodia", schools attended (including Prek Eng High School — owner approved).
- Never on the site: date of birth, sex, marital status, health, place of birth, street/home address, referees' names or contacts (use "References available on request").
- Copy lines marked `// FLAVOR` in `src/data/profile.ts` are not from the CV and await the owner's confirmation.
- Profile photo must stay metadata-free (resize/strip with sharp before adding to `public/images/`).

## Model Assignment Rules

- Architecture decisions and reviews: Use Opus
- Implementation tasks (new features, refactors): Use Sonnet
- Simple edits, formatting, renaming: Use Haiku
- Security-sensitive changes: Always escalate to Opus for review

## Sub-agent Routing

Delegate work to the sub-agents in `.claude/agents/`. Each has its model pinned in frontmatter.

| Task | Agent | Model |
|---|---|---|
| Architecture, tech-stack choices, project structure, design/code reviews | `architect` | opus |
| New features, components, pages, refactors | `implementer` | sonnet |
| Typos, formatting, renames, copy/text tweaks, small CSS value changes | `quick-editor` | haiku |
| Auth, secrets/env vars, contact forms, user input handling, dependencies, headers/CSP, deploy config | `security-reviewer` | opus |

## Workflow Rules

1. **New features**: `architect` produces a plan first, then `implementer` builds it.
2. **Security gate**: any change touching a security-sensitive area (see table) must be reviewed by `security-reviewer` before it is considered done.
3. **When in doubt**: unsure between Haiku and Sonnet → use Sonnet. Task involves design trade-offs → escalate to Opus (`architect`).
4. **Main session = orchestrator**: route work to the agents above; keep direct edits in the main session minimal.
5. **Hand-back**: if a sub-agent finds a task is outside its scope (e.g. `quick-editor` hits a logic change), it stops and reports back so the task can be re-routed.

## Conventions
- **Stack**: Next.js 16 (App Router, TypeScript), Tailwind CSS v4 (`@tailwindcss/postcss`), static export (`output: 'export'`) → `out/`.
- **Commands**: `npm run dev` (local), `npm run build` (static export to `out/`), `npm run lint`.
- **Structure**:
  - `src/data/profile.ts` — single source of truth for all copy; edit content here, not in components.
  - `src/components/` — sections (`Hero`, `Skills`, `Journey`, `Connector`, `Chapter`, `ProjectCard`, `Footer`); `decor/` (SVG arrows, squiggles, sparkles, hand notes, icons); `visuals/` (polaroid, code window, notebook, app mock-ups, sticky notes).
  - `src/lib/` — `fonts.ts` (DM Sans, Space Mono, Patrick Hand SC via `next/font`), `accents.ts` (accent → literal Tailwind classes), `site.ts` (site URL).
  - Design tokens live in the `@theme` block of `src/app/globals.css`.
- **Rules**: Server Components only (exception: `src/components/NavLinks.tsx`, the navbar scroll-spy client island), no new dependencies without review, decorative SVGs `aria-hidden`, full literal Tailwind class strings (no string-built class names).
- **Deploy**: Vercel via GitHub (`Sora121367/portfolio-me`, auto-deploy on push to `main`). Site URL comes from `NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL` (set automatically by Vercel) or the override `NEXT_PUBLIC_SITE_URL`. Security headers/CSP live in `vercel.json`; changes to them need `security-reviewer`.
