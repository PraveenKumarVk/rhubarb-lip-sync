import asciidoctor from 'asciidoctor';

const Asciidoctor = asciidoctor();

export function asciidocToHtml(asciidoc: string): string {
  return Asciidoctor.load(asciidoc, { standalone: true, attributes: { linkcss: false } }).convert();
}

export function markdownToHtml(markdown: string): string {
  return asciidocToHtml(markdownToAsciidoc(markdown));
}

/** Cheap best-effort heuristics for converting Markdown to AsciiDoc. */
export function markdownToAsciidoc(markdown: string): string {
  let text = markdown;

  // Convert headings
  text = text.replaceAll(/^#+/gm, m => '='.repeat(m.length));

  // Convert italics
  text = text.replaceAll(
    /(?<![*_])[*_]((?!\s)[^*_\n]+(?<!\s))[*_](?![*_])/g,
    (_, inner: string) => `_${inner}_`,
  );

  // Convert boldface
  text = text.replaceAll(
    /(?<![*_])[*_]{2}((?!\s)[^*_\n]+(?<!\s))[*_]{2}(?![*_])/g,
    (_, inner: string) => `*${inner}*`,
  );

  // Convert links
  text = text.replaceAll(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_, label: string, url: string) => `${url}[${label}]`,
  );

  // Convert continuations
  text = text.replaceAll(/\n\n\s+/g, '\n+\n');

  return text;
}
