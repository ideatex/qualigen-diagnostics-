import Link from 'next/link';
import type { ReactNode } from 'react';

/**
 * Renders article text written in a small, safe subset of Markdown:
 * "## " / "### " headings, "- " and "1. " lists, **bold** and [text](/path) links.
 * Anything else is a paragraph. No raw HTML is ever rendered.
 */
export function ArticleBody({ content }: { content: string }) {
  const blocks = content.replace(/\r\n/g, '\n').split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const out: ReactNode[] = [];

  blocks.forEach((block, bi) => {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      const key = `${bi}-${i}`;
      if (line.startsWith('### ')) {
        out.push(<h3 key={key} className="pt-2 font-heading text-xl font-bold text-slate-900">{inline(line.slice(4))}</h3>);
        i++;
      } else if (line.startsWith('## ')) {
        out.push(<h2 key={key} className="pt-4 font-heading text-2xl font-bold text-slate-900">{inline(line.slice(3))}</h2>);
        i++;
      } else if (/^(- |\d+\. )/.test(line)) {
        const ordered = /^\d+\. /.test(line);
        const items: string[] = [];
        while (i < lines.length && (ordered ? /^\d+\. /.test(lines[i]) : lines[i].startsWith('- '))) {
          items.push(lines[i].replace(/^(- |\d+\. )/, ''));
          i++;
        }
        const ListTag = ordered ? 'ol' : 'ul';
        out.push(
          <ListTag key={key} className={`space-y-2 pl-6 ${ordered ? 'list-decimal' : 'list-disc'} marker:text-teal-700`}>
            {items.map((item, k) => <li key={k} className="pl-1">{inline(item)}</li>)}
          </ListTag>
        );
      } else {
        // Consecutive plain lines form one paragraph.
        const para: string[] = [];
        while (i < lines.length && !/^(#{2,3} |- |\d+\. )/.test(lines[i])) {
          para.push(lines[i]);
          i++;
        }
        out.push(<p key={key}>{inline(para.join(' '))}</p>);
      }
    }
  });

  return <div className="space-y-5 text-[17px] leading-[1.8] text-slate-700">{out}</div>;
}

/** Inline formatting: **bold** and [text](href). Internal links use next/link. */
function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      parts.push(<strong key={m.index} className="font-semibold text-slate-900">{m[1]}</strong>);
    } else {
      const href = m[3];
      const cls = 'font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900';
      if (href.startsWith('/')) {
        parts.push(<Link key={m.index} href={href} className={cls}>{m[2]}</Link>);
      } else if (/^https:\/\//.test(href)) {
        parts.push(<a key={m.index} href={href} className={cls} target="_blank" rel="noopener noreferrer">{m[2]}</a>);
      } else {
        parts.push(m[2]); // unsupported scheme: render the text only
      }
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
