import { nvim, references, type Reference, type Workflow } from './types.ts';

const tool = 'Neovim';
const core = nvim + 'lua/james/keymaps.lua';
const plugins = nvim + 'lua/james/plugins/';
const readme = nvim + 'README.md';
const editor = 'Editor';

const file = references(tool, core, 'Normal', 'File buffer', [
  ['file-save', 'Space bw', 'Save the current file'],
  ['file-quit', 'Space qq', 'Quit the current window'],
  ['file-save-quit', 'Space qw', 'Save and quit'],
]);
const windows = references(tool, core, 'Normal', editor, [
  ['window-vertical', 'Space wv', 'Split vertically'],
  ['window-horizontal', 'Space ws', 'Split horizontally'],
  ['window-close', 'Space wc', 'Close the current split'],
  ['tab-prev', 'Space wp', 'Switch to the previous tab'],
  ['tab-next', 'Space wn', 'Switch to the next tab'],
]);
const centering = references(tool, core, 'Normal', editor, [
  ['window-center', 'Space wz', 'Center the current window on the cursor'],
  ['scroll-down-center', 'Ctrl-d', 'Scroll down and center the current window on the cursor'],
  ['scroll-up-center', 'Ctrl-u', 'Scroll up and center the current window on the cursor'],
]);
const buffers = references(tool, plugins + 'snacks.lua', 'Normal', editor, [
  ['buffer-close', 'Space bd', 'Close the buffer and keep its windows'],
]);
const reload = references(tool, nvim + 'lua/james/reload.lua', 'Normal', editor, [
  ['reload-current', 'Space br', 'Check the current file for external changes'],
  ['reload-all', 'Space bR', 'Check loaded files for external changes'],
]);
const fileLocations = [
  ...references(tool, core, 'Normal', 'File buffer', [
    ['copy-file-line', 'Space ay', 'Copy the absolute path and cursor line as path:line'],
  ]),
  ...references(tool, core, 'Visual', 'Character, line, or block selection in a file', [
    ['copy-file-range', 'Space ay', 'Copy the absolute path and selected lines as path:start-end'],
  ]),
  ...references(tool, readme + ' · Keybindings', 'Normal', editor, [
    ['jump-file-line', 'gF', 'Open the file path under the cursor at the referenced line or start of the range'],
    ['jump-back', 'Ctrl-o', 'Return to the previous location in the jump list'],
  ]),
  ...references(tool, plugins + 'which_key.lua', 'Normal', editor, [
    ['which-file-line', 'g, then pause', 'Find Go to file and line in Which-key'],
  ]),
];
const tree = [
  ...references(tool, plugins + 'fileTree.lua', 'Normal', editor, [
    ['tree-toggle', 'Space ee', 'Toggle the file tree'],
    ['tree-focus', 'Space ef', 'Attempt to save silently and focus the file tree'],
    ['tree-open-tab', 't', 'Open the node in a new tab', 'nvim-tree'],
  ]),
  ...references(tool, readme + ' and nvim-tree default mappings', 'Normal', 'nvim-tree', [
    ['tree-open', 'Enter', 'Open the selected node'],
    ['tree-help', 'g?', 'Show the active tree bindings'],
  ]),
];
const marks = references(tool, plugins + 'harpoon.lua', 'Normal', editor, [
  ['mark-add', 'Space ha', 'Mark the current file'],
  ['mark-menu', 'Space hm', 'Toggle the Harpoon menu'],
  ['mark-jump', 'Space 1–9', 'Jump to a numbered mark'],
]);
const pickers = references(tool, plugins + 'snacks.lua', 'Normal', editor, [
  ['find-file', 'Space ff', 'Find files'],
  ['find-text', 'Space fg', 'Search text across files'],
  ['find-buffers', 'Space fb', 'Find open buffers'],
  ['find-help', 'Space fh', 'Search help pages'],
  ['find-tracked', 'Ctrl-p', 'Find tracked Git files', 'Git repository'],
  ['find-lines', 'Space fs', 'Search the current file'],
  ['find-symbols', 'Space fd', 'Find document symbols', 'LSP buffer'],
  ['find-workspace-symbols', 'Space fw', 'Find workspace symbols', 'LSP workspace'],
  ['find-jumps', 'Space fj', 'Find previous locations'],
  ['find-resume', 'Space fr', 'Resume the last picker'],
  ['find-undo', 'Space fu', 'Browse buffer undo history'],
  ['find-keymaps', 'Space fk', 'Search keymaps'],
  ['find-commands', 'Space fc', 'Search commands'],
  ['find-recent', 'Space fR', 'Browse recent files'],
  ['find-word', 'Space pws', 'Search for the word under the cursor'],
  ['find-query', 'Space ps', 'Search for entered text'],
  ['find-cancel', 'Esc', 'Cancel the picker', 'Picker list in Normal mode or picker input in Normal or Insert mode'],
  ['prompt-cancel', 'Esc', 'Cancel the prompt', 'Snacks input in Normal or Insert mode'],
]);
const dashboard = references(tool, plugins + 'snacks.lua', 'Normal', 'Snacks dashboard', [
  ['dashboard-find', 'f', 'Find files'],
  ['dashboard-grep', 'g', 'Search text across files'],
  ['dashboard-recent', 'r', 'Browse recent files'],
  ['dashboard-projects', 'p', 'Browse recent projects'],
  ['dashboard-status', 's', 'Browse Git status', 'Dashboard in a Git repository'],
  ['dashboard-lazygit', 'l', 'Open LazyGit', 'Dashboard in a Git repository with LazyGit installed'],
  ['dashboard-plan', 'P', 'Open the project PLAN.md', 'Dashboard when PLAN.md is readable'],
  ['dashboard-config', 'c', 'Browse the Neovim configuration'],
  ['dashboard-quit', 'q', 'Quit Neovim'],
]);
const syntax = [
  ...references(tool, core, 'Normal', editor, [
    ['context-prev', '[c', 'Jump to the syntax context or the previous diff change', 'Tree-sitter buffer or native diff window'],
    ['search-clear', 'Esc', 'Clear search highlighting'],
  ]),
  ...references(tool, core, 'Visual', 'Visual selection', [
    ['indent-left', '<', 'Indent left and reselect'],
    ['indent-right', '>', 'Indent right and reselect'],
  ]),
  ...references(tool, readme + ' · Manual smoke checks', 'Normal', 'Foldable buffer', [
    ['fold-close', 'zM', 'Close all folds'],
    ['fold-open', 'zR', 'Open all folds'],
  ]),
];
const completion = [
  ...references(tool, core, 'Insert', 'Editing a buffer', [
    ['insert-exit', 'jj', 'Return to Normal mode'],
    ['insert-tab', 'Ctrl-f', 'Send Tab'],
    ['insert-backtab', 'Ctrl-b', 'Send Shift-Tab'],
  ]),
  ...references(tool, plugins + 'lsp.lua', 'Insert', 'nvim-cmp', [
    ['complete-open', 'Ctrl-Space', 'Open the completion menu'],
    ['complete-confirm', 'Ctrl-y', 'Accept the selected item or first result'],
    ['complete-cancel', 'jk', 'Cancel visible completion and stay in Insert mode'],
  ]),
  ...references(tool, plugins + 'lsp.lua', 'Insert / Select', 'Completion menu, snippet, or delimiter', [
    ['complete-next', 'Tab', 'Select the next result, expand or jump forward in a snippet, or tab out'],
    ['complete-prev', 'Shift-Tab', 'Select the previous result, jump back in a snippet, or tab back'],
  ]),
  ...references(tool, plugins + 'autopairs.lua', 'Insert', 'Editing between a configured pair', [
    ['pair-expand', 'Enter', 'Expand a brace pair onto separate lines'],
  ]),
];
const lsp = [
  ...references(tool, plugins + 'snacks.lua', 'Normal', 'LSP buffer', [
    ['lsp-definition', 'gd', 'Go to definition'],
    ['lsp-references', 'gr', 'Find references'],
    ['lsp-implementations', 'gi', 'Find implementations'],
    ['lsp-type', 'gt', 'Go to type definition'],
    ['lsp-file-rename', 'Space cR', 'Rename the file with LSP support'],
    ['lsp-next-word', 'Space cn', 'Jump to the next highlighted reference'],
    ['lsp-prev-word', 'Space cp', 'Jump to the previous highlighted reference'],
    ['diagnostics-toggle', 'Space ud', 'Toggle diagnostics globally', editor],
  ]),
  ...references(tool, core, 'Normal', 'LSP-attached buffer', [
    ['lsp-hover', 'K', 'Open hover documentation', 'LSP buffer when the key is available'],
    ['lsp-rename', 'Space cr', 'Rename the current symbol'],
    ['lsp-action', 'Space ca', 'Choose a code action'],
    ['diagnostics-prev', '[d', 'Jump to the previous diagnostic and show its message'],
    ['diagnostics-next', ']d', 'Jump to the next diagnostic and show its message'],
  ]),
  ...references(tool, plugins + 'noice.lua', 'Normal / Insert / Select', 'Visible LSP documentation', [
    ['lsp-doc-down', 'PageDown', 'Scroll documentation down'],
    ['lsp-doc-up', 'PageUp', 'Scroll documentation up'],
  ]),
];
const format = [
  ...references(tool, plugins + 'conform.lua', 'Normal', 'Modifiable file buffer with an available formatter or LSP fallback', [
    ['format-file', 'Space cf', 'Format the current buffer'],
  ]),
  ...references(tool, plugins + 'snacks.lua', 'Normal', editor, [
    ['format-toggle', 'Space uf', 'Toggle format-on-save for the session'],
  ]),
  ...references(tool, readme + ' · Formatting and linting', 'Command line', 'Editor', [
    ['format-info', ':ConformInfo', 'Inspect formatter availability and the log'],
  ], 'command'),
];
const tooling = [
  ...references(tool, core, 'Normal', 'CMake project with a matching build target', [
    ['cpp-build', 'Space cb', 'Build and run the C++ project'],
  ]),
  ...references(tool, nvim + 'lua/james/commands.lua', 'Command line', 'Empty directory matching the project name', [
    ['cpp-create', ':CppProj <name>', 'Scaffold a C++20 project'],
  ], 'command'),
  ...references(tool, readme + ' · Environment setup', 'Command line', editor, [
    ['tool-lazy', ':Lazy', 'Inspect plugins and loaded revisions'],
    ['tool-mason', ':Mason', 'Inspect managed language tools'],
    ['tool-mason-install', ':MasonInstall <package>', 'Install a managed tool'],
    ['tool-lsp', ':lsp', 'Inspect attached language servers'],
    ['tool-parser', ':TSUpdate', 'Update installed Tree-sitter parsers'],
    ['tool-health', ':checkhealth lazy mason vim.lsp vim.provider nvim-treesitter snacks noice which-key', 'Inspect plugin and provider health'],
    ['tool-nmap', ':verbose nmap <Space>cf', 'Inspect the active Normal mode format mapping'],
    ['tool-imap', ':verbose imap <Tab>', 'Inspect the active Insert mode Tab mapping'],
    ['flutter-devices', ':FlutterDevices', 'Choose a Flutter device', 'Flutter project with Flutter Tools'],
    ['flutter-run', ':FlutterRun', 'Run the Flutter application', 'Flutter project with Flutter Tools'],
    ['flutter-reload', ':FlutterReload', 'Hot reload the running app', 'Active Flutter run session'],
  ], 'command'),
];
const messages = [
  ...references(tool, plugins + 'noice.lua', 'Normal', editor, [
    ['noice-open-history', 'Space nn', 'Open session message history newest first, or show a Snacks notice if empty'],
    ['noice-last', 'Space nl', 'Show the last editor message'],
    ['noice-all', 'Space na', 'Show all editor messages'],
  ]),
  ...references(tool, plugins + 'snacks.lua', 'Normal', editor, [
    ['notifications-dismiss', 'Space nd', 'Dismiss visible Snacks notifications'],
  ]),
  ...references(tool, readme + ' · Keybindings and Commands and checks', 'Normal', editor, [
    ['command-open', ':', 'Open the command line'],
    ['command-search-down', '/', 'Search forward'],
    ['command-search-up', '?', 'Search backward'],
    ['message-close', 'q', 'Close a message window', 'Noice message window'],
  ]),
  ...references(tool, readme + ' · Mapping modes', 'Command line', 'Noice command line', [
    ['command-complete', 'Tab', 'Complete the command'],
    ['command-history', 'Up / Down', 'Navigate command history'],
    ['command-cancel', 'Esc', 'Cancel and return to editing'],
  ]),
  ...references(tool, readme + ' · Commands and checks', 'Command line', editor, [
    ['message-history', ':messages', 'Inspect native editor output'],
    ['noice-history', ':Noice history', 'Inspect session message history newest first'],
  ], 'command'),
];
const codexServer = [
  ...references(tool, core, 'Normal', editor, [
    ['codex-start', 'Space as', 'Start the Codex App Server'],
    ['codex-status', 'Space ai', 'Show the Codex App Server status in Noice'],
    ['codex-stop', 'Space aq', 'Stop the Codex App Server'],
  ]),
  ...references(tool, nvim + 'lua/james/codex.lua', 'Command line', editor, [
    ['codex-start-command', ':CodexStart', 'Start the Codex App Server'],
    ['codex-status-command', ':CodexStatus', 'Show the Codex App Server status in Noice'],
    ['codex-stop-command', ':CodexStop', 'Stop the Codex App Server'],
  ], 'command'),
];
const codexConversation = references(tool, core, 'Normal', editor, [
  ['codex-ask', 'Space aa', 'Ask a read-only question'],
  ['codex-edit', 'Space ae', 'Give Codex a workspace editing task'],
  ['codex-chat', 'Space ac', 'Show or hide the read-only chat split'],
  ['codex-interrupt', 'Space ax', 'Interrupt the active turn and keep the partial reply'],
  ['codex-new', 'Space an', 'Choose a model or the configured default for a fresh conversation'],
  ['codex-history', 'Space ah', 'Browse and resume saved conversations for the current directory'],
  ['codex-model', 'Space am', 'Choose the model for the next turn'],
  ['codex-cycle-model', 'Space aM', 'Cycle to the next model for the next turn'],
]);
const codexComposer = [
  ...references(tool, nvim + 'lua/james/codex_chat.lua', 'Insert / Normal', 'Codex composer', [
    ['codex-send', 'Enter / Ctrl-S', 'Send the prompt'],
    ['codex-cancel', 'Ctrl-C', 'Cancel the draft'],
  ]),
  ...references(tool, nvim + 'lua/james/codex_chat.lua', 'Insert', 'Codex composer', [
    ['codex-newline', 'Shift-Enter', 'Insert a newline'],
    ['codex-space', 'Shift-Space', 'Insert a space'],
    ['codex-normal', 'Esc', 'Switch to Normal mode to navigate the draft'],
  ]),
  ...references(tool, readme + ' · Codex App Server', 'Normal', 'Codex composer', [
    ['codex-scroll-draft', 'j / k or gj / gk', 'Move by line or wrapped screen row'],
    ['codex-close-draft', 'q', 'Cancel the draft'],
  ]),
];
const codexWorkspace = [
  ...references(tool, core, 'Normal', editor, [
    ['codex-open-plan', 'Space aP', 'Open the current project PLAN.md'],
    ['codex-open-agents', 'Space ag', 'Open the nearest AGENTS.md within the Git root'],
    ['codex-approvals', 'Space ap', 'Review pending Codex approvals'],
  ]),
  ...references(tool, readme + ' · Codex App Server', 'Picker', 'Codex approval picker', [
    ['codex-approval-select', 'Up / Down', 'Select Allow once or Deny when available'],
    ['codex-approval-confirm', 'Enter', 'Confirm the selected decision'],
    ['codex-approval-close', 'Esc', 'Close the picker and leave the decision pending'],
  ]),
  ...references(tool, nvim + 'lua/james/codex_plan.lua', 'Prompt', 'Workspace with a saved PLAN.md', [
    ['codex-plan-phase', 'Implement 1.1', 'Select and implement the requested plan section from an editing turn'],
  ], 'command'),
];
const shells = [
  ...references(tool, nvim + 'lua/james/plugins/snacks.lua and lua/james/snacks_workflows.lua', 'Normal / Terminal', 'Editor or Snacks project shell', [
    ['shell-split', 'Space ts', 'Toggle the bottom-split project shell'],
  ]),
  ...references(tool, plugins + 'snacks.lua', 'Normal', editor, [
    ['shell-stop', 'Space tk', 'Choose a project shell to terminate with confirmation'],
    ['scratch-open', 'Space sn', 'Open Markdown project notes'],
    ['scratch-list', 'Space ss', 'Browse saved scratch buffers'],
    ['scratch-hide', 'q', 'Hide the scratch note', 'Snacks scratch buffer'],
  ]),
  ...references(tool, readme + ' · Terminal navigation', 'Terminal', 'Snacks project shell', [
    ['shell-normal', 'Esc Esc / Ctrl-\\ Ctrl-n', 'Return to Normal mode'],
  ]),
  ...references(tool, readme + ' · Terminal navigation', 'Normal', 'Snacks project shell', [
    ['shell-hide', 'q', 'Hide the shell and keep it running'],
  ]),
  ...references(tool, nvim + 'lua/james/snacks_workflows.lua', 'Command line', 'Project', [
    ['scratch-command', ':Scratch', 'Open Markdown project notes'],
    ['scratch-list-command', ':ScratchList', 'Browse saved scratch buffers'],
  ], 'command'),
];
const markdown = [
  ...references(tool, plugins + 'conform.lua', 'Normal', 'Markdown buffer', [
    ['markdown-format', 'Space mf', 'Use Prettier to wrap prose at a 120-column target and indent wrapped list items. Wide tables and unbreakable content may exceed the target'],
  ]),
  ...references(tool, plugins + 'markdown.lua', 'Normal', 'Markdown buffer', [
    ['markdown-preview', 'Space md', 'Toggle Markview’s live preview on the right while editing Markdown in the source buffer'],
    ['markdown-table-toggle', 'Space mt', 'Toggle vim-table-mode for the current Markdown buffer'],
    ['markdown-table-realign', 'Space ma', 'Realign the table under the cursor, even with automatic alignment off'],
  ]),
  ...references(tool, plugins + 'markdown.lua', 'Insert', 'Markdown buffer with table mode on', [
    ['markdown-table-pipe', '|', 'Insert a pipe and align the table. Type two pipes on a line below the header to add its separator'],
  ]),
  ...references(tool, plugins + 'markdown.lua', 'Command line', 'Markdown buffer', [
    ['markdown-preview-command', ':Markview splitToggle', 'Open or close the rendered Markdown split'],
    ['markdown-table-toggle-command', ':TableModeToggle', 'Toggle automatic table alignment in the current buffer'],
    ['markdown-table-realign-command', ':TableModeRealign', 'Realign the current Markdown table'],
  ], 'command'),
];
const discovery = [
  ...references(tool, plugins + 'which_key.lua', 'Normal', editor, [
    ['which-buffer', 'Space ?', 'Show buffer-local mappings'],
    ['which-leader', 'Space, then pause', 'Show the available leader shortcuts'],
  ]),
];

