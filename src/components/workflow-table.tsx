import { getReference } from '../data/catalog';
import type { Workflow, WorkflowGuide } from '../data/types';

export function WorkflowSections({ workflow }: { workflow: Workflow | WorkflowGuide }) {
  const showTool = 'tab' in workflow;

  return (
    <div className="workflow-sections">
      {workflow.sections.map((section) => (
        <WorkflowSection key={section.title} section={section} showTool={showTool} />
      ))}
    </div>
  );
}

export function WorkflowSection({
  section,
  showTool = false,
}: {
  section: Workflow['sections'][number] | WorkflowGuide['sections'][number];
  showTool?: boolean;
}) {
  return (
    <details className="workflow-section">
      <summary className="workflow-summary">
        {section.title}
        <span className="workflow-chevron" aria-hidden="true" />
      </summary>
      {'instruction' in section && <p className="workflow-instruction">{section.instruction}</p>}
      <WorkflowTable section={section} showTool={showTool} />
    </details>
  );
}

function WorkflowTable({
  section,
  showTool,
}: {
  section: Workflow['sections'][number];
  showTool: boolean;
}) {
  return (
    <table className="workflow-table">
      <caption className="sr-only">{section.title} keys and commands</caption>
      <thead>
        <tr>
          <th scope="col">Action</th>
          <th scope="col">Keys or command</th>
          <th scope="col">Context</th>
        </tr>
      </thead>
      <tbody>
        {section.entries.map((id) => {
          const entry = getReference(id);
          return (
            <tr id={entry.id} key={entry.id}>
              <th scope="row">{entry.action}</th>
              <td>{entry.kind === 'keys' ? <kbd>{entry.input}</kbd> : <code>{entry.input}</code>}</td>
              <td>
                <span className="mode">{showTool ? `${entry.tool} · ${entry.mode}` : entry.mode}</span>
                <span className="context">{entry.scope}</span>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
