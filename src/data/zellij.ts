import { references, type Reference, type Workflow } from './types.ts';

const tool = 'Zellij';
const preset = 'Zellij 0.46.1 · zellij setup --dump-keybinds unlock-first';
const config = 'zellij/config.kdl';

const localNormal = references(tool, config, 'Normal', 'Local override', [
  ['zellij-normal-go-to-a-numbered-tab-and-lock', '1–9', 'Go to a numbered tab and lock'],
  ['zellij-normal-create-a-new-tab-and-lock', 'c', 'Create a new tab and lock'],
  ['zellij-normal-close-the-focused-pane-and-lock', 'x', 'Close the focused pane and lock'],
  ['zellij-normal-go-to-the-next-tab-and-lock', 'n', 'Go to the next tab and lock'],
  ['zellij-normal-go-to-the-previous-tab-and-lock', 'p', 'Go to the previous tab and lock'],
  ['zellij-normal-focus-pane-left-and-lock', 'h', 'Focus pane left and lock'],
  ['zellij-normal-focus-pane-down-and-lock', 'j', 'Focus pane down and lock'],
  ['zellij-normal-focus-pane-up-and-lock', 'k', 'Focus pane up and lock'],
  ['zellij-normal-focus-pane-right-and-lock', 'l', 'Focus pane right and lock'],
  ['zellij-normal-resize-pane-decrease-left-and-lock', 'H', 'Resize pane: decrease left and lock'],
  ['zellij-normal-resize-pane-decrease-down-and-lock', 'J', 'Resize pane: decrease down and lock'],
  ['zellij-normal-resize-pane-decrease-up-and-lock', 'K', 'Resize pane: decrease up and lock'],
  ['zellij-normal-resize-pane-decrease-right-and-lock', 'L', 'Resize pane: decrease right and lock'],
  ['zellij-normal-split-to-the-right-and-lock', '% / |', 'Split to the right and lock'],
  ['zellij-normal-split-below-and-lock', '-', 'Split below and lock'],
  ['zellij-normal-rename-the-tab', ',', 'Rename the tab'],
]);

const locked = references(tool, preset, 'Locked', 'Unlock-first preset', [
  ['zellij-locked-unlock-zellij', 'Ctrl a', 'Unlock Zellij'],
]);

const resize = references(tool, preset, 'Resize', 'Unlock-first preset', [
  ['zellij-resize-switch-to-normal-mode', 'r', 'Switch to Normal mode'],
  ['zellij-resize-resize-pane-increase-left', 'h / Left', 'Resize pane: increase left'],
  ['zellij-resize-resize-pane-increase-down', 'j / Down', 'Resize pane: increase down'],
  ['zellij-resize-resize-pane-increase-up', 'k / Up', 'Resize pane: increase up'],
  ['zellij-resize-resize-pane-increase-right', 'l / Right', 'Resize pane: increase right'],
  ['zellij-resize-resize-pane-decrease-left', 'H', 'Resize pane: decrease left'],
  ['zellij-resize-resize-pane-decrease-down', 'J', 'Resize pane: decrease down'],
  ['zellij-resize-resize-pane-decrease-up', 'K', 'Resize pane: decrease up'],
  ['zellij-resize-resize-pane-decrease-right', 'L', 'Resize pane: decrease right'],
  ['zellij-resize-resize-pane-increase', '= / +', 'Resize pane: increase'],
  ['zellij-resize-resize-pane-decrease', '-', 'Resize pane: decrease'],
]);

