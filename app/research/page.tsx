import type { Metadata } from 'next';
import Image from 'next/image';
import { researchPosts } from '@/lib/content';
import { media } from '@/lib/media';
import { CategoryFilter } from '@/components/CategoryFilter';
import { EditorialCard } from '@/components/EditorialCard';

export const metadata: Metadata = { title: 'Research', description: 'Source-led operational research for leaders designing controlled accounts payable support roles.', alternates: { canonical: '/research' } };
export default function ResearchPage() {
  const clusters = [...new Set(researchPosts.map((post) => post.cluster))];
  const dateLabel = (value: string) => new Date(`${value}T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <main id="main-content" tabIndex={-1}><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/vendor-payment-checks-on-the-job-training-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(29, 24, 52);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/vendor-payment-checks-on-the-job-training-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">30 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'IBM Plex Sans', Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Accounts payable training: 53% cite over 3 months of on-the-job training</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/when-two-invoices-look-alike\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(29, 24, 52);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/when-two-invoices-look-alike.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'IBM Plex Sans', Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Billing study: 87.8% of clerks rate accuracy extremely important</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/remote-accounts-payable-staffing-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(29, 24, 52);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/remote-accounts-payable-staffing-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'IBM Plex Sans', Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Remote accounts payable staffing</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/accounts-payable-process-improvement\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(29, 24, 52);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/accounts-payable-process-improvement.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'IBM Plex Sans', Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Accounts payable: What catches a duplicate invoice?</strong><span>Read the study &rarr;</span></span></a></div>"}}/>
      <header className="page-hero editorial-hero">
        <div><p className="eyebrow">Research library</p><h1>Evidence for better payable controls.</h1><p>Source-led briefs for examining accounts payable evidence, timing, custody, completeness, exception handling, and role boundaries.</p></div>
        <figure className="route-hero-image" data-reveal-media><Image src={media.researchHero.src} alt={media.researchHero.alt} fill preload sizes="(max-width: 1050px) 88vw, 44vw" style={{ objectPosition: media.researchHero.position }} /></figure>
      </header>
      <section className="content-wrap">
        <CategoryFilter
          basePath="/research"
          queryKey="cluster"
          label="Research categories"
          allLabel="All topics"
          total={researchPosts.length}
          items={clusters.map((name) => ({ name, count: researchPosts.filter((post) => post.cluster === name).length }))}
          gridClassName="content-grid editorial-card-grid"
        >
          {researchPosts.map((post) => <EditorialCard key={post.slug} href={`/research/${post.slug}`} thumbnail={post.thumbnail || media.researchHero.src} imageAlt={`Accounts payable research illustration for ${post.title}`} title={post.title} summary={post.summary} category={post.cluster} publishedAt={post.publishedAt} publishedLabel={dateLabel(post.publishedAt)} actionLabel="Review the brief" />)}
        </CategoryFilter>
      </section>
    </main>
  );
}
