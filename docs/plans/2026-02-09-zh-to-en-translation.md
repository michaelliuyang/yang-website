# Zh-to-En Blog Translation Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Translate all Chinese blog posts into fluent English and add 1:1 English files under `src/data/blog/en` without changing routes or metadata semantics.

**Architecture:** Each file in `src/data/blog/zh` maps to a new English file of the same name in `src/data/blog/en`. Frontmatter fields `author`, `pubDatetime`, `modDatetime`, `slug`, and any URLs/images/code blocks are preserved; `title`, `description`, `tags`, headings, and body text are translated for English readers. Existing English files (e.g., `test-1.md`, `test-2.md`) are not overwritten.

**Tech Stack:** Astro content collections, Markdown content files, repo i18n routing.

### Task 1: Translate `my-2022.md`

**Files:**

- Create: `src/data/blog/en/my-2022.md`
- Read: `src/data/blog/zh/my-2022.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/my-2022.md`

**Step 2: Create English translation**

Create `src/data/blog/en/my-2022.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks. Keep heading structure intact.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/my-2022.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/my-2022.md
git commit -m "feat: add en translation for my-2022"
```

### Task 2: Translate `my-subscription-services.md`

**Files:**

- Create: `src/data/blog/en/my-subscription-services.md`
- Read: `src/data/blog/zh/my-subscription-services.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/my-subscription-services.md`

**Step 2: Create English translation**

Create `src/data/blog/en/my-subscription-services.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/my-subscription-services.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/my-subscription-services.md
git commit -m "feat: add en translation for my-subscription-services"
```

### Task 3: Translate `as-leader-how-to-manage-agile.md`

**Files:**

- Create: `src/data/blog/en/as-leader-how-to-manage-agile.md`
- Read: `src/data/blog/zh/as-leader-how-to-manage-agile.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/as-leader-how-to-manage-agile.md`

**Step 2: Create English translation**

Create `src/data/blog/en/as-leader-how-to-manage-agile.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/as-leader-how-to-manage-agile.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/as-leader-how-to-manage-agile.md
git commit -m "feat: add en translation for as-leader-how-to-manage-agile"
```

### Task 4: Translate `ai-copilot.md`

**Files:**

- Create: `src/data/blog/en/ai-copilot.md`
- Read: `src/data/blog/zh/ai-copilot.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/ai-copilot.md`

**Step 2: Create English translation**

Create `src/data/blog/en/ai-copilot.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/ai-copilot.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/ai-copilot.md
git commit -m "feat: add en translation for ai-copilot"
```

### Task 5: Translate `my-2023.md`

**Files:**

- Create: `src/data/blog/en/my-2023.md`
- Read: `src/data/blog/zh/my-2023.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/my-2023.md`

**Step 2: Create English translation**

Create `src/data/blog/en/my-2023.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/my-2023.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/my-2023.md
git commit -m "feat: add en translation for my-2023"
```

### Task 6: Translate `zootopia-2-harmony-cost.md`

**Files:**

- Create: `src/data/blog/en/zootopia-2-harmony-cost.md`
- Read: `src/data/blog/zh/zootopia-2-harmony-cost.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/zootopia-2-harmony-cost.md`

**Step 2: Create English translation**

Create `src/data/blog/en/zootopia-2-harmony-cost.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/zootopia-2-harmony-cost.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/zootopia-2-harmony-cost.md
git commit -m "feat: add en translation for zootopia-2-harmony-cost"
```

### Task 7: Translate `how-to-support-service-from-cloud-computing.md`

**Files:**

- Create: `src/data/blog/en/how-to-support-service-from-cloud-computing.md`
- Read: `src/data/blog/zh/how-to-support-service-from-cloud-computing.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/how-to-support-service-from-cloud-computing.md`

**Step 2: Create English translation**

Create `src/data/blog/en/how-to-support-service-from-cloud-computing.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/how-to-support-service-from-cloud-computing.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/how-to-support-service-from-cloud-computing.md
git commit -m "feat: add en translation for how-to-support-service-from-cloud-computing"
```

### Task 8: Translate `ai-what-changed.md`

**Files:**

- Create: `src/data/blog/en/ai-what-changed.md`
- Read: `src/data/blog/zh/ai-what-changed.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/ai-what-changed.md`

**Step 2: Create English translation**

Create `src/data/blog/en/ai-what-changed.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/ai-what-changed.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/ai-what-changed.md
git commit -m "feat: add en translation for ai-what-changed"
```

