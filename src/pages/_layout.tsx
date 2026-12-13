import '../styles.css';

import type { ReactNode } from 'react';
import { Link } from 'waku';
import { WorkflowNav } from '../components/workflow-nav';
import { workflowGuides } from '../data/workflow-guides';

const guides = workflowGuides.map(({ id, tab }) => ({ id, label: tab }));

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <meta name="description" content="Workflow cheat sheets for your local development tools." />
      <meta name="color-scheme" content="dark" />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="brand">
            <span className="brand-mark" aria-hidden="true">&gt;_</span>
            DevHub
          </Link>
          <WorkflowNav guides={guides} />
        </div>
      </header>
      <main className="page" id="main" tabIndex={-1}>{children}</main>
    </>
  );
}

export const getConfig = () => ({ render: 'static' }) as const;
