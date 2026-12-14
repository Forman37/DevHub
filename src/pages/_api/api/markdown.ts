import {
  createDocument, getDocument, getMarkdownIndex, getTemplate, MarkdownError, markdownSizeLimit, saveDocument,
} from '../../../markdown/files.ts';

const headers = { 'Cache-Control': 'no-store' };
const maximumRequestBytes = 6 * markdownSizeLimit + 8192;

function isLocal(url: URL) {
  return ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
}

function errorResponse(error: unknown) {
  const filesystemCode = error && typeof error === 'object' && 'code' in error ? error.code : undefined;
  if (error instanceof MarkdownError) return Response.json({ error: error.message }, { status: error.status, headers });
  if (filesystemCode === 'ENOENT') return Response.json({ error: 'File or folder unavailable.' }, { status: 404, headers });
  return Response.json({ error: 'Could not complete the Markdown operation.' }, { status: 500, headers });
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    if (!isLocal(url)) throw new MarkdownError('Markdown is available on localhost only.', 403);
    const params = url.searchParams;
    const template = params.get('template');
    const document = params.get('document');
    const result = template !== null ? await getTemplate(template)
      : document !== null ? await getDocument(document)
        : await getMarkdownIndex(params.get('q') ?? '');
    return Response.json(result, { headers });
  } catch (error) {
    return errorResponse(error);
  }
}

async function readBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new MarkdownError('Missing request body.');
  const decoder = new TextDecoder();
  let text = '';
  let bytes = 0;
  for (let next = await reader.read(); !next.done; next = await reader.read()) {
    bytes += next.value.byteLength;
    if (bytes > maximumRequestBytes) {
      await reader.cancel();
      throw new MarkdownError('Request is too large.', 413);
    }
    text += decoder.decode(next.value, { stream: true });
  }
  try {
    return JSON.parse(text + decoder.decode()) as unknown;
  } catch {
    throw new MarkdownError('Expected a JSON request body.');
  }
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  try {
    const url = new URL(request.url);
    const mediaType = request.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase();
    if (!isLocal(url) ||
        request.headers.get('origin') !== url.origin || mediaType !== 'application/json') {
      throw new MarkdownError('Markdown writes require a same-origin localhost request.', 403);
    }
    const body = await readBody(request);
    if (!record(body) || typeof body.path !== 'string') throw new MarkdownError('A document path is required.');
    if (body.action === 'create' && typeof body.template === 'string' && record(body.values) &&
        Object.values(body.values).every((value) => typeof value === 'string')) {
      const result = await createDocument(body.template, body.path, body.values as Record<string, string>);
      return Response.json(result, { status: 201, headers });
    }
    if (body.action === 'save' && typeof body.content === 'string' && typeof body.revision === 'string' &&
        /^[a-f0-9]{64}$/.test(body.revision)) {
      return Response.json(await saveDocument(body.path, body.content, body.revision), { headers });
    }
    throw new MarkdownError('Invalid Markdown write request.');
  } catch (error) {
    return errorResponse(error);
  }
}
