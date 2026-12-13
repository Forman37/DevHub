# DevHub

DevHub is a local reference for the shortcuts and commands used in your development workflows. The top tabs guide you through coding with Codex, reviewing AI edits, testing and debugging, and iterating on Flutter. Under **All workflows**, open a tool reference to see its actions, keys, and the modes or views where they apply.

## Run locally

Use Node.js 22.15 or later in the 22 series, Node.js 24, or Node.js 26.

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Waku. Development uses port 3000 by default and production uses port 8080. Both servers bind to `127.0.0.1`. After installation, DevHub can build and run offline.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run check` | Run strict TypeScript and catalog tests |
| `npm run build` | Build and prerender the workflow pages |
| `npm start` | Serve the production build |
| `npm run typegen` | Regenerate Waku route types after changing page files |

## Update the cheat sheets

1. Verify the shortcut against the relevant configuration or installed preset. Record the mode, scope, and source.
2. Update the reference entry in `src/data/`. Keep its ID stable when its keys or description change. Workflows use those IDs in display order.
3. Run `npm run check` and `npm run build`. Open the affected pages at desktop and narrow widths and check keyboard navigation.

To update a top tab or its steps, edit `src/data/workflow-guides.ts` and reuse the reference IDs for the relevant keys and commands.

DevHub bundles its catalog. Refreshing the dotfiles does not update the catalog automatically, and the app can run without the checkout. See [PLAN.md](PLAN.md) for the source audit, coverage, and verification details.
