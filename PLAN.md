# DevHub implementation plan

## Requirements

- Build a personal cheat sheet for the development workflows used in the local environment.
- Provide one expandable row per workflow section, with a table showing the action, keys or command, and relevant mode or context.
- Bundle the published reference for offline use on localhost, including when the dotfiles checkout is unavailable.

## Current State

### Application

The top navigation links to five step-by-step workflows. **Commit & Push** covers local commits in Codex or LazyGit, reviewing committed files, and publishing from LazyGit. **All workflows** opens the tool references and includes an expandable **Git aliases** row below Zellij. Each guide and reference has a prerendered page with full-width section titles that start collapsed. Select a title to see its table and any guide instructions. The shared layout provides visible focus, a skip link, system fonts, and a OneDark-inspired palette. See [routes](src/pages), [the table component](src/components/workflow-table.tsx), and [styles](src/styles.css).

### Content and source of truth

The [catalog](src/data/catalog.ts) provides reusable reference entries across the guides and tool references. The home page also lists the nine aliases from `git-tools/.config/git/dotfiles-aliases.conf` and reuses the five Git-related Zsh aliases. Stable IDs let multiple workflows reuse the same reference. Entries record their source and capture global, mode-specific, and buffer- or view-specific behavior as applicable.

The audited source was the local `~/dotfiles/` working tree at base revision `fc3bf85`, including its existing Neovim documentation and keymap edits. The alternate path `~/dev/dotfiles/` recorded in `AGENTS.md` was absent during the audit. Neovim's README and PLAN guided the workflow inventory. Configuration and the Zellij preset were used to check the mappings where available.

### Toolchain and operation

The existing Waku, React, TypeScript, and Tailwind stack serves the index and tables. The app uses the bundled catalog and system fonts. Both npm launch scripts bind to `127.0.0.1` with a fixed default production port. Installation, startup, and catalog maintenance are documented in [README.md](README.md).

## Milestones and Acceptance Criteria

| Milestone | Status | Acceptance evidence |
| --- | --- | --- |
| 1. Inventory workflows and keymaps | Complete for the audited sources | Each identified workflow has a published table. Source, mode, and context are recorded for every reference. Representative Neovim mappings were checked in an isolated process, and the Zellij preset was expanded and compared against the catalog. |
| 2. Deliver the first workflow cheat sheet | Implemented and verified in the production handler | Git review links from the index and shows its verified rows in order. TypeScript, catalog checks, and prerendering passed. Live browser checks remain pending. |
| 3. Complete workflow coverage | Implemented and verified in the production handler | All 13 table routes return the expected document, link from the index, and render their catalog rows in order. Live browser checks remain pending. |
| 4. Add standard workflow tabs | Implemented and verified in the production handler | The shared header shows AI Coding, AI Git Review, Test & Debug, and Flutter. The guides render ordered instructions and reuse the verified keys and commands with their tool and mode. |

The [standard workflow guides](src/data/workflow-guides.ts) cover the Neovim Codex App Server, the configured Zellij layout, Git review, project checks, and Flutter Tools commands. Each guide provides a starting sequence for those tools.

## Workflow Inventory

| Tool | Published workflows | Audited inputs |
| --- | --- | --- |
| Neovim | Codex App Server, Git review, files and windows, finding and navigating, editing and completion, language tools, messages and project shells | `init.lua`, `lua/james/keymaps.lua`, `codex*.lua`, `reload.lua`, `commands.lua`, `snacks_workflows.lua`, relevant plugin configuration, and the local README |
| Zellij | Tabs and panes, sessions and modes, scrollback and search | `config.kdl`, `layouts/catalog.kdl`, and the installed Zellij 0.46.1 keyboard preset |
| tmux | Windows and panes, copy mode | The prefix and every explicit bind in `tmux/.tmux.conf` |
| Ghostty | Close a terminal surface | The explicit keybind in `ghostty/.config/ghostty/config` |
| Zsh | Files and Git commands | All eight explicit aliases in `zsh/.zshrc` |

Bash's checked-in shell files had no explicit keyboard bindings or aliases to publish. Zellij's local Normal-mode `p` selects the previous tab. The catalog records how to enter Pane mode via Resize mode, where the preset's `p` binding is available. The Neovim reference and AI Coding workflow document copying a file location in Normal or Visual mode and following it from a Markdown note.

## Verification

- `npm run check` passed strict TypeScript and four catalog tests for route and reference integrity, provenance, guide steps, and distinct Normal and Visual hunk actions.
- `npm run build` produced the home page, four guide pages, and 13 tool reference pages. In-process requests through the production handler verified tab links and active states, guide instructions, shortcut order, and the unknown-route 404. The check used a nonexistent dotfiles path and made no external network requests.
- Zellij accepted the source configuration and its installed preset dump matched 296 effective mode/key pairs after applying local overrides. The configured tmux prefix, 20 explicit tmux binds, and eight Zsh aliases matched their source.
- An isolated Neovim process checked core Normal and Insert maps, LSP attachment, and Gitsigns Normal and Visual buffer-local map registration with a stubbed plugin API. Plugin behavior and terminal key delivery still depend on the user's runtime and installed versions.
- The environment denied the production loopback listener and Chrome exited during startup. Desktop and narrow-screen rendering, interactive keyboard navigation, and the browser console remain to be checked in a working browser. The built markup includes semantic tables, a skip link, local navigation, and styles for visible focus and narrow screens.

## Decisions, Risks, and Open Questions

- Coverage includes explicit local bindings, commands used by the documented workflows, and verified inherited bindings needed by those workflows. Bundled keyboard presets can change between versions. The Zellij preset version is recorded with its entries.
- The catalog is a snapshot. Update the source reference and recheck the relevant mode and context when the configuration changes. A fuller catalog of stock Vim, terminal, and shell defaults, and workflows outside the dotfiles, remain open scope questions.
- Maintain the catalog as checked-in content. Search, favorites, interactive checklists, and automatic synchronization remain separate potential milestones.

## Phase 5 Markdown workspace

The dotfiles `MARKDOWN_PLAN.md` tracks the cross-tool milestones. DevHub adds a separate `/markdown` workspace with a localhost API for library browsing, document creation, explicit editing, and search. It delegates template creation to the dotfiles `md-doc` command and keeps its workflow catalog bundled. See [README.md](README.md#markdown-workspace) for the opt-in paths and operation.

The existing **Messages, shells, and notes** reference includes Markview split preview and vim-table-mode alignment. The Markdown setup guide points to the new shortcuts. Runtime verification of the Neovim plugins and DevHub pages is pending.
