import { spawn } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { constants } from 'node:fs';
import { lstat, open, readdir, realpath, rename, unlink } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, isAbsolute, join, relative, sep } from 'node:path';
import type { DocumentSource, MarkdownIndex, TemplateSource } from './model.ts';

const templateId = /^[a-z0-9][a-z0-9_-]*(?:\/[a-z0-9][a-z0-9_-]*)*$/;
const templateToken = /(\\)?\{\{([a-z][a-z0-9_]*)\}\}/g;
export const markdownSizeLimit = 1024 * 1024;
const saving = new Set<string>();
const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });

export class MarkdownError extends Error {
  readonly status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

function configuredPath(value: string): string {
  return value.startsWith('~/') ? join(homedir(), value.slice(2)) : value;
}

async function root(kind: 'template' | 'document'): Promise<string> {
  const configured = kind === 'template'
    ? process.env.MARKDOWN_TEMPLATE_DIR ??
      join(configuredPath(process.env.XDG_CONFIG_HOME || join(homedir(), '.config')), 'markdown-templates')
    : process.env.MARKDOWN_DOCUMENT_DIR;
  if (!configured) throw new MarkdownError(
    kind === 'template' ? 'Template library unavailable.' : 'Set MARKDOWN_DOCUMENT_DIR to enable documents.',
    404,
  );
  const directory = await realpath(configuredPath(configured)).catch(() => undefined);
  if (!directory || !(await lstat(directory)).isDirectory()) {
    throw new MarkdownError(kind === 'template' ? 'Template library unavailable.' : 'Document folder unavailable.', 404);
  }
  return directory;
}

function within(directory: string, path: string): boolean {
  const difference = relative(directory, path);
  return difference === '' || (difference !== '..' && !difference.startsWith('..' + sep) && !isAbsolute(difference));
}

async function filePath(directory: string, path: string, creating = false): Promise<string> {
  const parts = path.split('/');
  if (!path.endsWith('.md') || parts.some((part) => !part || part.startsWith('.') || /[\\\p{Cc}]/u.test(part))) {
    throw new MarkdownError('Use a relative Markdown path with visible names.');
  }
  const filename = parts.pop()!;
  let parent = directory;
  for (const part of parts) {
    parent = join(parent, part);
    const entry = await lstat(parent);
    if (!entry.isDirectory()) throw new MarkdownError('Document subfolders must be real directories.');
  }
  if (!within(directory, await realpath(parent))) throw new MarkdownError('Path leaves its configured folder.');
  const target = join(parent, filename);
  if (!creating && !(await lstat(target)).isFile()) throw new MarkdownError('Markdown path must be a regular file.');
  return target;
}

async function readFile(path: string) {
  const handle = await open(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const info = await handle.stat();
    if (!info.isFile()) throw new MarkdownError('Markdown path must be a regular file.');
    if (info.size > markdownSizeLimit) throw new MarkdownError('Markdown files are limited to 1 MiB.', 413);
    const bytes = Buffer.allocUnsafe(markdownSizeLimit + 1);
    let offset = 0;
    while (offset < bytes.length) {
      const { bytesRead } = await handle.read(bytes, offset, bytes.length - offset, null);
      if (!bytesRead) break;
      offset += bytesRead;
    }
    if (offset > markdownSizeLimit) throw new MarkdownError('Markdown files are limited to 1 MiB.', 413);
    const content = bytes.subarray(0, offset);
    return {
      content: decoder.decode(content),
      revision: createHash('sha256').update(content).digest('hex'),
      mode: info.mode & 0o777,
    };
  } finally {
    await handle.close();
  }
}

async function* markdownPaths(directory: string, prefix = ''): AsyncGenerator<string> {
  for (const entry of await readdir(join(directory, prefix), { withFileTypes: true })) {
    if (entry.name.startsWith('.') || /[\\\p{Cc}]/u.test(entry.name)) continue;
    const path = prefix + entry.name;
    if (entry.isDirectory()) yield* markdownPaths(directory, path + '/');
    if (entry.isFile() && entry.name.endsWith('.md')) yield path;
  }
}

async function readTemplate(directory: string, id: string): Promise<TemplateSource> {
  if (!templateId.test(id)) throw new MarkdownError('Invalid template ID.');
  const { content } = await readFile(await filePath(directory, id + '.md'));
  const fields = [...new Set(Array.from(content.matchAll(templateToken), (match) => match[1] ? '' : match[2]!).filter(Boolean))];
  const heading = /^#[ \t]+([^\r\n]+)/m.exec(content)?.[1]?.trim();
  const title = heading && !Array.from(heading.matchAll(templateToken)).length ? heading : id;
  return { id, title, content, fields };
}

export async function getTemplate(id: string) {
  return readTemplate(await root('template'), id);
}

export async function getDocument(path: string): Promise<DocumentSource> {
  const { content, revision } = await readFile(await filePath(await root('document'), path));
  return { path, content, revision };
}

export async function getMarkdownIndex(query = ''): Promise<MarkdownIndex> {
  const index: MarkdownIndex = { templates: [], documents: [], templateStatus: '', documentStatus: '' };
  const needle = query.trim().toLowerCase();
  await Promise.all([
    (async () => {
      try {
        const directory = await root('template');
        for await (const path of markdownPaths(directory)) {
          const id = path.slice(0, -3);
          if (!templateId.test(id)) continue;
          const { title } = await readTemplate(directory, id);
          index.templates.push({ id, title });
        }
        index.templates.sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
      } catch (error) {
        index.templateStatus = error instanceof MarkdownError ? error.message : 'Could not read the template library.';
      }
    })(),
    (async () => {
      try {
        const directory = await root('document');
        for await (const path of markdownPaths(directory)) {
          if (needle && !path.toLowerCase().includes(needle)) {
            const { content } = await readFile(await filePath(directory, path)).catch(() => ({ content: '' }));
            if (!content.toLowerCase().includes(needle)) continue;
          }
          index.documents.push(path);
        }
        index.documents.sort();
      } catch (error) {
        index.documentStatus = error instanceof MarkdownError ? error.message : 'Could not read the document folder.';
      }
    })(),
  ]);
  return index;
}

export async function createDocument(id: string, path: string, values: Record<string, string>) {
  if (!templateId.test(id)) throw new MarkdownError('Invalid template ID.');
  const [directory, library] = await Promise.all([root('document'), root('template')]);
  const target = await filePath(directory, path, true);
  if (within(library, target)) throw new MarkdownError('Choose a destination outside the template library.');
  const executable = configuredPath(process.env.MARKDOWN_DOC_COMMAND ?? join(homedir(), '.local/bin/md-doc'));
  await new Promise<void>((resolve, reject) => {
    const child = spawn(executable, [
      'new', id, target, '--within', directory, '--max-bytes', String(markdownSizeLimit), '--values-stdin',
    ], {
      env: { ...process.env, MARKDOWN_TEMPLATE_DIR: library },
      stdio: ['pipe', 'ignore', 'pipe'],
    });
    let diagnostic = '';
    child.stderr.setEncoding('utf8').on('data', (data: string) => { diagnostic += data; });
    child.on('error', () => reject(new MarkdownError('Install md-doc or configure MARKDOWN_DOC_COMMAND.', 503)));
    child.on('close', (code) => {
      if (code === 0) resolve();
      else if (diagnostic.includes('Destination already exists')) {
        reject(new MarkdownError('A file already occupies that destination.', 409));
      } else if (/^(md-doc: )(Missing template values:|Unknown template values:|Rendered document is too large)/.test(diagnostic)) {
        reject(new MarkdownError(diagnostic.split('\n')[0]!.slice('md-doc: '.length)));
      } else {
        reject(new MarkdownError('Could not create document. Check the selected template and destination.'));
      }
    });
    child.stdin.on('error', () => {}); // The child reports its exit status even if it closes stdin early.
    child.stdin.end(JSON.stringify(values));
  });
  return getDocument(path);
}

export async function saveDocument(path: string, content: string, revision: string): Promise<DocumentSource> {
  if (Buffer.byteLength(content) > markdownSizeLimit) throw new MarkdownError('Markdown files are limited to 1 MiB.', 413);
  const directory = await root('document');
  const missing = new MarkdownError('The document changed or was removed. Your draft is still open.', 409);
  const target = await filePath(directory, path).catch(() => { throw missing; });
  const library = await root('template').catch(() => undefined);
  if (library && within(library, target)) throw new MarkdownError('Templates are edited in dotfiles.');
  if (saving.has(target)) throw missing;
  saving.add(target);
  let temporary: string | undefined;
  try {
    const original = await readFile(target).catch(() => { throw missing; });
    if (original.revision !== revision) throw missing;
    const prepared = join(dirname(target), '.devhub-' + randomUUID());
    const handle = await open(prepared, 'wx', original.mode);
    temporary = prepared;
    try {
      await handle.chmod(original.mode);
      await handle.writeFile(content, 'utf8');
      await handle.sync();
    } finally {
      await handle.close();
    }
    const current = await readFile(await filePath(directory, path)).catch(() => { throw missing; });
    if (current.revision !== revision || current.mode !== original.mode) throw missing;
    await rename(prepared, target);
    temporary = undefined;
    return { path, content, revision: createHash('sha256').update(content).digest('hex') };
  } finally {
    saving.delete(target);
    if (temporary) await unlink(temporary).catch(() => {});
  }
}
