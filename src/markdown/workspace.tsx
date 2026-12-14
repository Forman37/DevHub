'use client';

import { useEffect, useState, type FormEvent } from 'react';
import type { DocumentSource, MarkdownIndex, TemplateSource } from './model';
import { renderMarkdown } from './render';

const endpoint = '/api/markdown';

async function request<T>(params: URLSearchParams | Record<string, unknown>): Promise<T> {
  const response = params instanceof URLSearchParams ? await fetch(endpoint + '?' + params)
    : await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
  if (!response.ok) {
    const body = await response.json().catch(() => null) as { error?: string } | null;
    throw new Error(body?.error ?? 'Could not complete the Markdown operation.');
  }
  return response.json() as Promise<T>;
}

function Preview({ content }: { content: string }) {
  return <div className="markdown-preview" dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }} />;
}

export function MarkdownWorkspace() {
  const [index, setIndex] = useState<MarkdownIndex>({
    documents: [], templates: [], documentStatus: '', templateStatus: '',
  });
  const [query, setQuery] = useState('');
  const [template, setTemplate] = useState<TemplateSource>();
  const [document, setDocument] = useState<DocumentSource>();
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(true);
  const [status, setStatus] = useState('');
  const dirty = document !== undefined && draft !== document.content;

  useEffect(() => {
    let mounted = true;
    void request<MarkdownIndex>(new URLSearchParams()).then(
      (result) => { if (mounted) setIndex(result); },
      () => { if (mounted) setStatus('Could not load the Markdown library.'); },
    ).finally(() => { if (mounted) setBusy(false); });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const beforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = true;
    };
    const beforeLink = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest('a[href]')) return;
      if (!window.confirm('Leave this page and discard unsaved Markdown edits?')) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener('beforeunload', beforeUnload);
    window.document.addEventListener('click', beforeLink, true);
    return () => {
      window.removeEventListener('beforeunload', beforeUnload);
      window.document.removeEventListener('click', beforeLink, true);
    };
  }, [dirty]);

  async function perform(work: () => Promise<void>) {
    setBusy(true);
    setStatus('');
    try {
      await work();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'The operation failed.');
    } finally {
      setBusy(false);
    }
  }

  function openDocument(source: DocumentSource) {
    setTemplate(undefined);
    setDocument(source);
    setDraft(source.content);
  }

  function canChangeDocument() {
    return !dirty || window.confirm('Discard unsaved Markdown edits?');
  }

  async function refresh() {
    setIndex(await request<MarkdownIndex>(new URLSearchParams({ q: query })));
  }

  function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!template || busy || index.documentStatus) return;
    const form = new FormData(event.currentTarget);
    const values = Object.fromEntries(template.fields.map((field) => [field, form.get('field-' + field)]));
    void perform(async () => {
      const source = await request<DocumentSource>({
        action: 'create', template: template.id, path: form.get('path'), values,
      });
      openDocument(source);
      setStatus('Created ' + source.path);
      await refresh();
    });
  }

  function save() {
    if (!document || !dirty) return;
    void perform(async () => {
      const source = await request<DocumentSource>({
        action: 'save', path: document.path, revision: document.revision, content: draft,
      });
      openDocument(source);
      setStatus('Saved ' + source.path);
    });
  }

  const folders = new Map<string, string[]>();
  for (const path of index.documents) {
    const folder = path.slice(0, Math.max(path.lastIndexOf('/'), 0));
    const files = folders.get(folder) ?? [];
    files.push(path);
    folders.set(folder, files);
  }

  return (
    <div className="markdown-workspace" aria-busy={busy}>
      <aside aria-label="Markdown files">
        <section aria-labelledby="markdown-templates">
          <h2 id="markdown-templates">Templates</h2>
          <ul>
            {index.templates.map(({ id, title }) => (
              <li key={id}>
                <button type="button" disabled={busy} aria-pressed={template?.id === id} onClick={() => {
                  if (canChangeDocument()) void perform(async () => {
                    const selected = await request<TemplateSource>(new URLSearchParams({ template: id }));
                    setDocument(undefined);
                    setTemplate(selected);
                  });
                }}>{title}</button>
              </li>
            ))}
          </ul>
          {index.templateStatus && <p>{index.templateStatus}</p>}
          {!index.templateStatus && !index.templates.length && <p>No templates available.</p>}
        </section>
        <section aria-labelledby="markdown-documents">
          <h2 id="markdown-documents">Documents</h2>
          <form onSubmit={(event) => { event.preventDefault(); void perform(refresh); }}>
            <label htmlFor="markdown-search">Search names and text</label>
            <input id="markdown-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
            <button disabled={busy}>{query ? 'Search' : 'Refresh files'}</button>
          </form>
          {index.documentStatus && <p>{index.documentStatus}</p>}
          {!index.documentStatus && !index.documents.length && <p>No documents found.</p>}
          {[...folders].map(([folder, files]) => (
            <div key={folder}>
              {folder && <h3>{folder}</h3>}
              <ul>
                {files.map((path) => (
                  <li key={path}>
                    <button type="button" disabled={busy} aria-pressed={document?.path === path} onClick={() => {
                      if (canChangeDocument()) void perform(async () => {
                        openDocument(await request<DocumentSource>(new URLSearchParams({ document: path })));
                      });
                    }}>{path.slice(path.lastIndexOf('/') + 1)}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </aside>
      <section className="markdown-main" aria-label="Markdown workspace">
        <p className="markdown-status" role="status">{status || (busy ? 'Loading Markdown…' : '')}</p>
        {template && (
          <>
            <h2>{template.title}</h2>
            <Preview content={template.content} />
            <form key={template.id} onSubmit={create} aria-describedby={index.documentStatus ? 'markdown-create-help' : undefined}>
              {index.documentStatus && (
                <p id="markdown-create-help">
                  You can fill in this form. To create the document, restart DevHub with
                  {' '}<code>MARKDOWN_DOCUMENT_DIR</code> set to an existing folder.
                </p>
              )}
              <fieldset disabled={busy}>
                <label>New document path <input name="path" placeholder="topic.md" required /></label>
                {template.fields.map((field) => (
                  <label key={field}>{field}<textarea name={'field-' + field} rows={2} /></label>
                ))}
                <button disabled={!!index.documentStatus}>Create document</button>
              </fieldset>
            </form>
          </>
        )}
        {document && (
          <>
            <h2>{document.path}</h2>
            <div className="markdown-editor">
              <label>Markdown
                <textarea spellCheck={false} readOnly={busy} value={draft} onChange={(event) => setDraft(event.target.value)} />
              </label>
              <section aria-label="Live preview">
                <h3>Preview</h3>
                <Preview content={draft} />
              </section>
            </div>
            <button type="button" disabled={busy || !dirty} onClick={save}>Save</button>
            {dirty && <span className="markdown-dirty">Unsaved changes</span>}
          </>
        )}
        {!template && !document && <p>Select a template or document.</p>}
      </section>
    </div>
  );
}
