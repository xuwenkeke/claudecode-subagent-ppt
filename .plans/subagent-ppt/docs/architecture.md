# subagent-ppt - Architecture

> open-slide.dev workspace structure and slide organization.

## Workspace Structure

```
deck/
  node_modules/            # installed dependencies
  slides/
    getting-started/       # sample slide from CLI scaffold (do not modify)
    subagent-context/      # our 25-page deck
      index.tsx            # entry: design, meta, 25 Page components
  open-slide.config.ts     # empty config
  package.json             # @open-slide/core + react + vite
  tsconfig.json
```

## Slide File Contract

- File: `deck/slides/subagent-context/index.tsx`
- Exports:
  - `export const design: DesignSystem = { ... }`
  - `export const meta: SlideMeta = { title, createdAt }`
  - `export default [Page1, Page2, ...] satisfies Page[]`
- Each `Page` is a zero-prop React component returning a `100% × 100%` root.
- Canvas is fixed 1920×1080; no scroll.

## Build / Dev

```bash
cd deck
npm run dev     # dev server
npm run build   # static export
npm run preview # preview static build
```

## Navigation

- Arrow keys, PageUp/PageDown, Space navigate pages.
- `?p=N` URL hash for direct page links.