const pane = references(tool, preset, 'Pane', 'Unlock-first preset', [
  ['zellij-pane-switch-to-normal-mode', 'p', 'Switch to Normal mode'],
  ['zellij-pane-focus-pane-left', 'h / Left', 'Focus pane left'],
  ['zellij-pane-focus-pane-right', 'l / Right', 'Focus pane right'],
  ['zellij-pane-focus-pane-down', 'j / Down', 'Focus pane down'],
  ['zellij-pane-focus-pane-up', 'k / Up', 'Focus pane up'],
  ['zellij-pane-cycle-pane-focus', 'Tab', 'Cycle pane focus'],
  ['zellij-pane-focus-the-previous-pane', ';', 'Focus the previous pane'],
  ['zellij-pane-open-a-new-pane-and-lock', 'n', 'Open a new pane and lock'],
  ['zellij-pane-open-a-floating-pane-and-lock', 'a', 'Open a floating pane and lock'],
  ['zellij-pane-split-below-and-lock', 'd', 'Split below and lock'],
  ['zellij-pane-split-to-the-right-and-lock', 'r', 'Split to the right and lock'],
  ['zellij-pane-open-a-stacked-pane-and-lock', 's', 'Open a stacked pane and lock'],
  ['zellij-pane-toggle-the-stack-list-orientation-and-lock', 'Shift s', 'Toggle the stack list orientation and lock'],
  ['zellij-pane-close-the-focused-pane-and-lock', 'x', 'Close the focused pane and lock'],
  ['zellij-pane-toggle-fullscreen-for-the-focused-pane-and-lock', 'f', 'Toggle fullscreen for the focused pane and lock'],
  ['zellij-pane-toggle-fullscreen-and-hide-the-ui-and-lock', 'Shift f', 'Toggle fullscreen and hide the UI and lock'],
  ['zellij-pane-toggle-pane-frames-and-lock', 'z', 'Toggle pane frames and lock'],
  ['zellij-pane-toggle-interface-bars-and-lock', 'Shift z', 'Toggle interface bars and lock'],
  ['zellij-pane-toggle-floating-panes-and-lock', 'w', 'Toggle floating panes and lock'],
  ['zellij-pane-switch-the-pane-between-embedded-and-floating-and-lock', 'e', 'Switch the pane between embedded and floating and lock'],
  ['zellij-pane-rename-the-pane', 'c', 'Rename the pane'],
  ['zellij-pane-pin-or-unpin-the-focused-pane-and-lock', 'i', 'Pin or unpin the focused pane and lock'],
  ['zellij-pane-mute-or-unmute-the-pane-and-lock', 'u', 'Mute or unmute the pane and lock'],
  ['zellij-pane-toggle-ignoring-pane-output-and-lock', 'g', 'Toggle ignoring pane output and lock'],
  ['zellij-pane-watch-the-pane-and-lock', 'v', 'Watch the pane and lock'],
]);

const move = references(tool, preset, 'Move', 'Unlock-first preset', [
  ['zellij-move-switch-to-normal-mode', 'm', 'Switch to Normal mode'],
  ['zellij-move-move-the-pane', 'n / Tab', 'Move the pane'],
  ['zellij-move-move-the-pane-backward', 'p', 'Move the pane backward'],
  ['zellij-move-move-the-pane-left', 'h / Left', 'Move the pane left'],
  ['zellij-move-move-the-pane-down', 'j / Down', 'Move the pane down'],
  ['zellij-move-move-the-pane-up', 'k / Up', 'Move the pane up'],
  ['zellij-move-move-the-pane-right', 'l / Right', 'Move the pane right'],
]);

const tab = references(tool, preset, 'Tab', 'Unlock-first preset', [
  ['zellij-tab-switch-to-normal-mode', 't', 'Switch to Normal mode'],
  ['zellij-tab-rename-the-tab', 'r', 'Rename the tab'],
  ['zellij-tab-go-to-the-previous-tab', 'h / Left / Up / k', 'Go to the previous tab'],
  ['zellij-tab-go-to-the-next-tab', 'l / Right / Down / j', 'Go to the next tab'],
  ['zellij-tab-create-a-new-tab-and-lock', 'n', 'Create a new tab and lock'],
  ['zellij-tab-close-the-current-tab-and-lock', 'x', 'Close the current tab and lock'],
  ['zellij-tab-toggle-synchronized-input-in-the-tab-and-lock', 's', 'Toggle synchronized input in the tab and lock'],
  ['zellij-tab-move-the-pane-to-a-new-tab-and-lock', 'b', 'Move the pane to a new tab and lock'],
  ['zellij-tab-move-the-pane-to-the-tab-on-the-right-and-lock', ']', 'Move the pane to the tab on the right and lock'],
  ['zellij-tab-move-the-pane-to-the-tab-on-the-left-and-lock', '[', 'Move the pane to the tab on the left and lock'],
  ['zellij-tab-go-to-a-numbered-tab-and-lock', '1–9', 'Go to a numbered tab and lock'],
  ['zellij-tab-switch-to-the-last-active-tab', 'Tab', 'Switch to the last active tab'],
  ['zellij-tab-use-the-next-swap-layout', 'Space', 'Use the next swap layout'],
  ['zellij-tab-use-the-previous-swap-layout', 'Shift Space', 'Use the previous swap layout'],
  ['zellij-tab-mute-or-unmute-the-tab-and-lock', 'u', 'Mute or unmute the tab and lock'],
]);

