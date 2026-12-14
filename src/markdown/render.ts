import MarkdownIt from 'markdown-it';

const markdown = new MarkdownIt({ html: false, linkify: false });

markdown.validateLink = (url) => {
  const value = url.trim();
  if (value.startsWith('//') || value.startsWith('\\')) return false;
  const scheme = /^[a-z][a-z0-9+.-]*:/i.exec(value)?.[0].toLowerCase();
  return !scheme || ['http:', 'https:', 'mailto:'].includes(scheme);
};

// Previews never make image requests, including requests to the local server.
markdown.renderer.rules.image = (tokens, index) =>
  markdown.utils.escapeHtml(tokens[index]?.content ?? '');

export function renderMarkdown(content: string): string {
  return markdown.render(content);
}
