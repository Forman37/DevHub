import type { WorkflowGuide } from './types.ts';

export const workflowGuides: readonly WorkflowGuide[] = [
  {
    id: 'ai-coding',
    tab: 'AI Coding',
    title: 'Write code with Codex',
    description: 'Work between Codex, Neovim, and your project shell in the Zellij catalog layout.',
    sections: [
      {
        title: 'Open the workspace',
        instruction: 'Start the catalog layout from your project. It opens Neovim and Codex side by side, with a Bash pane below. Use Zellij pane focus to move between them.',
        entries: ['zellij-catalog-layout', 'zellij-shared-focus-right-pane-or-tab', 'zellij-shared-focus-left-pane-or-tab'],
      },
      {
        title: 'Give Codex the task',
        instruction: 'Save your open edits. In the Codex pane, describe the change, the files or behavior in scope, and the check that should pass. Point Codex to the project plan if it applies.',
        entries: ['dashboard-plan', 'file-save', 'git-status'],
      },
      {
        title: 'Pick up the edits in Neovim',
        instruction: 'Return to Neovim and check loaded buffers for disk changes. If Neovim reports a conflict with unsaved edits, inspect both versions before saving. Open the diff to see what Codex changed.',
        entries: ['reload-all', 'notifications-history', 'review-open'],
      },
      {
        title: 'Run a focused check',
        instruction: 'Run the project check you gave Codex and read the output. Use AI Git Review when you are ready to review and stage the changes.',
        entries: ['project-test', 'shell-float'],
      },
    ],
  },
  {
    id: 'ai-git-review',
    tab: 'AI Git Review',
    title: 'Review AI-written changes',
    description: 'Inspect the working tree, verify behavior, and stage the changes you intend to commit.',
    sections: [
      {
        title: 'Refresh and establish scope',
        instruction: 'After Codex finishes editing, check loaded buffers for disk changes. Compare the changed-file list with the task and look for existing edits you need to keep separate.',
        entries: ['reload-all', 'git-status', 'git-diff'],
      },
      {
        title: 'Review each changed file',
        instruction: 'Open a side-by-side review, use the file and change jumps to read the patch, and return to the editing buffer to make corrections.',
        entries: ['review-open', 'review-choose', 'review-next-file', 'review-prev-file', 'review-next', 'review-prev', 'review-close'],
      },
      {
        title: 'Verify the behavior',
        instruction: 'Check diagnostics and run a focused test that exercises the changed behavior. Open notification history for the result and read the command output for any failures.',
        entries: ['diagnostics-buffer', 'diagnostics-all', 'project-test', 'notifications-history'],
      },
      {
        title: 'Stage and review the commit',
        instruction: 'In the editing buffer, preview each hunk before toggling its staged state. Review the staged diff, then open LazyGit to commit when that diff matches what you intend to ship.',
        entries: ['hunk-next', 'hunk-preview', 'hunk-stage', 'hunk-stage-lines', 'git-staged', 'git-lazygit'],
      },
    ],
  },
  {
    id: 'test-and-debug',
    tab: 'Test & Debug',
    title: 'Test and debug a change',
    description: 'Reproduce a failure, jump to the relevant code, and rerun the check after a fix.',
    sections: [
      {
        title: 'Reproduce the failure',
        instruction: 'Run the smallest test or build command that reproduces the failure. Use a project shell if the command needs interactive input.',
        entries: ['project-test', 'shell-float', 'notifications-history'],
      },
      {
        title: 'Locate the cause',
        instruction: 'Start with diagnostics in the current file, then check the rest of the project. Follow a definition or search across files to trace where the failure starts.',
        entries: ['diagnostics-buffer', 'diagnostics-all', 'diagnostics-next', 'diagnostics-prev', 'lsp-definition', 'find-text'],
      },
      {
        title: 'Fix and confirm',
        instruction: 'Apply a code action or edit the source, then format and save. Rerun the failing command and inspect the diff to confirm the fix is scoped to the issue.',
        entries: ['lsp-action', 'format-file', 'file-save', 'git-diff'],
      },
    ],
  },
  {
    id: 'flutter-development',
    tab: 'Flutter',
    title: 'Run and verify a Flutter change',
    description: 'Check Dart tooling, run the app on a device, and verify the change with Flutter tests.',
    sections: [
      {
        title: 'Check the Dart buffer',
        instruction: 'Open a Dart file and confirm the Dart language server is attached. Check diagnostics and formatter availability before changing the file.',
        entries: ['tool-lsp', 'diagnostics-buffer', 'format-info'],
      },
      {
        title: 'Run on a device and iterate',
        instruction: 'Choose a device and start the app. Format and save your edit, hot reload, and exercise the affected screen on the running device.',
        entries: ['flutter-devices', 'flutter-run', 'format-file', 'file-save', 'flutter-reload'],
      },
      {
        title: 'Run the relevant tests',
        instruction: 'Use TestRun with your focused Flutter test command, such as flutter test test/widget_test.dart if that file exists. Check the result and review the diff.',
        entries: ['project-test', 'notifications-history', 'git-diff'],
      },
    ],
  },
];