const scroll = references(tool, preset, 'Scroll', 'Unlock-first preset', [
  ['zellij-scroll-switch-to-normal-mode', 's', 'Switch to Normal mode'],
  ['zellij-scroll-open-scrollback-in-the-editor-and-lock', 'e', 'Open scrollback in the editor and lock'],
  ['zellij-scroll-enter-a-scrollback-search', 'f', 'Enter a scrollback search'],
  ['zellij-scroll-scroll-to-the-bottom-and-lock', 'Ctrl c', 'Scroll to the bottom and lock'],
  ['zellij-scroll-scroll-down', 'j / Down', 'Scroll down'],
  ['zellij-scroll-scroll-up', 'k / Up', 'Scroll up'],
  ['zellij-scroll-scroll-down-one-page', 'Ctrl f / PageDown / Right / l', 'Scroll down one page'],
  ['zellij-scroll-scroll-up-one-page', 'Ctrl b / PageUp / Left / h', 'Scroll up one page'],
  ['zellij-scroll-scroll-down-half-a-page', 'd', 'Scroll down half a page'],
  ['zellij-scroll-scroll-up-half-a-page', 'u', 'Scroll up half a page'],
  ['zellij-scroll-focus-left-pane-or-tab-and-lock', 'Alt h / Alt Left', 'Focus left pane or tab and lock'],
  ['zellij-scroll-focus-pane-down-and-lock', 'Alt j / Alt Down', 'Focus pane down and lock'],
  ['zellij-scroll-focus-pane-up-and-lock', 'Alt k / Alt Up', 'Focus pane up and lock'],
  ['zellij-scroll-focus-right-pane-or-tab-and-lock', 'Alt l / Alt Right', 'Focus right pane or tab and lock'],
  ['zellij-scroll-jump-to-the-previous-shell-prompt', '[', 'Jump to the previous shell prompt'],
  ['zellij-scroll-jump-to-the-next-shell-prompt', ']', 'Jump to the next shell prompt'],
  ['zellij-scroll-select-the-command-at-the-scroll-position', 'm', 'Select the command at the scroll position'],
  ['zellij-scroll-copy-the-last-command-output-and-lock', 'c', 'Copy the last command output and lock'],
]);

const search = references(tool, preset, 'Search', 'Unlock-first preset', [
  ['zellij-search-scroll-to-the-bottom-and-lock', 'Ctrl c', 'Scroll to the bottom and lock'],
  ['zellij-search-scroll-down', 'j / Down', 'Scroll down'],
  ['zellij-search-scroll-up', 'k / Up', 'Scroll up'],
  ['zellij-search-scroll-down-one-page', 'Ctrl f / PageDown / Right / l', 'Scroll down one page'],
  ['zellij-search-scroll-up-one-page', 'Ctrl b / PageUp / Left / h', 'Scroll up one page'],
  ['zellij-search-scroll-down-half-a-page', 'd', 'Scroll down half a page'],
  ['zellij-search-scroll-up-half-a-page', 'u', 'Scroll up half a page'],
  ['zellij-search-find-the-next-match-in-the-down-direction', 'n', 'Find the next match'],
  ['zellij-search-find-the-next-match-in-the-up-direction', 'p', 'Find the previous match'],
  ['zellij-search-case-sensitive', 'c', 'Toggle case-sensitive search'],
  ['zellij-search-wraparound', 'w', 'Toggle search wraparound'],
  ['zellij-search-whole-word', 'o', 'Toggle whole-word search'],
  ['zellij-search-jump-to-the-previous-shell-prompt', '[', 'Jump to the previous shell prompt'],
  ['zellij-search-jump-to-the-next-shell-prompt', ']', 'Jump to the next shell prompt'],
  ['zellij-search-select-the-command-at-the-scroll-position', 'm', 'Select the command at the scroll position'],
]);

const enterSearch = references(tool, preset, 'Enter Search', 'Unlock-first preset', [
  ['zellij-entersearch-cancel-entering-search', 'Ctrl c / Esc', 'Cancel entering search'],
  ['zellij-entersearch-start-searching', 'Enter', 'Start searching'],
]);

const renameTab = references(tool, preset, 'Rename Tab', 'Unlock-first preset', [
  ['zellij-renametab-finish-renaming', 'Ctrl c / Enter', 'Finish renaming'],
  ['zellij-renametab-cancel-renaming-the-tab-and-return-to-tab-mode', 'Esc', 'Cancel renaming the tab and return to Tab mode'],
]);

