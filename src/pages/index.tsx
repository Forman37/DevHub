import { Fragment } from 'react';
import { Link } from 'waku';
import { WorkflowSection } from '../components/workflow-table';
import { workflows } from '../data/catalog';
import { gitAliasesSection } from '../data/terminal';

export default function HomePage() {
  return (
    <>
      <title>Workflows · DevHub</title>
      <header className="page-heading">
        <h1>Development workflows</h1>
        <p>Shortcut and command cheat sheets for your local development tools.</p>
      </header>
      {[...new Set(workflows.map(({ tool }) => tool))].map((tool) => (
        <Fragment key={tool}>
          <section className="tool-group">
            <h2>{tool}</h2>
            <ul className="workflow-list">
              {workflows.filter((workflow) => workflow.tool === tool).map((workflow) => (
                <li key={workflow.id}>
                  <Link to={`/workflows/${workflow.id}`} className="workflow-card">
                    <span className="card-title">{workflow.title}</span>
                    <span className="card-description">{workflow.description}</span>
                    <span className="card-arrow" aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          {tool === 'Zellij' && (
            <div className="tool-group">
              <WorkflowSection section={gitAliasesSection} />
            </div>
          )}
        </Fragment>
      ))}
    </>
  );
}

export const getConfig = () => ({ render: 'static' }) as const;
