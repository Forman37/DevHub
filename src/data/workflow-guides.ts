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
        instruction: 'Save your edits and describe the change and the check that should pass. Copy the current line or a Visual selection as a file reference, then paste it into Codex. Point Codex to the project plan if it applies.',
        entries: ['dashboard-plan', 'file-save', 'git-status', 'copy-file-line', 'copy-file-range'],
      },
      {
        title: 'Follow file references from Codex',
        instruction: 'In a Markdown note, put the cursor on the file path of a reference such as path:12-17. Jump to line 12, then return to the note when you are done.',
        entries: ['which-file-line', 'jump-file-line', 'jump-back'],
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
        title: 'Commit locally and push when ready',
        instruction: 'Preview and stage individual hunks in the editing buffer, then commit those hunks in LazyGit. If all reviewed additions and edits belong in one commit, use $commit in Codex to generate the message and create the local commit. Review the commit and push it from LazyGit when ready.',
        entries: ['hunk-next', 'hunk-preview', 'hunk-stage', 'hunk-stage-lines', 'git-staged', 'git-lazygit'],
      },
    ],
  },
  {
    id: 'commit-and-push',
    tab: 'Commit & Push',
    title: 'Commit, review, and push',
    description: 'Create a local commit, inspect its files in LazyGit, and push when ready.',
    sections: [
      {
        title: 'Create the local commit',
        instruction: 'Run $commit in Codex when the reviewed changes belong together. For a manual commit, open LazyGit, stage the files you want, then type and confirm the commit message.',
        entries: ['codex-local-commit', 'git-lazygit', 'lazygit-focus-files', 'lazygit-stage-file', 'lazygit-commit-staged', 'lazygit-confirm-commit'],
      },
      {
        title: 'Review the committed files',
        instruction: 'Open Commits and select the hash you just created. Open its file list and move through the files to read each patch. Review any other unpushed commits on the branch before publishing.',
        entries: ['lazygit-focus-commits', 'lazygit-select-item', 'lazygit-view-commit-files', 'lazygit-focus-commit-diff'],
      },
      {
        title: 'Push from LazyGit',
        instruction: 'Return from the file list and open Local branches to check the current branch and its upstream. Push with capital P. If LazyGit asks where to publish the branch, verify the destination before confirming.',
        entries: ['lazygit-back-to-commits', 'lazygit-focus-branches', 'lazygit-push-branch', 'lazygit-confirm-push'],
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