const renamePane = references(tool, preset, 'Rename Pane', 'Unlock-first preset', [
  ['zellij-renamepane-finish-renaming', 'Ctrl c / Enter', 'Finish renaming'],
  ['zellij-renamepane-cancel-renaming-the-pane-and-return-to-pane-mode', 'Esc', 'Cancel renaming the pane and return to Pane mode'],
]);

const renameSession = references(tool, preset, 'Rename Session', 'Unlock-first preset', [
  ['zellij-renamesession-finish-renaming', 'Ctrl c / Enter', 'Finish renaming'],
  ['zellij-renamesession-cancel-renaming-the-session-and-return-to-session-mode', 'Esc', 'Cancel renaming the session and return to Session mode'],
]);

const session = references(tool, preset, 'Session', 'Unlock-first preset', [
  ['zellij-session-switch-to-normal-mode', 'o', 'Switch to Normal mode'],
  ['zellij-session-detach-from-the-session', 'd', 'Detach from the session'],
  ['zellij-session-toggle-the-session-card-and-lock', 'i', 'Toggle the session card and lock'],
  ['zellij-session-rename-the-session', 'r', 'Rename the session'],
  ['zellij-session-focus-the-host-session-and-lock', ']', 'Focus the host session and lock'],
  ['zellij-session-focus-the-guest-session-and-lock', '[', 'Focus the guest session and lock'],
  ['zellij-session-toggle-host-fullscreen-and-lock', 'f', 'Toggle host fullscreen and lock'],
  ['zellij-session-mute-or-unmute-the-session-and-lock', 'u', 'Mute or unmute the session and lock'],
  ['zellij-session-switch-to-the-last-active-session-and-lock', 'Tab', 'Switch to the last active session and lock'],
  ['zellij-session-go-to-the-previous-session-and-lock', 'Left', 'Go to the previous session and lock'],
  ['zellij-session-go-to-the-next-session-and-lock', 'Right', 'Go to the next session and lock'],
  ['zellij-session-go-to-the-next-session-requiring-attention-and-lock', 'n', 'Go to the next session requiring attention and lock'],
  ['zellij-session-manager', 'w', 'Open the session manager and lock'],
  ['zellij-session-settings', 'c', 'Open settings and lock'],
  ['zellij-session-plugin-manager', 'p', 'Open the plugin manager and lock'],
  ['zellij-session-about', 'a', 'Open the About screen and lock'],
  ['zellij-session-sharing', 's', 'Open sharing and lock'],
  ['zellij-session-layout-manager', 'l', 'Open the layout manager and lock'],
]);

const shared = references(tool, preset, 'Shared', 'Preset', [
  ['zellij-shared-lock-control', 'Ctrl a', 'Lock Zellij', 'Normal / Pane / Resize / Move / Tab / Scroll / Search / Enter Search / Session'],
  ['zellij-shared-quit-zellij', 'Ctrl q', 'Quit Zellij', 'Normal / Pane / Resize / Move / Tab / Scroll / Search / Enter Search / Session'],
  ['zellij-shared-lock-escape', 'Esc / Enter', 'Lock Zellij', 'Normal / Pane / Resize / Move / Tab / Scroll / Search / Session'],
  ['zellij-shared-open-a-new-pane', 'Alt n', 'Open a new pane', 'Locked / Normal'],
  ['zellij-shared-toggle-floating-panes', 'Alt f', 'Toggle floating panes', 'Locked / Normal'],
  ['zellij-shared-move-the-tab-left', 'Alt i', 'Move the tab left', 'Locked / Normal'],
  ['zellij-shared-move-the-tab-right', 'Alt o', 'Move the tab right', 'Locked / Normal'],
  ['zellij-shared-focus-left-pane-or-tab', 'Alt h / Alt Left', 'Focus left pane or tab', 'Locked / Normal'],
  ['zellij-shared-focus-right-pane-or-tab', 'Alt l / Alt Right', 'Focus right pane or tab', 'Locked / Normal'],
  ['zellij-shared-focus-pane-down', 'Alt j / Alt Down', 'Focus pane down', 'Locked / Normal'],
  ['zellij-shared-focus-pane-up', 'Alt k / Alt Up', 'Focus pane up', 'Locked / Normal'],
  ['zellij-shared-resize-pane-increase', 'Alt = / Alt +', 'Resize pane: increase', 'Locked / Normal'],
  ['zellij-shared-resize-pane-decrease', 'Alt -', 'Resize pane: decrease', 'Locked / Normal'],
  ['zellij-shared-use-the-previous-swap-layout', 'Alt [', 'Use the previous swap layout', 'Locked / Normal'],
  ['zellij-shared-use-the-next-swap-layout', 'Alt ]', 'Use the next swap layout', 'Locked / Normal'],
  ['zellij-shared-toggle-the-pane-in-the-group', 'Alt p', 'Toggle the pane in the group', 'Locked / Normal'],
  ['zellij-shared-toggle-group-marking', 'Alt Shift p', 'Toggle group marking', 'Locked / Normal'],
  ['zellij-shared-switch-to-pane-mode', 'p', 'Switch to Pane mode', 'Resize / Tab / Scroll'],
  ['zellij-shared-switch-to-resize-mode', 'r', 'Switch to Resize mode', 'Normal / Move / Scroll / Search'],
  ['zellij-shared-switch-to-scroll-mode', 's', 'Switch to Scroll mode', 'Normal / Resize / Move / Search'],
  ['zellij-shared-switch-to-session-mode', 'o', 'Switch to Session mode', 'Normal / Pane / Resize / Move / Tab / Scroll'],
  ['zellij-shared-switch-to-tab-mode', 't', 'Switch to Tab mode', 'Normal / Pane / Resize / Move / Scroll / Search / Session'],
  ['zellij-shared-switch-to-move-mode', 'm', 'Switch to Move mode', 'Normal / Pane / Resize / Tab / Session'],
]);

