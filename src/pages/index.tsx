import { Link } from 'waku';
import { workflows } from '../data/catalog';

export default function HomePage() {
  return (
    <>
      <title>Workflows · DevHub</title>
      <header className="page-heading">
        <h1>Development workflows</h1>
        <p>Shortcut and command cheat sheets for your local development tools.</p>
      </header>
      {[...new Set(workflows.map(({ tool }) => tool))].map((tool) => (
        <section className="tool-group" key={tool}>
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
      ))}
    </>
  );
}

export const getConfig = () => ({ render: 'static' }) as const;
