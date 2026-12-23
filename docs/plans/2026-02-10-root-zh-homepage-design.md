# Root Zh Homepage Design

## Goal

Make the root path `/` render the Chinese homepage directly (no redirect). English users will switch language manually. Keep `/zh/` and `/en/` routes intact.

## Scope

- Replace the root redirect page with a real page that renders the same content as the Chinese homepage.
- Preserve existing i18n routing and middleware behavior for `/zh/*` and `/en/*`.

## Non-Goals

- Do not remove `/zh/` or `/en/` routes.
- Do not change language detection or add automatic browser-language redirects.
- Do not redesign UI or copy.

## Approach

1. Update `src/pages/index.astro` to render the Chinese homepage directly.
   - Use the same components as `src/pages/[lang]/index.astro`.
   - Fix `lang = "zh"` for `/`.
   - Reuse existing data loading (`getSortedPosts`) and layout structure.
2. Keep `src/pages/[lang]/index.astro`, `src/i18n/config.ts`, and `src/middleware/index.ts` unchanged.

## Data Flow

- Fetch sorted posts for `lang = "zh"`.
- Split into featured and recent posts using existing logic.
- Render with `Layout`, `Header`, `Footer`, `Card`, `Hr`, and translations via `t("zh", ...)`.

## SEO/UX Notes

- `/` will no longer show the redirect interstitial.
- `/zh/` remains available and canonical URLs stay consistent with current logic.

## Testing

- Manual: open `/` and confirm Chinese homepage content renders with no redirect.
- Optional: run `pnpm run build` to ensure no type or build errors.

## Risks

- Minimal. The change is localized to the root page and reuses existing components and data.
