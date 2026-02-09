# Zh-to-En Blog Translation Design

**Goal:** Create fluent English versions of all Chinese blog posts while preserving existing i18n structure and URLs.

**Architecture:** Each Chinese post in `src/data/blog/zh` maps 1:1 to an English post in `src/data/blog/en` with the same filename and slug. We only add new English files for missing translations; existing English files are never overwritten without explicit confirmation. This keeps the `blog-en` collection and `getPath` logic intact.

**Tech Stack:** Astro content collections (`src/content.config.ts`), Markdown content files, existing i18n routing (`src/pages/[lang]/...`).

## Scope and Rules

- Translate `title`, `description`, headings, paragraphs, lists, and tags.
- Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, and all URLs/images/code blocks.
- Keep paragraph and heading structure aligned to the Chinese original.
- For quotes, prefer common English translations; if uncertain, keep original text and add a brief English explanation.
- Tags become semantic English equivalents and should be consistent in style.

## Workflow

1. Enumerate all files in `src/data/blog/zh`.
2. Enumerate all files in `src/data/blog/en`.
3. Create a conflict list for any English file that already exists (e.g., `test-2.md`) and pause for confirmation.
4. For each non-conflicting Chinese post, create an English file in `en/` with translated frontmatter and body.
5. Provide a summary of created/updated files and highlight any manual-review hot spots (quotes, proper nouns, ambiguous phrases).

## Error Handling

- If a Chinese file fails to parse or is missing required frontmatter fields, stop and report the filename.
- If a translation requires external confirmation (e.g., a canonical English title for a well-known quote), flag it for review instead of guessing.

## Verification

- No automatic build/lint by default.
- Provide a concise checklist of completed translations and any pending decisions.
