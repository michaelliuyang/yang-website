# Root Zh Homepage Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Render the Chinese homepage directly at `/` with no redirect.

**Architecture:** Replace the root redirect page with a fixed-lang (`zh`) homepage that reuses existing layout/components and data-loading logic from the localized homepage.

**Tech Stack:** Astro, TypeScript, Astro components, existing i18n utilities.

### Task 1: Render Chinese Homepage at Root

**Files:**

- Modify: `src/pages/index.astro`
- Reference: `src/pages/[lang]/index.astro`

**Step 1: Write the failing test**
Skip automated tests per user approval (repo has no test harness). Instead, plan for manual verification in Step 4.

**Step 2: Run test to verify it fails**
Skipped (no test harness). Confirm current behavior shows redirect interstitial at `/`.

**Step 3: Write minimal implementation**
Update `src/pages/index.astro` to render the Chinese homepage directly by:

- Importing the same components and utilities as `src/pages/[lang]/index.astro`.
- Fetching posts for `lang = "zh"` via `getSortedPosts`.
- Rendering the same sections (hero, featured posts, recent posts) with `t("zh", ...)` and `HomeIntroZh`.

**Step 4: Run test to verify it passes**
Manual verification:

- Open `/` and confirm it renders the Chinese homepage without any redirect screen.
- Confirm `/zh/` still renders correctly and language switcher (if present) still works.

**Step 5: Commit**

```bash
git add src/pages/index.astro
git commit -m "fix: render zh homepage at root"
```
