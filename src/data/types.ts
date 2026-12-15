export type Tool = 'Neovim' | 'Zellij' | 'tmux' | 'Ghostty' | 'Zsh' | 'Git' | 'Codex' | 'LazyGit';

export type Reference = {
  id: string;
  tool: Tool;
  input: string;
  action: string;
  mode: string;
  scope: string;
  source: string;
  kind: 'keys' | 'command';
};

type WorkflowSection = {
  title: string;
  entries: readonly string[];
};

type WorkflowSummary = {
  id: string;
  title: string;
  description: string;
};

export type Workflow = WorkflowSummary & {
  tool: Tool;
  sections: readonly WorkflowSection[];
};

export type WorkflowGuide = WorkflowSummary & {
  tab: string;
  sections: readonly (WorkflowSection & { instruction: string })[];
};

type ReferenceRow = [id: string, input: string, action: string, context?: string];

export function references(
  tool: Tool,
  source: string,
  mode: string,
  scope: string,
  rows: readonly ReferenceRow[],
  kind: Reference['kind'] = 'keys',
): Reference[] {
  return rows.map(([id, input, action, context]) => ({
    id, tool, input, action, mode, scope: context ?? scope, source, kind,
  }));
}

export const nvim = 'nvim/.config/nvim/';
