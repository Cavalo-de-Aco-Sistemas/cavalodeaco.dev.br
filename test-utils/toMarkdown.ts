/** Writes one block of a page back as Markdown, to compare it with its source. */
function blockToMarkdown(element: Element): string {
  switch (element.tagName) {
    case 'H1':
      return `# ${element.textContent}`;
    case 'H2':
      return `## ${element.textContent}`;
    case 'UL':
      return Array.from(element.children, (item) => `- ${item.textContent}`).join('\n');
    default:
      return element.textContent ?? '';
  }
}

/** The text shown inside an element, as the Markdown file it should come from. */
export function toMarkdown(element: Element) {
  return `${Array.from(element.children, blockToMarkdown).join('\n\n')}\n`;
}
