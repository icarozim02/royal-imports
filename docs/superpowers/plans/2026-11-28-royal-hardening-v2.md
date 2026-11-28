# Royal Imports Hardening V2 Implementation Plan

> **For agentic workers:** Execute the tasks below in order in this workspace. Preserve pre-existing uncommitted design work; do not deploy or change the remote Supabase project.

**Goal:** Close locally verifiable security, integrity, privacy, and performance gaps and produce an evidence-based release decision.

**Architecture:** Keep the Next.js app and Supabase RLS model. Tighten public/admin boundaries and upload behavior in existing modules, then verify with PGlite, Playwright, build, and Lighthouse. Record remote and business dependencies as unverified gates.

**Tech Stack:** Next.js 16.4.6, React 19.3, TypeScript, Supabase JS/SSR, PGlite, Vitest, Playwright, Lighthouse.

**Spec:** User attachment `5ee74cb1-f902-4361-a5cc-d5cd90fa624e/Texto colado.txt`.

**Execution status, 28/11/2026:** All locally available checks and fixes are recorded in `docs/auditoria/2026-11-28-hardening-v2.md`. The unchecked remote items below remain release blockers, not skipped work. The local preview is available on port 3100; no deploy was made.

## Global Constraints

- Preserve the Royal visual identity and all existing user changes.
- No production deploy, remote schema mutation, live destructive test, paid service, or secret exposure.
- Do not claim remote Auth, Storage, CDN, or legal approval from local tests.
- Keep analytics off by default and public policy drafts outside `site/public`.

## Review Focus

- An unauthenticated call to a known Server Action must not change price or WhatsApp.
- A stale admin edit must leave the previous product and photo intact.
- A public response after an admin request must contain no admin cookie or private data.
- A public map must not contact Google before interaction.
- A cold catalog failure must not silently show old seed prices.

### Task 1: Authorization and cache boundary

**Files:** `site/proxy.ts`, `site/lib/admin/session.ts`, `site/tests/unit/database.test.ts`, `site/tests/e2e/admin.spec.ts`, report under `docs/auditoria/`.

- [ ] Add actor tests for RLS revocation, settings, and RPC; record Auth/Storage gaps separately.
- [ ] Inspect public and admin HTML, Flight, cookies, cache headers, and JS requests in isolated browser contexts.
- [ ] Fix any proven cache or bundle leak without weakening CSP.
- [ ] Re-run unit and browser tests.

### Task 2: Storage and commercial integrity

**Files:** `site/lib/admin/photo.ts`, `site/lib/images/normalize.ts`, `site/app/admin/actions.ts`, `site/tests/unit/images.test.ts`, new dry-run inventory script under `tools/`.

- [ ] Pin an operational upload limit consistent across client, Server Action, server decoder, and Storage.
- [ ] Verify magic bytes, dimensions, EXIF stripping, overwrite behavior, concurrency, and cleanup failures.
- [ ] Add a read-only orphan inventory with explicit dry-run output; do not delete objects automatically.
- [ ] Re-run unit tests and build.

### Task 3: Performance and privacy

**Files:** `site/app/layout.tsx`, public page components, relevant CSS, `site/tests/e2e/`, performance report.

- [ ] Measure the current build with five comparable Lighthouse mobile runs and retain breakdown data.
- [ ] Make only trace-supported changes to the first render; check security and visual regressions.
- [ ] Verify analytics disabled and map quiet in clean browser contexts.
- [ ] Measure the final build five times, record median and spread, and compare against 2.5 s LCP.

### Task 4: Operation and release evidence

**Files:** consolidated reports and runbooks under `docs/auditoria/` and `docs/security/`, private policy draft under `docs/security/`.

- [ ] Record permission matrix, coverage matrix, cache and storage evidence, cost controls, backup/restore process, incident response, controller information, and legal draft.
- [ ] Check tracked and untracked secret-bearing surfaces without printing secrets; run dependency audit.
- [ ] Verify lint, type checking, unit, E2E, build, and `git diff --check`.
- [ ] Issue PASS/FAIL/BLOCKED/NOT VERIFIED gates and a NO-GO/CONDITIONAL GO/GO decision with evidence.
