import { getReference } from '../data/catalog';
import type { Workflow, WorkflowGuide } from '../data/types';

export function WorkflowTable({ workflow }: { workflow: Workflow | WorkflowGuide }) {
  return (
    <table className="workflow-table">
      <caption className="sr-only">{workflow.title} keys and commands</caption>
      <thead>
        <tr>
          <th scope="col">Action</th>
          <th scope="col">Keys or command</th>
          <th scope="col">Context</th>
        </tr>
      </thead>
      {workflow.sections.map((section) => (
        <tbody key={section.title}>
          <tr className="section-row">
            <th scope="rowgroup" colSpan={3}>
              {section.title}
              {'instruction' in section && <span className="workflow-instruction">{section.instruction}</span>}
            </th>
          </tr>
          {section.entries.map((id) => {
            const entry = getReference(id);
            return (
              <tr id={entry.id} key={entry.id}>
                <th scope="row">{entry.action}</th>
                <td>{entry.kind === 'keys' ? <kbd>{entry.input}</kbd> : <code>{entry.input}</code>}</td>
                <td>
                  <span className="mode">
                    {'tab' in workflow ? `${entry.tool} · ${entry.mode}` : entry.mode}
                  </span>
                  <span className="context">{entry.scope}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      ))}
    </table>
  );
}
