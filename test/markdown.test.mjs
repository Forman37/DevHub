import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { renderMarkdown } from '../src/markdown/render.ts';
import { GET, POST } from '../src/pages/_api/api/markdown.ts';

test('Markdown previews render content without executable HTML or image requests', () => {
  const result = renderMarkdown('# Heading\n\n<script>alert(1)</script>\n\n' +
    '[Unsafe](javascript:alert(1))\n\n![alt](https://example.com/image)\n\n[Safe](https://example.com)');
  assert.match(result, /<h1>Heading<\/h1>/);
  assert.doesNotMatch(result, /<script|href="javascript:|<img|image"/);
  assert.match(result, /<a href="https:\/\/example\.com">Safe<\/a>/);
});

test('the workspace confines paths, searches content, checks request origin and preserves drafts on save conflicts', async (t) => {
  const directory = await mkdtemp(join(tmpdir(), 'devhub-markdown-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const library = join(directory, 'library');
  const documents = join(directory, 'documents');
  const before = [process.env.MARKDOWN_TEMPLATE_DIR, process.env.MARKDOWN_DOCUMENT_DIR];
  process.env.MARKDOWN_TEMPLATE_DIR = library;
  process.env.MARKDOWN_DOCUMENT_DIR = documents;
  t.after(() => {
    ['MARKDOWN_TEMPLATE_DIR', 'MARKDOWN_DOCUMENT_DIR'].forEach((key, index) => {
      if (before[index] === undefined) delete process.env[key];
      else process.env[key] = before[index];
    });
  });
  await mkdir(library);
  await mkdir(join(documents, 'notes'), { recursive: true });
  await writeFile(join(library, 'example.md'), '# Example\n\n{{title}} \\{{literal}}');
  const note = join(documents, 'notes', 'first.md');
  await writeFile(note, 'Searchable prose\n');
  await writeFile(join(documents, '.ignored.md'), 'Searchable prose\n');
  await symlink(note, join(documents, 'linked.md'));

  const origin = 'http://127.0.0.1:8080';
  const get = (params, host = origin) => GET(new Request(host + '/api/markdown?' + new URLSearchParams(params)));
  const post = (data, from = origin) => POST(new Request(origin + '/api/markdown', {
    method: 'POST', headers: { origin: from, 'Content-Type': 'application/json' }, body: JSON.stringify(data),
  }));
  assert.equal((await get({}, 'http://example.com')).status, 403);
  const results = await (await get({ q: 'SEARCHABLE' })).json();
  assert.deepEqual(results.documents, ['notes/first.md']);
  assert.deepEqual(results.templates, [{ id: 'example', title: 'Example' }]);
  assert.deepEqual((await (await get({ template: 'example' })).json()).fields, ['title']);
  assert.equal((await get({ document: 'linked.md' })).status, 400);
  assert.equal((await get({ document: '../library/example.md' })).status, 400);

  const loaded = await (await get({ document: 'notes/first.md' })).json();
  const edit = { action: 'save', path: loaded.path, content: 'edited', revision: loaded.revision };
  assert.equal((await post(edit, 'http://example.com')).status, 403);
  const writes = await Promise.all([post(edit), post({ ...edit, content: 'other edit' })]);
  assert.deepEqual(writes.map(({ status }) => status).sort(), [200, 409]);
  await writeFile(note, 'external edit');
  assert.equal((await post(edit)).status, 409);
  assert.equal(await readFile(note, 'utf8'), 'external edit');
});
