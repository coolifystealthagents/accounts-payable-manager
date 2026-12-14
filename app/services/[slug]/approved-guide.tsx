import Image from 'next/image';
import Link from 'next/link';
import { approvedAPGroups, type ApprovedAPService } from '@/lib/approved-ap-services';
import { WorkedExample, WorkedExamplePreview } from '../WorkedExample';

export function ApprovedGuide({ service }: { service: ApprovedAPService }) {
  const group = approvedAPGroups.find(({ id }) => id === service.group);
  const reviewExample = service.editorial?.reviewExample;

  return (
    <main id="main-content" tabIndex={-1} className="service-detail approved-ap-guide">
      <header className="page-hero service-hero">
        <div>
          <Link className="ap-back-to-directory" href="/services#service-directory">All accounts payable services</Link>
          <h1>{service.editorial?.heading ?? service.title}</h1>
          <p>{service.editorial?.intro ?? service.deliverables}</p>
          <WorkedExamplePreview example={reviewExample} />
          <Link className="button primary" href="/contact-us">Discuss this workflow</Link>
        </div>
        <figure className="route-hero-image">
          <Image src={service.image} alt={service.alt} fill preload sizes="(max-width: 1050px) 88vw, 44vw" />
        </figure>
      </header>
      <nav className="ap-detail-nav" aria-label="On this page">
        {reviewExample && <a href="#worked-example">Worked example</a>}
        <a href="#workflow">Workflow</a><a href="#example">Example</a><a href="#handoff">Handoff</a><a href="#faq">FAQ</a>
      </nav>
      <WorkedExample example={reviewExample} />
      <article className="content-wrap service-prose">
        <section id="workflow" className="ap-owner-handoff">
          <div><h2>Scope the work</h2><p>{service.inputs}</p></div>
          <div>
            <h3>Working sequence</h3>
            <ol>{service.topics.map((topic) => <li key={topic}>{topic}</li>)}</ol>
            {service.editorial?.sections.slice(0, 2).map((section) => (
              <div key={section.heading}>
                <h3>{section.heading}</h3>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            ))}
          </div>
        </section>
        <section id="example" className="ap-approved-example">
          <h2>How a case moves through the queue</h2>
          <p>{service.example}</p>
          {service.editorial?.sections.slice(2).map((section) => (
            <div key={section.heading}>
              <h3>{section.heading}</h3>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          ))}
        </section>
        <section id="handoff" className="ap-owner-handoff">
          <div><h2>What your reviewer receives</h2><p>{service.deliverables}</p></div>
          <div><h3>Who makes the decision</h3><p>{service.owner}</p></div>
        </section>
        <ScopeExample id={service.editorial?.heading ?? service.title}/><section id="faq" className="service-faq ap-centered-faq">
          <h2>Questions before you delegate</h2>
          <details><summary>{service.question}</summary><p>{service.answer}</p></details>
          <details><summary>What should we bring to the first discussion?</summary>
            <p>Bring a redacted example, the current reviewer and the source systems your team has approved for this work.</p>
          </details>
          {service.editorial?.questions.map(({ question, answer }) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </section>
        <section className="inline-cta ap-service-banner">
          <h2>Plan the first review handoff</h2>
          <p>Choose one queue and agree what a completed handoff should contain.</p>
          <Link className="button primary" href="/contact-us">Book a consultation</Link>
          {group && <Link className="ap-banner-link" href={`/services/${group.related}`}>Explore a related AP workflow</Link>}
        </section>
      </article>
    </main>
  );
}
import ScopeExample from "../ScopeExample";
