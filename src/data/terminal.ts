import { references, type Workflow } from './types.ts';

const tmux = 'tmux/.tmux.conf';
const tmuxKeys = [
  ...references('tmux', tmux, 'Root', 'tmux session', [
    ['tmux-prefix', 'Ctrl-a', 'Enter the prefix key table'],
  ]),
  ...references('tmux', tmux, 'Prefix', 'After pressing Ctrl-a', [
    ['tmux-literal-prefix', 'Ctrl-a', 'Send a literal Ctrl-a to the application'],
    ['tmux-reload', 'r', 'Reload tmux configuration'],
    ['tmux-new-window', 'c', 'Create a window in the current pane directory'],
    ['tmux-last-window', 'Tab', 'Go to the last active window'],
    ['tmux-split-right', '|', 'Split left and right in the current pane directory'],
    ['tmux-split-down', '-', 'Split top and bottom in the current pane directory'],
    ['tmux-focus-left', 'h', 'Focus the pane to the left'],
    ['tmux-focus-down', 'j', 'Focus the pane below'],
    ['tmux-focus-up', 'k', 'Focus the pane above'],
    ['tmux-focus-right', 'l', 'Focus the pane to the right'],
    ['tmux-resize-left', 'H', 'Resize the pane left by five cells'],
    ['tmux-resize-down', 'J', 'Resize the pane down by five cells'],
    ['tmux-resize-up', 'K', 'Resize the pane up by five cells'],
    ['tmux-resize-right', 'L', 'Resize the pane right by five cells'],
    ['tmux-zoom', 'z', 'Toggle pane zoom'],
    ['tmux-sync', 'S', 'Toggle synchronized input'],
  ]),
];
const tmuxCopy = [
  ...references('tmux', tmux, 'Prefix', 'After pressing Ctrl-a', [
    ['tmux-enter-copy', 'Enter', 'Enter copy mode'],
  ]),
  ...references('tmux', tmux, 'Vi copy mode', 'tmux copy-mode-vi table', [
    ['tmux-select', 'v', 'Start selecting text'],
    ['tmux-copy', 'y', 'Copy the selection and leave copy mode'],
    ['tmux-copy-cancel', 'Esc', 'Leave copy mode'],
  ]),
];
const ghostty = references('Ghostty', 'ghostty/.config/ghostty/config', 'Default', 'Focused Ghostty surface', [
  ['ghostty-close', 'Ctrl-z', 'Close the focused surface'],
]);
const shellFiles = references('Zsh', 'zsh/.zshrc', 'Shell', 'Interactive Zsh', [
  ['zsh-list', 'l', 'List files'],
  ['zsh-list-long', 'll', 'List all files in long format'],
  ['zsh-open', 'o', 'Open the current folder in Finder'],
], 'command');
const shellGit = references('Zsh', 'zsh/.zshrc', 'Shell', 'Interactive Zsh in a Git repository', [
  ['zsh-gs', 'gs', 'Print a pull reminder and show Git status'],
  ['zsh-gss', 'gss', 'Show short Git status'],
  ['zsh-gaa', 'gaa', 'Stage changes in the current directory'],
  ['zsh-gcm', 'gcm "<message>"', 'Commit with a message'],
  ['zsh-gpsh', 'gpsh', 'Push commits'],
], 'command');
const gitAliases = references('Git', 'git-tools/.config/git/dotfiles-aliases.conf', 'Git alias', 'Git repository', [
  ['git-alias-st', 'git st', 'Show Git status'],
  ['git-alias-d', 'git d', 'Show unstaged changes'],
  ['git-alias-co', 'git co <branch>', 'Check out a branch'],
  ['git-alias-ci', 'git ci', 'Commit staged changes'],
  ['git-alias-ca', 'git ca', 'Stage tracked changes and commit'],
  ['git-alias-ps', 'git ps', 'Push the current branch to the same branch on origin'],
  ['git-alias-pl', 'git pl', 'Pull the matching branch from origin into the current branch'],
  ['git-alias-br', 'git br', 'List local branches'],
  ['git-alias-ba', 'git ba', 'List local and remote-tracking branches'],
], 'command');

export const gitAliasesSection = {
  title: 'Git aliases',
  entries: [...gitAliases, ...shellGit].map(({ id }) => id),
};

export const terminalReferences = [...tmuxKeys, ...tmuxCopy, ...ghostty, ...shellFiles, ...shellGit, ...gitAliases];

export const terminalWorkflows: Workflow[] = [
  {
    id: 'tmux-windows-and-panes', title: 'Windows and panes', tool: 'tmux',
    description: 'Create, focus, and resize panes with the configured Ctrl-a prefix.',
    sections: [{ title: 'Manage a tmux session', entries: tmuxKeys.map(({ id }) => id) }],
  },
  {
    id: 'tmux-copy-mode', title: 'Copy from scrollback', tool: 'tmux',
    description: 'Enter copy mode, select text, and copy it to the tmux buffer.',
    sections: [{ title: 'Select and copy', entries: ['tmux-prefix', ...tmuxCopy.map(({ id }) => id)] }],
  },
  {
    id: 'ghostty-surfaces', title: 'Close a terminal surface', tool: 'Ghostty',
    description: 'Close the focused terminal surface using the configured shortcut.',
    sections: [{ title: 'Manage the focused surface', entries: ghostty.map(({ id }) => id) }],
  },
  {
    id: 'zsh-files-and-git', title: 'Files and Git commands', tool: 'Zsh',
    description: 'Use personal shell aliases to inspect files and work with Git.',
    sections: [
      { title: 'Inspect files', entries: shellFiles.map(({ id }) => id) },
      { title: 'Inspect and publish Git changes', entries: shellGit.map(({ id }) => id) },
    ],
  },
];
