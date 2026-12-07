import { notFound } from 'next/navigation';
import { Header, Footer } from '../../components';
import { ContentArticle } from '../../content-article';
import { getContent, getEntry, metadataTitle } from '../../content';
import { site } from '../../data';

export function generateStaticParams() {
  return getContent('blog').map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getEntry('blog', slug);
  if (!entry) return {};
  const url = `${site.url}/blog/${slug}`;
  return {
    title: metadataTitle(entry.title),
    description: entry.description,
    alternates: { canonical: url },
    openGraph: { title: entry.title, description: entry.description, url, type: 'article', images: [{ url: `${site.url}${entry.image}`, alt: entry.imageAlt }] },
  };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getEntry('blog', slug);
  if (!entry) notFound();
  return <><Header/><ContentArticle entry={entry}/><Footer/></>;
}
