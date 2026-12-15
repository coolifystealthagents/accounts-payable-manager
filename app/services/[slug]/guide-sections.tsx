import type { ReactNode } from 'react';
import Link from 'next/link';
import { ServiceIcon, type ServiceIconName } from '@/components/Icons';
import reviewGuidance from '../review-guidance.json';

type Guidance = {
  title: string;
  source: string;
  check: string;
  handoff: string;
};

export const guideReviews: Readonly<Record<string, Guidance>> = reviewGuidance;
const workflowIcons: ServiceIconName[] = ['invoice', 'match', 'approval', 'report'];

type GuideSectionsProps = {
  slug: string;
  assignment: ReactNode;
  scope: ReactNode;
  inputs: string[];
  outputs: string[];
  workflow: (readonly [title: string, text?: string])[];
  handoff: { heading: string; paragraphs: string[]; owner?: string };
  controls: string[];
  boundaries: string[];
  scenarios: ReactNode;
  operatingNotes: ReactNode;
  questions: (readonly [question: string, answer: string])[];
  related: { slug: string; title: string; description?: string }[];
  consultation: { heading: string; text: string; label: string; id?: string };
};

export function GuideSections({
  slug, assignment, scope, inputs, outputs, workflow, handoff, controls,
  boundaries, scenarios, operatingNotes, questions, related, consultation,
}: GuideSectionsProps) {
  const review = guideReviews[slug];
  return (
    <>
      {assignment}
      <section className="service-context" id="scope">
        <div><p className="eyebrow">Who needs this role</p><h2>A focused role for a visible queue.</h2></div>
        <div>{scope}</div>
      </section>
      <section className="input-output-ledger">
        <header>
          <h2>The handoff, made reviewable</h2>
          <p>Inputs stay traceable to approved systems; outputs are prepared for an accountable reviewer.</p>
        </header>
        <div><h3>Inputs the role needs</h3><ul>{inputs.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div><h3>Outputs your team can review</h3><ul>{outputs.map(item => <li key={item}>{item}</li>)}</ul></div>
      </section>
      <section className="workflow-section" id="workflow">
        <h2>How the workflow operates</h2>
        <ol className="service-workflow-list" aria-label="Workflow steps">
          {workflow.map(([title, copy], index) => (
            <li key={title}>
              <span className="workflow-step-icon"><ServiceIcon name={workflowIcons[index]} /></span>
              <div><h3>{title}</h3>{copy && <p>{copy}</p>}</div>
            </li>
          ))}
        </ol>
      </section>
      <section className="ap-owner-handoff" id="handoff" aria-labelledby="ap-handoff-title">
        <h2 id="ap-handoff-title">{handoff.heading}</h2>
        <div>
          {handoff.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {handoff.owner && <><h3>Who makes the decision</h3><p>{handoff.owner}</p></>}
        </div>
      </section>
      <section className="control-matrix">
        <div><h2>Quality checks</h2><ul>{controls.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div><h2>Human decision boundaries</h2><ul>{boundaries.map(item => <li key={item}>{item}</li>)}</ul></div>
      </section>
      <section className="scenario-section" id="scenarios">
        <h2>Starting scenarios</h2>
        <p>Begin where the handoff is already visible and the accountable owner can review the prepared work.</p>
        <div className="scenario-grid">{scenarios}</div>
      </section>
      {operatingNotes}
      <section className="scenario-section ap-review-guidance" id="review-checklist" data-ap-review="">
        <h2>{review.title}</h2>
        <h3>Source records to compare</h3><p>{review.source}</p>
        <h3>What to check</h3><p>{review.check}</p>
        <h3>What to give the next reviewer</h3><p>{review.handoff}</p>
      </section>
      <section className="service-faq ap-centered-faq" id="faq">
        <h2>Questions about this role</h2>
        {questions.map(([question, answer]) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </section>
      <section className="related-section">
        <h2>Build the surrounding workflow</h2>
        <div className="related-links">
          {related.map(({ slug: id, title, description }) => (
            <Link key={id} href={`/services/${id}`}><strong>{title}</strong>{description && <span>{description}</span>}</Link>
          ))}
        </div>
      </section>
      <section className="inline-cta ap-service-banner">
        <h2>{consultation.heading}</h2><p>{consultation.text}</p>
        <Link id={consultation.id} className="button primary" href="/contact-us">{consultation.label}</Link>
      </section>
    </>
  );
}
