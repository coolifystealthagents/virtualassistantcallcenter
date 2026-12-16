import { Fragment, type ReactNode } from 'react';
import { ContentEntry, markdownBlocks, normalizeVisibleText } from './content';
import { ArticleSidebar } from './article-sidebar';
import { CTA, JsonLd } from './components';
import { site } from './data';

const publicationDateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
});
const formatPublicationDate = (value: string) => publicationDateFormatter.format(new Date(`${value}T00:00:00Z`));

const articleBanners = [
  {
    eyebrow: 'Call handling support',
    title: 'Give every caller a clear next step',
    body: 'Share your call types, hours, and rules. We will shape a simple phone cover plan for your team.',
    cta: 'Book a free consultation',
    href: '/contact-us',
  },
  {
    eyebrow: 'Service handoff check',
    title: 'Keep your team free for the work only they can do',
    body: 'A trained call team can answer, route, and log routine calls with your approved notes and limits.',
    cta: 'Book a free consultation',
    href: '/contact-us',
  },
  {
    eyebrow: 'Map the first queue',
    title: 'Turn missed calls into a simple follow-up plan',
    body: 'Tell us when calls arrive and where they should go. We will help you plan the first week of cover.',
    cta: 'Book a free consultation',
    href: '/contact-us',
  },
];

function ArticleBanner({ variant, position }: { variant: typeof articleBanners[number]; position: 'top' | 'middle' | 'bottom' }) {
  return <aside className="article-banner-shell owner-sheet-banner" data-article-banner data-banner-position={position} aria-label={`${variant.eyebrow} call to action`}>
    <div className="article-banner-panel">
      <p className="article-banner-eyebrow">{variant.eyebrow}</p>
      <p className="article-banner-title">{variant.title}</p>
      <p className="article-banner-copy">{variant.body}</p>
    </div>
    <a className="article-banner-cta owner-sheet-banner-button" data-banner-cta href={variant.href}>{variant.cta}</a>
  </aside>;
}

function inline(text: string) {
  text = normalizeVisibleText(text);
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={index} href={link[2]}>{link[1]}</a>;
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*')) return <em key={index}>{part.slice(1, -1)}</em>;
    return part;
  });
}

function tableRows(block: string) {
  const lines = block.split('\n').map((line) => line.trim()).filter(Boolean);
  if (lines.length < 2 || !/^\|?\s*:?-{3,}/.test(lines[1])) return null;
  const cells = (line: string) => line.replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());
  return { headings: cells(lines[0]), rows: lines.slice(2).map(cells) };
}

function headingSlug(label: string) {
  return normalizeVisibleText(label).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
}