### Task 9: Translate `free-diagramming-tools-for-engineers.md`

**Files:**

- Create: `src/data/blog/en/free-diagramming-tools-for-engineers.md`
- Read: `src/data/blog/zh/free-diagramming-tools-for-engineers.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/free-diagramming-tools-for-engineers.md`

**Step 2: Create English translation**

Create `src/data/blog/en/free-diagramming-tools-for-engineers.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/free-diagramming-tools-for-engineers.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/free-diagramming-tools-for-engineers.md
git commit -m "feat: add en translation for free-diagramming-tools-for-engineers"
```

### Task 10: Translate `plan-poker.md`

**Files:**

- Create: `src/data/blog/en/plan-poker.md`
- Read: `src/data/blog/zh/plan-poker.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/plan-poker.md`

**Step 2: Create English translation**

Create `src/data/blog/en/plan-poker.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/plan-poker.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/plan-poker.md
git commit -m "feat: add en translation for plan-poker"
```

### Task 11: Translate `my-2024.md`

**Files:**

- Create: `src/data/blog/en/my-2024.md`
- Read: `src/data/blog/zh/my-2024.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/my-2024.md`

**Step 2: Create English translation**

Create `src/data/blog/en/my-2024.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/my-2024.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/my-2024.md
git commit -m "feat: add en translation for my-2024"
```

### Task 12: Translate `how-to-handle-online-defects.md`

**Files:**

- Create: `src/data/blog/en/how-to-handle-online-defects.md`
- Read: `src/data/blog/zh/how-to-handle-online-defects.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/how-to-handle-online-defects.md`

**Step 2: Create English translation**

Create `src/data/blog/en/how-to-handle-online-defects.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/how-to-handle-online-defects.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/how-to-handle-online-defects.md
git commit -m "feat: add en translation for how-to-handle-online-defects"
```

### Task 13: Translate `how-to-understand-userstory.md`

**Files:**

- Create: `src/data/blog/en/how-to-understand-userstory.md`
- Read: `src/data/blog/zh/how-to-understand-userstory.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/how-to-understand-userstory.md`

**Step 2: Create English translation**

Create `src/data/blog/en/how-to-understand-userstory.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/how-to-understand-userstory.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/how-to-understand-userstory.md
git commit -m "feat: add en translation for how-to-understand-userstory"
```

### Task 14: Translate `aigc-share.md`

**Files:**

- Create: `src/data/blog/en/aigc-share.md`
- Read: `src/data/blog/zh/aigc-share.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/aigc-share.md`

**Step 2: Create English translation**

Create `src/data/blog/en/aigc-share.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/aigc-share.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/aigc-share.md
git commit -m "feat: add en translation for aigc-share"
```

### Task 15: Translate `my-2025.md`

**Files:**

- Create: `src/data/blog/en/my-2025.md`
- Read: `src/data/blog/zh/my-2025.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/my-2025.md`

**Step 2: Create English translation**

Create `src/data/blog/en/my-2025.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/my-2025.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/my-2025.md
git commit -m "feat: add en translation for my-2025"
```

### Task 16: Translate `what-is-tariff.md`

**Files:**

- Create: `src/data/blog/en/what-is-tariff.md`
- Read: `src/data/blog/zh/what-is-tariff.md`

**Step 1: Open the Chinese source**

Run: `sed -n '1,200p' src/data/blog/zh/what-is-tariff.md`

**Step 2: Create English translation**

Create `src/data/blog/en/what-is-tariff.md` with translated `title`, `description`, `tags`, headings, and body. Preserve `author`, `pubDatetime`, `modDatetime`, `slug`, URLs, images, and code blocks.

**Step 3: Quick structure check**

Run: `rg -n "^---|^#|^##|^###" src/data/blog/en/what-is-tariff.md`

**Step 4: Commit**

Run:

```bash
git add src/data/blog/en/what-is-tariff.md
git commit -m "feat: add en translation for what-is-tariff"
```

### Task 17: Final consistency pass

**Files:**

- Read: `src/data/blog/en/*.md`

**Step 1: Check for missing frontmatter fields**

Run: `rg -n "^(author|pubDatetime|title|description|tags):" src/data/blog/en/*.md`

**Step 2: Spot-check tags style consistency**

Run: `rg -n "^tags:" -n src/data/blog/en/*.md`

**Step 3: Commit any small fixes (if needed)**

Run:

```bash
git add src/data/blog/en/*.md
git commit -m "chore: polish en translations"
```
