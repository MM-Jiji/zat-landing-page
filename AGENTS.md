## Agent skills

### Issue tracker

Issues live as local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: keep the canonical glossary at `GLOSSARY.md` in the repo root, with ADRs in `docs/adr/`. See `docs/agents/domain.md`.

## Codebase structure

- `src/app` is the application entry.
- `src/pages` contains pages only.
- `src/features` contains feature implementations for each page.
- `src/shared` contains reusable UI and cross-page pieces that should not be duplicated in features.
- `src/components/ui` contains imported shadcn UI components only.
- Use shadcn components instead of creating new custom UI components when possible.
- Store images in `public/assets`.
