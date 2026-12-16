// Markdown subset used by the guides: ##/### headings, lists, > notes, | tables |, **bold**, *italic*, [links](url), raw HTML lines.
// A "## Perguntas frequentes" section turns its ### questions into <details> and FAQ structured data.
export const escape = (text) => String(text).replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]);
const inline = (text) => escape(text)
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => `<a href="${href}">${label}</a>`)
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>');
const slugify = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function markdown(source) {
  const lines = source.split('\n');
  const html = [];
  const toc = [];
  const faq = [];
  let inFaq = false;
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.startsWith('<')) { html.push(line); i++; continue; }
    const heading = line.match(/^(#{2,3}) (.+)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2];
      const id = slugify(text);
      if (level === 2) { toc.push({ id, text }); inFaq = /perguntas frequentes/i.test(text); }
      if (level === 3 && inFaq) {
        const answer = [];
        i++;
        while (i < lines.length && !/^#{2,3} /.test(lines[i])) { if (lines[i].trim()) answer.push(lines[i].trim()); i++; }
        faq.push({ q: text, a: answer.join(' ') });
        html.push(`<details class="faq"><summary>${inline(text)}</summary>${answer.map((p) => `<p>${inline(p)}</p>`).join('')}</details>`);
        continue;
      }
      html.push(`<h${level} id="${id}">${inline(text)}</h${level}>`);
      i++; continue;
    }
    if (/^\s*[-*] /.test(line) || /^\s*\d+\. /.test(line)) {
      const ordered = /^\s*\d+\. /.test(line);
      const items = [];
      while (i < lines.length && (ordered ? /^\s*\d+\. /.test(lines[i]) : /^\s*[-*] /.test(lines[i]))) { items.push(lines[i].replace(/^\s*([-*]|\d+\.) /, '')); i++; }
      html.push(`<${ordered ? 'ol' : 'ul'}>${items.map((item) => `<li>${inline(item)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`);
      continue;
    }
    if (line.startsWith('> ')) {
      const quote = [];
      while (i < lines.length && lines[i].startsWith('> ')) { quote.push(lines[i].slice(2)); i++; }
      html.push(`<aside class="note">${quote.map((p) => `<p>${inline(p)}</p>`).join('')}</aside>`);
      continue;
    }
    if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) { rows.push(lines[i]); i++; }
      const cells = (row) => row.split('|').slice(1, -1).map((cell) => cell.trim());
      const [head, , ...body] = rows;
      html.push(`<div class="table-wrap"><table><thead><tr>${cells(head).map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map((row) => `<tr>${cells(row).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    const paragraph = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3} |[-*] |\d+\. |> |\||<)/.test(lines[i])) { paragraph.push(lines[i].trim()); i++; }
    html.push(`<p>${inline(paragraph.join(' '))}</p>`);
  }
  return { html: html.join('\n'), toc, faq };
}