const ids = (entries: readonly Reference[]) => entries.map(({ id }) => id);
export const neovimReferences = [
  ...file, ...windows, ...centering, ...buffers, ...reload, ...fileLocations, ...tree, ...marks, ...pickers, ...dashboard, ...syntax,
  ...completion, ...lsp, ...format, ...tooling, ...messages, ...shells, ...markdown, ...discovery,
  ...codexServer, ...codexConversation, ...codexComposer, ...codexWorkspace,
];

export const neovimWorkflows: Workflow[] = [
  {
    id: 'codex-in-neovim', title: 'Codex in Neovim', tool,
    description: 'Run the App Server, compose prompts, manage models and history, and review workspace edits.',
    sections: [
      { title: 'Server and messages', entries: [...ids(codexServer), 'noice-open-history', 'noice-history', 'message-history', 'notifications-history'] },
      { title: 'Conversations, models, and history', entries: ids(codexConversation) },
      { title: 'Compose a prompt', entries: ids(codexComposer) },
      { title: 'Plans, approvals, and Git review', entries: [...ids(codexWorkspace), 'copy-file-line', 'copy-file-range', 'review-open'] },
    ],
  },
  {
    id: 'files-and-windows', title: 'Files, windows, and tabs', tool,
    description: 'Save and reload files, move between splits, and open files from the tree.',
    sections: [
      { title: 'Save and close', entries: [...ids(file), ...ids(buffers)] },
      { title: 'Arrange windows and tabs', entries: [...ids(windows), 'window-left', 'window-right'] },
      { title: 'Scroll and center the view', entries: ids(centering) },
      { title: 'Browse the file tree', entries: ids(tree) },
      { title: 'Check for external edits', entries: [...ids(reload), 'notifications-history', 'git-status', 'git-diff', 'review-focus-tree', 'review-refresh'] },
    ],
  },
  {
    id: 'find-and-navigate', title: 'Find and navigate', tool,
    description: 'Find files, browse symbols and history, and revisit marked files.',
    sections: [
      { title: 'Find with Snacks', entries: ids(pickers) },
      { title: 'Open from the dashboard', entries: ids(dashboard) },
      { title: 'Share and follow file locations', entries: ids(fileLocations) },
      { title: 'Mark files with Harpoon', entries: ids(marks) },
      { title: 'Discover mappings', entries: ids(discovery) },
    ],
  },
  {
    id: 'edit-and-complete', title: 'Edit and complete', tool,
    description: 'Use insert completion, snippets, formatting, and syntax navigation.',
    sections: [
      { title: 'Completion and Insert mode', entries: ids(completion) },
      { title: 'Indent, fold, and clear search', entries: ids(syntax) },
      { title: 'Format source files', entries: [...ids(format), 'file-save', 'notifications-history'] },
    ],
  },
  {
    id: 'language-tools', title: 'Language tools', tool,
    description: 'Navigate code, inspect diagnostics, and run project tooling.',
    sections: [
      { title: 'LSP navigation and actions', entries: ids(lsp).filter((id) => !id.startsWith('diagnostics-')) },
      { title: 'Inspect diagnostics', entries: ['diagnostics-buffer', 'diagnostics-all', 'diagnostics-prev', 'diagnostics-next', 'diagnostics-toggle'] },
      { title: 'Inspect and run project tools', entries: [...ids(tooling), 'project-test'] },
    ],
  },
  {
    id: 'messages-shells-and-notes', title: 'Messages, shells, and notes', tool,
    description: 'Use the command line, review notifications, manage project shells and notes, and edit Markdown.',
    sections: [
      { title: 'Command line and messages', entries: [...ids(messages), 'notifications-history'] },
      { title: 'Project shells and scratch notes', entries: ['shell-float', ...ids(shells), 'project-test'] },
      { title: 'Markdown editing', entries: ids(markdown) },
    ],
  },
];