export function ContentArticle({ entry }: { entry: ContentEntry }) {
  const blocks = markdownBlocks(entry.body);
  const slugCounts = new Map<string, number>();
  const headingByIndex = new Map<number, { id: string; label: string; level: 2 | 3 }>();
  blocks.forEach((block, index) => {
    const level = block.startsWith('## ') ? 2 : block.startsWith('### ') ? 3 : null;
    if (!level) return;
    const label = normalizeVisibleText(block.slice(level + 1));
    const base = headingSlug(label);
    const count = (slugCounts.get(base) || 0) + 1;
    slugCounts.set(base, count);
    headingByIndex.set(index, { id: count === 1 ? base : `${base}-${count}`, label, level });
  });
  const headings = [...headingByIndex.values()];
  const related = entry.related.map((href) => ({
    href,
    label: href.split('/').filter(Boolean).pop()?.replace(/-/g, ' ') || 'Related guide',
  }));
  const url = `${site.url}/${entry.kind}/${entry.slug}`;
  const faqStart = blocks.findIndex((block) => block === '## Frequently asked questions');
  const faqBlocks = faqStart < 0 ? [] : blocks.slice(faqStart + 1);
  const faqs = faqBlocks.reduce<{ question: string; answer: string }[]>((items, block) => {
    if (block.startsWith('## ')) return items;
    if (block.startsWith('### ')) items.push({ question: normalizeVisibleText(block.slice(4)), answer: '' });
    else if (items.length && !items[items.length - 1].answer) items[items.length - 1].answer = normalizeVisibleText(block.replace(/\n/g, ' '));
    return items;
  }, []).filter((item) => item.answer);
  const referencesIndex = blocks.findIndex((block) => /^\*\*References\*\*$/i.test(block.trim()));
  const middleIndex = Math.max(1, Math.floor((referencesIndex > 0 ? referencesIndex : blocks.length) / 2));
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: entry.title,
    description: entry.description,
    datePublished: entry.published,
    dateModified: entry.updated,
    image: `${site.url}${entry.image}`,
    url,
    publisher: { '@type': 'Organization', name: site.brand, url: site.url },
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
  return <main id="main-content" className="section rich-article-main">
    <JsonLd data={schema}/>{faqs.length ? <JsonLd data={faqSchema}/> : null}
    <article className="container rich-article">
      <header className="article-header owner-split-hero">
        <div className="article-hero-copy">
          <p className="eyebrow">{entry.category}</p>
          <h1>{entry.title}</h1>
          <p className="lead">{entry.description}</p>
          <p className="article-date"><time dateTime={entry.published}>Published {formatPublicationDate(entry.published)}</time></p>
        </div>
        <div className="article-hero-media">
          <img className="content-hero-image" src={entry.image} alt={entry.imageAlt} width="1200" height="630" sizes="(max-width: 900px) calc(100vw - 40px), 480px"/>
        </div>
      </header>
      <div className="article-layout">
        <details className="mobile-article-toc">
          <summary>Table of contents</summary>
          <nav aria-label="Mobile table of contents"><ol>{headings.map((h) => <li className={h.level === 3 ? 'toc-level-3' : undefined} key={h.id}><a href={`#${h.id}`}>{h.label}</a></li>)}</ol></nav>
        </details>
        <div className="article-copy" data-article-body>
          <ArticleBanner variant={articleBanners[0]} position="top"/>
          {blocks.map((block, index) => {
            if (block.startsWith('# ')) return null;
            const heading = headingByIndex.get(index);
            const isReferences = /^\*\*References\*\*$/i.test(block.trim());
            const middleBanner = index === middleIndex ? <ArticleBanner variant={articleBanners[1]} position="middle"/> : null;
            const bottomBanner = isReferences ? <ArticleBanner variant={articleBanners[2]} position="bottom"/> : null;
            let content: ReactNode;
            if (heading?.level === 2) content = <h2 id={heading.id}>{heading.label}</h2>;
            else if (heading?.level === 3) content = <h3 id={heading.id}>{heading.label}</h3>;
            else if (block.split('\n').every((line) => line.startsWith('- '))) content = <ul>{block.split('\n').map((line) => <li key={line}>{inline(line.slice(2))}</li>)}</ul>;
            else {
              const table = tableRows(block);
              if (table) content = <div className="article-table-wrap"><table className="article-table"><thead><tr>{table.headings.map((cell) => <th scope="col" key={cell}>{inline(cell)}</th>)}</tr></thead><tbody>{table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{inline(cell)}</td>)}</tr>)}</tbody></table></div>;
              else content = <p>{inline(block.replace(/\n/g, ' '))}</p>;
            }
            return <Fragment key={index}>{middleBanner}{bottomBanner}{content}</Fragment>;
          })}
          {referencesIndex < 0 ? <ArticleBanner variant={articleBanners[2]} position="bottom"/> : null}
        </div>
        <ArticleSidebar headings={headings} published={entry.published} updated={entry.updated} category={entry.category} related={related}/>
      </div>
    </article>
    <script dangerouslySetInnerHTML={{ __html: "document.addEventListener('click',function(e){var a=e.target.closest('.mobile-article-toc a');if(a){var d=a.closest('details');if(d)d.removeAttribute('open')}})" }} />
    <CTA/>
  </main>;
}
