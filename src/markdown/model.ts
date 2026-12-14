export type Template = { id: string; title: string };
export type TemplateSource = Template & { content: string; fields: string[] };
export type DocumentSource = { path: string; content: string; revision: string };
export type MarkdownIndex = {
  templates: Template[];
  documents: string[];
  templateStatus: string;
  documentStatus: string;
};
