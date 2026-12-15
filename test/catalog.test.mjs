import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getReference, referenceEntries, workflowPages } from '../src/data/catalog.ts';
import { gitAliasesSection } from '../src/data/terminal.ts';
import { workflowGuides } from '../src/data/workflow-guides.ts';

test('catalog has unique route and reference IDs with complete provenance', () => {
  const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  assert.equal(new Set(workflowPages.map(({ id }) => id)).size, workflowPages.length);
  assert.equal(new Set(referenceEntries.map(({ id }) => id)).size, referenceEntries.length);
  for (const workflow of workflowPages) {
    assert.match(workflow.id, slug);
    assert.ok(workflow.title.trim() && workflow.description.trim());
    assert.ok(workflow.sections.length);
    assert.equal(new Set(workflow.sections.map(({ title }) => title)).size, workflow.sections.length);
  }
  for (const { id, input, action, mode, scope, source, kind } of referenceEntries) {
    assert.match(id, slug);
    assert.ok([input, action, mode, scope, source].every((value) => value.trim()), id);
    assert.ok(['keys', 'command'].includes(kind), id);
  }
});

test('workflow rows resolve to published references and every reference is used', () => {
  const published = new Set(gitAliasesSection.entries.map((id) => getReference(id).id));
  for (const workflow of workflowPages) {
    const displayed = new Set();
    for (const section of workflow.sections) {
      assert.ok(section.title.trim() && section.entries.length, workflow.id);
      for (const id of section.entries) {
        const reference = getReference(id);
        if ('tool' in workflow) assert.equal(reference.tool, workflow.tool, id);
        assert.ok(!displayed.has(id), `${workflow.id} repeats ${id}`);
        displayed.add(id);
        published.add(id);
      }
    }
  }
  assert.deepEqual(published, new Set(referenceEntries.map(({ id }) => id)));
});

test('guides have unique tab labels and instructions for every step', () => {
  assert.equal(new Set(workflowGuides.map(({ tab }) => tab)).size, workflowGuides.length);
  for (const { id, tab, sections } of workflowGuides) {
    assert.ok(tab.trim(), id);
    assert.ok(sections.every(({ instruction }) => instruction.trim()), id);
  }
});

test('Git review keeps normal and visual hunk operations distinct', () => {
  for (const [normal, visual] of [['hunk-stage', 'hunk-stage-lines'], ['hunk-reset', 'hunk-reset-lines']]) {
    assert.equal(getReference(normal).input, getReference(visual).input);
    assert.equal(getReference(normal).mode, 'Normal');
    assert.equal(getReference(visual).mode, 'Visual');
  }
});
