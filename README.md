# DevHub

DevHub is a local reference for the shortcuts and commands used in your development workflows. The top tabs guide you through coding with Codex, reviewing AI edits, testing and debugging, and iterating on Flutter. Use **Commit & Push** to create a local commit, review its files, and push from LazyGit. Under **All workflows**, open a tool reference to see its actions, keys, and the modes or views where they apply.

**AI Coding** covers the Codex App Server inside Neovim and the side-by-side Zellij workflow. Open **All workflows → Codex in Neovim** for server commands, composer keys, model and history controls, and workspace approvals.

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

## Set up the Markdown workflow

<!-- markdown-setup:start -->
You’ll need Git, GNU Stow, Python 3.8 or newer, and a supported version of Node.js with npm. Use Node.js 22.15 or later in the 22 series, Node.js 24, or Node.js 26.

### 1. Clone both repositories

Clone dotfiles from your home directory and DevHub from `~/dev/DevHub`.

```sh
cd "$HOME"
git clone https://github.com/Forman37/dotfiles.git

mkdir -p "$HOME/dev/DevHub"
cd "$HOME/dev/DevHub"
git clone https://github.com/Forman37/DevHub.git
```

This gives you `~/dotfiles` and `~/dev/DevHub/DevHub`. For a repository you already cloned, enter its checkout and run `git pull --ff-only` instead. If Git reports that local work prevents the pull, resolve it before continuing.

### 2. Install the shared templates and command

Run Stow from `~/dotfiles` with your home directory as the target.

```sh
cd "$HOME/dotfiles"
mkdir -p "$HOME/.config"
stow --simulate --verbose --target="$HOME" markdown-templates
stow --simulate --verbose --no-folding --target="$HOME" markdown-tools
```

If both previews show the links you expect, apply them. If Stow reports a conflict, preserve the existing files and resolve it before proceeding.

```sh
stow --target="$HOME" markdown-templates
stow --no-folding --target="$HOME" markdown-tools
"$HOME/.local/bin/md-doc" list
```

The list should include `agent-plan` and `codex-skill`.

### 3. Start DevHub with a save folder

Run these commands from the DevHub checkout. The example uses `~/Documents/Notes`. You can use another existing folder by changing `MARKDOWN_DOCUMENT_DIR`.

```sh
cd "$HOME/dev/DevHub/DevHub"
npm ci
mkdir -p "$HOME/Documents/Notes"
MARKDOWN_DOCUMENT_DIR="$HOME/Documents/Notes" npm run dev
```

Open the localhost URL printed in the terminal and choose **Markdown**. Select **agent-plan**, enter `PLAN.md` and a title, then click **Create document**. The file appears in your save folder. To create a skill draft, choose **codex-skill** and enter a relative path such as `SKILL.md`, a skill name, and a one-line description. The destination must be new, and any parent folder in the path must already exist. Include `MARKDOWN_DOCUMENT_DIR` each time you start DevHub for Markdown editing.

### 4. Add Neovim or Codex if you use them

- **Neovim.** If your Neovim config is already installed from these dotfiles, restart Neovim and run `:MarkdownTemplates`. On a fresh setup, preview `stow --simulate --verbose --target="$HOME" nvim` from `~/dotfiles`. If the preview looks right, run `stow --target="$HOME" nvim` and start Neovim.
  Run `:Lazy install` if the Markdown plugins are missing. In a Markdown file, use `Space md` for the Markview split preview, `Space mt` to toggle automatic table alignment, and `Space ma` to realign an existing table. In DevHub, see **Messages, shells, and notes** under **All workflows** for the commands.
- **Codex.** From `~/dotfiles`, run the commands below. After checking the previews for conflicts, apply the links. Start a new Codex session and invoke `$fill-markdown-template`.

```sh
cd "$HOME/dotfiles"
mkdir -p "$HOME/.agents/skills"
stow --simulate --verbose --no-folding --target="$HOME" codex-instructions
stow --simulate --verbose --target="$HOME" markdown-codex-skill

stow --no-folding --target="$HOME" codex-instructions
stow --target="$HOME" markdown-codex-skill
```
<!-- markdown-setup:end -->

## Markdown workspace settings

If DevHub is already running, restart it with the folder setting. The template fields are editable before setup. **Create document** becomes available when DevHub has a usable folder.

| Setting | Default |
| --- | --- |
| `MARKDOWN_TEMPLATE_DIR` | `${XDG_CONFIG_HOME:-$HOME/.config}/markdown-templates` |
| `MARKDOWN_DOCUMENT_DIR` | Disabled until you select an existing folder |
| `MARKDOWN_DOC_COMMAND` | `~/.local/bin/md-doc`, used to create documents |

Select a template, fill any fields, and enter a relative `.md` path in an existing subfolder or at the root. Creation preserves occupied paths. Open a document to edit with a live preview and choose **Save** to publish changes. If an external edit causes a conflict, copy the unsaved draft before reopening the file. Search checks visible Markdown filenames and contents on refresh. The browser accepts Markdown files up to 1 MiB and displays images as their alt text. Markdown operations stay on localhost and read the configured directories. The workflow cheat sheets remain available when the library or document folder is missing.
