import { Link } from 'waku';
import type { PageProps } from 'waku/router';
import { WorkflowSections } from '../../components/workflow-table';
import { workflowPages } from '../../data/catalog';

export default function WorkflowPage({ slug }: PageProps<'/workflows/[slug]'>) {
  const workflow = workflowPages.find((item) => item.id === slug);
  if (!workflow) throw new Error(`Unknown workflow: ${slug}`);

  return (
    <>
      <title>{`${workflow.title} · DevHub`}</title>
      {'tool' in workflow && (
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">All workflows</Link>
          <span aria-hidden="true">/</span>
          <span>{workflow.tool}</span>
        </nav>
      )}
      <header className="page-heading">
        <h1>{workflow.title}</h1>
        <p>{workflow.description}</p>
      </header>
      <WorkflowSections workflow={workflow} />
    </>
  );
}

export const getConfig = () => ({
  render: 'static',
  staticPaths: workflowPages.map(({ id }) => id),
}) as const;
