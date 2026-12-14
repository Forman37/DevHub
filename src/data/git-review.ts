import { nvim, references, type Workflow } from './types.ts';

const tool = 'Neovim';
const lazygitDefaults = 'LazyGit 0.62.1 default configuration and upstream keybindings';

export const reviewReferences = [
  ...references(tool, nvim + 'lua/james/plugins/snacks.lua', 'Normal', 'Repository of the active file', [
    ['git-status', 'Space gs', 'Browse changed files'],
    ['git-diff', 'Space gd', 'Preview staged and unstaged changes'],
    ['git-staged', 'Space gD', 'Review staged changes'],
    ['git-log', 'Space gl', 'Browse repository history'],
    ['git-file-log', 'Space gf', 'Browse current file history', 'File in a Git repository'],
    ['git-branches', 'Space gb', 'Browse branches'],
    ['git-remote', 'Space gw', 'Open the current file in the remote repository'],
    ['git-lazygit', 'Space gg', 'Open floating LazyGit', 'Requires LazyGit on PATH'],
    ['diagnostics-buffer', 'Space xb', 'Browse diagnostics in the current buffer', 'Editor buffer'],
    ['diagnostics-all', 'Space xx', 'Browse all available diagnostics', 'Editor'],
    ['notifications-history', 'Space nh', 'Search notification history', 'Editor'],
  ]),
  ...references(tool, nvim + 'lua/james/plugins/snacks.lua and lua/james/snacks_workflows.lua', 'Normal / Terminal', 'Editor or Snacks project shell', [
    ['shell-float', 'Space tt', 'Toggle the floating project shell'],
  ]),
  ...references(tool, nvim + 'lua/james/plugins/codediff.lua', 'Normal', 'Editor in a Git repository', [
    ['review-open', 'Space gr', 'Open side-by-side CodeDiff review'],
    ['review-choose', 'Space gR', 'Choose a comparison'],
    ['review-next', ']c', 'Jump to the next change', 'CodeDiff view'],
    ['review-prev', '[c', 'Jump to the previous change', 'CodeDiff view'],
    ['review-toggle-tree', 'Space we', 'Toggle the file explorer', 'CodeDiff view'],
    ['review-focus-tree', 'Space wf', 'Focus the file explorer', 'CodeDiff view'],
    ['review-close', 'q', 'Close review and return to editing', 'CodeDiff view'],
  ]),
  ...references(tool, nvim + 'README.md · Code review and External file changes', 'Normal', 'CodeDiff view', [
    ['review-next-file', ']f', 'Jump to the next changed file', 'CodeDiff explorer or history review'],
    ['review-prev-file', '[f', 'Jump to the previous changed file', 'CodeDiff explorer or history review'],
    ['review-layout', 't', 'Toggle inline or side-by-side layout'],
    ['review-toggle-staged', 'gs', 'Toggle the staged group', 'CodeDiff status explorer'],
    ['review-tree-move', 'j / k', 'Move down or up the file list', 'CodeDiff explorer'],
    ['review-tree-open', 'Enter', 'Open the selected file', 'CodeDiff explorer'],
    ['review-refresh', 'R', 'Refresh the file list', 'CodeDiff explorer'],
  ]),
  ...references(tool, nvim + 'lua/james/keymaps.lua', 'Normal', 'Editor split', [
    ['window-left', 'Ctrl-h / Ctrl-w h', 'Focus the left split'],
    ['window-right', 'Ctrl-l / Ctrl-w l', 'Focus the right split'],
  ]),
  ...references(tool, nvim + 'lua/james/plugins/git.lua', 'Normal', 'Gitsigns-attached buffer outside CodeDiff', [
    ['hunk-next', ']h', 'Jump to the next staged or unstaged hunk'],
    ['hunk-prev', '[h', 'Jump to the previous staged or unstaged hunk'],
    ['hunk-preview', 'Space ghp', 'Preview the hunk inline'],
    ['hunk-diff', 'Space go', 'Toggle inline diff against the index'],
    ['hunk-stage', 'Space ghs', 'Stage or unstage the current hunk'],
    ['hunk-undo', 'Space ghu', 'Undo the last hunk staging action'],
    ['hunk-reset', 'Space ghr', 'Reset the current hunk to the index after confirmation'],
    ['hunk-blame', 'Space gB / Space ghb', 'Show full blame for the current line'],
  ]),
  ...references(tool, nvim + 'lua/james/plugins/git.lua', 'Visual', 'Gitsigns-attached buffer outside CodeDiff', [
    ['hunk-stage-lines', 'Space ghs', 'Stage or unstage selected lines'],
    ['hunk-reset-lines', 'Space ghr', 'Reset selected lines to the index after confirmation'],
  ]),
  ...references(tool, nvim + 'lua/james/snacks_workflows.lua', 'Command line', 'Project', [
    ['project-test', ':TestRun <command>', 'Run a project command and report its exit status'],
    ['lazygit-command', ':LazyGit', 'Open floating LazyGit'],
  ], 'command'),
  ...references(tool, nvim + 'lua/james/plugins/codediff.lua', 'Command line', 'Editor', [
    ['codediff-command', ':CodeDiff', 'Open CodeDiff'],
  ], 'command'),
  ...references('Codex', 'git-codex-skill/.agents/skills/commit/SKILL.md', 'Prompt', 'Project with the commit skill installed', [
    ['codex-local-commit', '$commit', 'Create a local commit with a generated message'],
  ], 'command'),
  ...references('LazyGit', lazygitDefaults, 'Navigation', 'LazyGit', [
    ['lazygit-focus-files', '2', 'Focus the Files panel'],
    ['lazygit-focus-commits', '4', 'Focus the Commits panel'],
    ['lazygit-select-item', 'j / k', 'Select the next or previous commit or file', 'Commits or Commit files panel'],
    ['lazygit-view-commit-files', 'Enter', 'Open the selected commit’s changed files', 'Commits panel'],
    ['lazygit-focus-commit-diff', 'Enter', 'Focus the selected file’s patch', 'File selected in the Commit files panel'],
    ['lazygit-back-to-commits', 'Esc', 'Return to the Commits panel', 'Commit files panel'],
    ['lazygit-focus-branches', '3', 'Focus the Branches panel'],
  ]),
  ...references('LazyGit', lazygitDefaults, 'Commit', 'Files panel', [
    ['lazygit-stage-file', 'Space', 'Toggle staging for the selected file'],
    ['lazygit-commit-staged', 'c', 'Open the commit message editor'],
    ['lazygit-confirm-commit', 'Enter', 'Create the commit with the typed message', 'Commit summary field'],
  ]),
  ...references('LazyGit', lazygitDefaults, 'Push', 'Local branches panel', [
    ['lazygit-push-branch', 'P', 'Push the checked-out branch'],
    ['lazygit-confirm-push', 'Enter', 'Confirm the destination or push if prompted', 'Push or upstream confirmation prompt'],
  ]),
];

export const gitReview: Workflow = {
  id: 'git-review',
  title: 'Git review',
  tool,
  description: 'Inspect changes, compare revisions, and stage hunks from Neovim.',
  sections: [
    { title: 'Inspect changes', entries: ['git-status', 'git-diff', 'git-staged', 'git-log', 'git-file-log', 'git-branches', 'git-remote'] },
    { title: 'Review in CodeDiff', entries: ['review-open', 'review-choose', 'codediff-command', 'window-left', 'window-right', 'review-next', 'review-prev', 'review-next-file', 'review-prev-file', 'review-toggle-tree', 'review-focus-tree', 'review-tree-move', 'review-tree-open', 'review-toggle-staged', 'review-refresh', 'review-layout', 'review-close'] },
    { title: 'Check your changes', entries: ['diagnostics-buffer', 'diagnostics-all', 'project-test', 'shell-float', 'notifications-history'] },
    { title: 'Work with hunks', entries: ['hunk-next', 'hunk-prev', 'hunk-preview', 'hunk-diff', 'hunk-stage', 'hunk-stage-lines', 'hunk-undo', 'hunk-reset', 'hunk-reset-lines', 'hunk-blame', 'git-lazygit', 'lazygit-command'] },
  ],
};