const layouts = references(tool, 'zellij/layouts/catalog.kdl', 'Shell', 'With the catalog layout installed', [
  ['zellij-catalog-layout', 'zellij --layout catalog', 'Open the Neovim, Codex, Bash, and LazyGit layout'],
], 'command');

const ids = (entries: readonly Reference[]) => entries.map(({ id }) => id);

export const zellijReferences = [
  ...localNormal,
  ...locked,
  ...resize,
  ...pane,
  ...move,
  ...tab,
  ...scroll,
  ...search,
  ...enterSearch,
  ...renameTab,
  ...renamePane,
  ...renameSession,
  ...session,
  ...shared,
  ...layouts,
];

export const zellijWorkflows: Workflow[] = [
  {
    id: 'zellij-tabs-and-panes', title: 'Tabs and panes', tool,
    description: 'Create, focus, resize, and move panes or tabs. To reach Pane mode from Locked mode, press Ctrl a, then r, then p.',
    sections: [
      { title: 'Open tab and pane controls', entries: ['zellij-locked-unlock-zellij', 'zellij-shared-switch-to-tab-mode', 'zellij-shared-switch-to-pane-mode', 'zellij-shared-switch-to-resize-mode', 'zellij-shared-switch-to-move-mode'] },
      { title: 'Local shortcuts after unlocking', entries: ids(localNormal) },
      { title: 'Tab', entries: ids(tab) },
      { title: 'Rename Tab', entries: ids(renameTab) },
      { title: 'Pane', entries: ids(pane) },
      { title: 'Rename Pane', entries: ids(renamePane) },
      { title: 'Resize', entries: ids(resize) },
      { title: 'Move', entries: ids(move) },
    ],
  },
  {
    id: 'zellij-sessions', title: 'Sessions and modes', tool,
    description: 'Unlock Zellij, switch modes, and manage sessions in the unlock-first preset.',
    sections: [
      { title: 'Unlock the session', entries: ids(locked) },
      { title: 'Shared preset shortcuts', entries: ids(shared) },
      { title: 'Session', entries: ids(session) },
      { title: 'Rename Session', entries: ids(renameSession) },
      { title: 'Project layout', entries: ids(layouts) },
    ],
  },
  {
    id: 'zellij-scrollback', title: 'Scrollback and search', tool,
    description: 'Unlock with Ctrl a, then press s in Normal mode to browse or search terminal history.',
    sections: [
      { title: 'Open and leave scrollback', entries: ['zellij-locked-unlock-zellij', 'zellij-shared-switch-to-scroll-mode', 'zellij-shared-lock-escape'] },
      { title: 'Scroll', entries: ids(scroll) },
      { title: 'Enter Search', entries: ids(enterSearch) },
      { title: 'Search', entries: ids(search) },
    ],
  },
];
