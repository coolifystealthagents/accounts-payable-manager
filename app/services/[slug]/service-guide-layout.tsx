import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { WorkedExample, WorkedExamplePreview, type ReviewExample } from '../WorkedExample';
import '../services-editorial.css';
import './service-guide-layout.css';

export const guideSections = [
  ['scope', 'Scope'],
  ['workflow', 'Workflow'],
  ['handoff', 'Owner handoff'],
  ['scenarios', 'Starting scenarios'],
  ['review-checklist', 'Review checklist'],
  ['faq', 'FAQ'],
] as const;

type ServiceGuideLayoutProps = {
  heading: string;
  intro: string;
  image: { src: string; alt: string; position?: string };
  reviewExample?: ReviewExample;
  contactLabel: string;
  contactId?: string;
  sections: readonly (readonly [id: string, label: string])[];
  children: ReactNode;
};

export function ServiceGuideLayout({
  heading,
  intro,
  image,
  reviewExample,
  contactLabel,
  contactId,
  sections,
  children,
}: ServiceGuideLayoutProps) {
  return (
    <main id="main-content" tabIndex={-1} className="service-detail ap-guide">
      <header className="ap-guide-hero">
        <Link className="ap-back-to-directory" href="/services#service-directory">
          <span aria-hidden="true">← </span>All accounts payable services
        </Link>
        <h1>{heading}</h1>
        <div className="ap-guide-overview">
          <div className="ap-guide-intro">
            <p>{intro}</p>
            <Link id={contactId} className="button primary" href="/contact-us">{contactLabel}</Link>
            <WorkedExamplePreview example={reviewExample} />
          </div>
          <figure className="ap-guide-photo" data-reveal-media>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(max-width: 700px) 92vw, (max-width: 1400px) 45vw, 600px"
              style={{ objectPosition: image.position }}
            />
          </figure>
        </div>
      </header>

      <div className="ap-guide-body">
        <nav className="ap-guide-nav" aria-label="On this page">
          <p aria-hidden="true">On this page</p>
          <ul>
            {reviewExample && <li><a href="#worked-example">Worked example</a></li>}
            {sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
          </ul>
        </nav>
        <article className="service-prose ap-guide-content">
          <WorkedExample example={reviewExample} />
          {children}
        </article>
      </div>
    </main>
  );
}
