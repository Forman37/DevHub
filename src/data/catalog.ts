import { gitReview, reviewReferences } from './git-review.ts';
import { neovimReferences, neovimWorkflows } from './neovim.ts';
import { terminalReferences, terminalWorkflows } from './terminal.ts';
import { zellijReferences, zellijWorkflows } from './zellij.ts';
import { workflowGuides } from './workflow-guides.ts';
import type { Reference, Workflow } from './types.ts';

export const workflows: readonly Workflow[] = [
  gitReview, ...neovimWorkflows, ...zellijWorkflows, ...terminalWorkflows,
];
export const workflowPages = [...workflowGuides, ...workflows];
export const referenceEntries: readonly Reference[] = [
  ...reviewReferences, ...neovimReferences, ...zellijReferences, ...terminalReferences,
];

const referencesById = new Map(referenceEntries.map((entry) => [entry.id, entry]));

export function getReference(id: string) {
  const entry = referencesById.get(id);
  if (!entry) throw new Error(`Unknown reference ID: ${id}`);
  return entry;
}
