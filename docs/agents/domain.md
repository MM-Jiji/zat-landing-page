# Domain docs

This repo uses a single-context layout.

## Layout

- Root `GLOSSARY.md` is the canonical glossary for project terms.
- Root `docs/adr/` stores architecture decision records.

## Consumer rules

- Read `GLOSSARY.md` first when you need the canonical meaning of a project term.
- Read ADRs when a decision, trade-off, or historical choice matters.
- Keep glossary entries definition-only; do not put implementation details there.
- Create `GLOSSARY.md` when the first term is resolved if it does not exist yet.
- Add a new ADR only when the decision is hard to reverse, surprising without context, and the result of a real trade-off.
