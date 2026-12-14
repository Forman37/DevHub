import '../markdown/markdown.css';
import readme from '../../README.md?raw';
import { renderMarkdown } from '../markdown/render';
import { MarkdownWorkspace } from '../markdown/workspace';

const setupGuide = /<!-- markdown-setup:start -->\r?\n([\s\S]*?)\r?\n<!-- markdown-setup:end -->/.exec(readme)?.[1];

export default function MarkdownPage() {
  return (
    <>
      <title>Markdown · DevHub</title>
      <header className="page-heading"><h1>Markdown</h1></header>
      {setupGuide && (
        <details className="markdown-setup">
          <summary><h2>Set up the Markdown workflow</h2></summary>
          <div className="markdown-preview" dangerouslySetInnerHTML={{ __html: renderMarkdown(setupGuide) }} />
        </details>
      )}
      <MarkdownWorkspace />
    </>
  );
}

export const getConfig = () => ({ render: 'dynamic' }) as const;
