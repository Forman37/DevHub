import type { WorkflowGuide } from './types.ts';

export const workflowGuides: readonly WorkflowGuide[] = [
  {
    id: 'ai-coding',
    tab: 'AI Coding',
    title: 'Write code with Codex',
    description: 'Ask questions and hand off scoped edits from Neovim, or use Codex alongside it in Zellij.',
    sections: [
      {
        title: 'Open the target project',
        instruction: 'Launch Neovim from the project directory, or use :lcd with the project path in the window you will prompt from. Confirm the directory shown in the composer. The App Server starts automatically when needed if codex is on Neovim’s PATH. A running server can serve turns for a different project without restarting.',
        entries: ['codex-start', 'codex-status', 'codex-stop'],
      },
      {
        title: 'Ask a question or hand off an edit',
        instruction: 'Use a read-only question for analysis and the editing prompt for changes. Save overlapping buffers first. The composer wraps at a fixed width and grows from five to twelve visible rows when space allows. Show or hide the chat split while the reply streams. Lualine shows activity, and Snacks points you back to chat when a hidden turn finishes.',
        entries: ['codex-ask', 'codex-edit', 'codex-send', 'codex-newline', 'codex-normal', 'codex-scroll-draft', 'codex-chat', 'codex-interrupt'],
      },
      {
        title: 'Choose a model or resume a conversation',
        instruction: 'Choose a model when starting a conversation, or change it for the next turn in the current conversation. Resume stored conversations from the same directory, including after restarting Neovim. Nested directories and worktrees have their own histories. If history is disabled, new conversations stay in memory.',
        entries: ['codex-new', 'codex-model', 'codex-cycle-model', 'codex-history'],
      },
      {
        title: 'Follow the project plan',
        instruction: 'Open the active plan and applicable agent instructions. Save PLAN.md before referencing a milestone by number in the editing prompt. Codex receives the selected section and stops for review after that phase. Copy a current line or Visual selection when you want to attach an explicit file reference.',
        entries: ['codex-open-plan', 'codex-open-agents', 'codex-plan-phase', 'copy-file-line', 'copy-file-range', 'file-save'],
      },
      {
        title: 'Review a permission request',
        instruction: 'Editing turns use workspace-write with network access disabled. Preview the requested action, paths, reason, and impact before deciding. If only Deny is available, check the reason at the top. Escape leaves the request pending, and interrupting the turn clears it. An explicit $commit uses the enabled skill when available and can require separate approval.',
        entries: ['codex-approvals', 'codex-approval-select', 'codex-approval-confirm', 'codex-approval-close', 'codex-local-commit'],
      },
      {
        title: 'Check workspace changes and messages',
        instruction: 'Codex records pre-existing staged, unstaged, and untracked changes before editing. If prompted about unsaved buffers, save them or exclude their paths. Clean buffers reload after file changes while unsaved text stays in the editor. Review conflicts before saving, open CodeDiff, and run the focused project check. Noice keeps editor messages for the session newest first, with a Snacks notice when history is empty. Snacks notifications wrap up to ten lines.',
        entries: ['review-open', 'reload-all', 'project-test', 'noice-open-history', 'notifications-history'],
      },
      {
        title: 'Use Codex in a separate Zellij pane',
        instruction: 'Start the catalog layout from the project to open Neovim and Codex side by side with Bash below. Move between panes to send a task or review edits. In a Markdown note, you can jump to the line in a path:12-17 reference and return to the note afterward.',
        entries: ['zellij-catalog-layout', 'zellij-shared-focus-right-pane-or-tab', 'zellij-shared-focus-left-pane-or-tab', 'which-file-line', 'jump-file-line', 'jump-back'],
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
        instruction: 'Run $commit in Codex when the reviewed changes belong together. Inside Neovim, submit it as an editing task and review any Git permission request. For a manual commit, open LazyGit, stage the files you want, then type and confirm the commit message.',
        entries: ['codex-edit', 'codex-local-commit', 'codex-approvals', 'git-lazygit', 'lazygit-focus-files', 'lazygit-stage-file', 'lazygit-commit-staged', 'lazygit-confirm-commit'],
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
