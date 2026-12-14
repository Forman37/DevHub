'use client';

import { Link, useRouter } from 'waku';

type WorkflowNavProps = {
  guides: readonly { id: string; label: string }[];
};

export function WorkflowNav({ guides }: WorkflowNavProps) {
  const { path } = useRouter();

  return (
    <nav className="workflow-nav" aria-label="Workflows">
      <ul>
        {guides.map(({ id, label }) => {
          const href = `/workflows/${id}` as const;
          return (
            <li key={id}>
              <Link to={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>
            </li>
          );
        })}
        <li>
          <Link to="/" aria-current={path === '/' ? 'page' : undefined}>All workflows</Link>
        </li>
        <li>
          <a href="/markdown" aria-current={path === '/markdown' ? 'page' : undefined}>Markdown</a>
        </li>
      </ul>
    </nav>
  );
}
