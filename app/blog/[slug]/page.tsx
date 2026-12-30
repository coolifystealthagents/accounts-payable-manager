import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Fragment, type ReactElement } from 'react';
import { notFound } from 'next/navigation';
import { ArticleSidebar } from '@/components/ArticleSidebar';
import { MobileToc } from '@/components/MobileToc';
import { ArticleCTA } from '@/components/ArticleCTA';
import { blogPosts, blogBySlug } from '@/lib/content';
import { site } from '@/lib/site';
import { media } from '@/lib/media';

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const dateLabel = (value: string) => new Date(`${value}T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' });
const inlineLink = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;

function InlineText({ text }: { text: string }) {
  const parts: Array<string | ReactElement> = [];
  let last = 0;
  for (const match of text.matchAll(inlineLink)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(<a key={`${start}-${match[2]}`} href={match[2]} rel="noopener noreferrer">{match[1]}</a>);
    last = start + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export function generateStaticParams() { return blogPosts.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogBySlug(slug);
  return post ? { title: post.title, description: post.description, alternates: { canonical: `/blog/${post.slug}` }, openGraph: { images: [post.thumbnail || media.blogHero.src] } } : {};
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) notFound();
  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const isEditorial = Boolean(post.editorial);
  const tocItems = [
    ...post.sections.filter((section) => !/^references$/i.test(section.heading)).map((section) => ({ id: slugify(section.heading), label: section.heading })),
    { id: 'common-questions', label: post.faqHeading || 'Common questions' },
    { id: 'next-step', label: 'Plan the next step' }
  ];
  return (
    <main id="main-content" tabIndex={-1}>
      <header className="page-hero editorial-hero">
        <div>
          <p className="eyebrow">Blog / {post.category}</p>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
          <p className="meta">{site.name} Editorial Team · <span><time dateTime={post.publishedAt}>{`Published ${dateLabel(post.publishedAt)}`}</time></span> · {post.readTime}</p>
        </div>
        <figure className="route-hero-image" data-reveal-media><Image src={post.thumbnail || media.blogHero.src} alt={`Accounts payable workflow illustration for ${post.title}`} fill preload sizes="(max-width: 1050px) 90vw, 44vw" /></figure>
      </header>
      <section className="content-wrap article-layout">
        <div>
          <MobileToc items={tocItems} />
          <article className="prose article-prose">
          {isEditorial && post.intro?.map((paragraph, paragraphIndex) => <p key={paragraphIndex}><InlineText text={paragraph} /></p>)}
          {post.sections.map((section, index) => (
            <Fragment key={section.heading}>
            <section>
              <h2 id={slugify(section.heading)}>{section.heading}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <Fragment key={paragraphIndex}>
                  <p><InlineText text={paragraph} /></p>
                  {isEditorial && section.image && paragraphIndex === (section.image.afterParagraph ?? section.paragraphs.length - 1) && (
                    <figure className="article-figure">
                      <img src={section.image.src} alt={section.image.alt} width={960} height={640} loading="lazy" />
                    </figure>
                  )}
                </Fragment>
              ))}
              {section.bullets && <ul className="article-references">{section.bullets.map((bullet, bulletIndex) => <li key={bulletIndex}><InlineText text={bullet} /></li>)}</ul>}
              {!isEditorial && index === 1 && <p>Use the <Link href={post.internalService}>related specialist service role</Link> as a starting point for defining scope and evidence.</p>}
              {!isEditorial && index === 3 && <p><a href={post.source.url} rel="noopener noreferrer">{post.source.label}</a> provides public guidance that can help your team test relevant workflow assumptions.</p>}
              {!isEditorial && index === 4 && <p>Compare this approach with our guide to <Link href={post.internalSibling}>the next related workflow</Link>.</p>}
            </section>
            {isEditorial && index === 0 && <ArticleCTA id="cta-blog-top-bookcall" headline="Bring us the bills that slow your team down." body="We will help you shape a clear role, handoff, and review point around one payable workflow." />}
            {isEditorial && index === 2 && <ArticleCTA id="cta-blog-middle-bookcall" headline="Turn a messy AP queue into a clear routine." body="Share the workflow that needs cleaner evidence and a steady review path." />}
            </Fragment>
          ))}
          <section><h2 id="common-questions">{post.faqHeading || 'Common questions answered'}</h2>{post.faq.map((item) => <div key={item.q}><h3>{item.q}</h3><p>{item.a}</p></div>)}</section>
          <section><h2 id="next-step">Ready to create a clearer support role?</h2><p>Bring the workflow that consumes the most attention. We will help you shape the role, handoff, decision boundaries, and review points.</p><Link id="cta-blog-final-bookcall" className="button primary article-cta-button" data-banner-cta href="/contact-us">Book a free consultation</Link></section>
          </article>
        </div>
        <ArticleSidebar items={tocItems} related={related.map((item) => ({ href: `/blog/${item.slug}`, label: item.title }))} publishedAt={dateLabel(post.publishedAt)} readTime={post.readTime} sourceLabel={post.source.label} />
      </section>
    </main>
  );
}
