import { ServiceExample } from '@/components/ServiceCatalog';
import { approvedAPGroups, approvedAPServices, type ApprovedAPService } from '@/lib/approved-ap-services';
import { serviceBySlug } from '@/lib/content';
import ScopeExample from '../ScopeExample';
import { GuideSections, guideReviews } from './guide-sections';
import { ServiceGuideLayout, guideSections } from './service-guide-layout';

export function ApprovedGuide({ slug, service }: { slug: string; service: ApprovedAPService }) {
  const heading = service.editorial?.heading ?? service.title;
  const review = guideReviews[slug];
  const group = approvedAPGroups.find(({ id }) => id === service.group);
  const primary = group && serviceBySlug(group.related);
  const related = [
    ...(primary ? [{ slug: primary.slug, title: primary.name, description: 'Explore a related AP workflow' }] : []),
    ...Object.entries(approvedAPServices)
      .filter(([id, candidate]) => id !== slug && candidate.group === service.group)
      .slice(0, 2)
      .map(([id, candidate]) => ({ slug: id, title: candidate.title, description: candidate.deliverables })),
  ];
  const sections = service.editorial?.sections ?? [];
  const scenarioNotes = sections.slice(2, 4);
  const extraNotes = sections.slice(4);

  return (
    <ServiceGuideLayout
      heading={heading}
      intro={service.editorial?.intro ?? service.deliverables}
      image={{ src: service.image, alt: service.alt }}
      reviewExample={service.editorial?.reviewExample}
      contactLabel="Discuss this workflow"
      sections={guideSections}
    >
      <GuideSections
        slug={slug}
        assignment={<ServiceExample slug={slug} assignment={[review.title, review.source, service.example, service.owner]} />}
        scope={<>
          <h3>Scope the work</h3><p>{service.inputs}</p>
          {sections.slice(0, 2).map(({ heading: label, paragraphs }) => (
            <div key={label}><h3>{label}</h3>{paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
          ))}
        </>}
        inputs={[review.source]}
        outputs={[service.deliverables]}
        workflow={[
          ...service.topics.map((topic, index) => [['Set up the queue', 'Prepare the evidence', 'Document the outcome'][index], topic] as const),
          ['Return open decisions', service.owner],
        ]}
        handoff={{ heading: 'What your reviewer receives', paragraphs: [service.deliverables], owner: service.owner }}
        controls={['Check the source and cutoff before recording the proposed result.', 'Attach the source reference and keep open exceptions assigned.']}
        boundaries={[service.owner]}
        scenarios={<>
          <article><h3>How a case moves through the queue</h3><p>{service.example}</p></article>
          {scenarioNotes.map(({ heading: label, paragraphs }) => (
            <article key={label}><h3>{label}</h3><p>{paragraphs[0]}</p></article>
          ))}
        </>}
        operatingNotes={<section className="scenario-section" id="working-example" aria-labelledby="working-example-title">
          <span id="example" className="ap-legacy-anchor" />
          <h2 id="working-example-title">Follow through after review</h2>
          {scenarioNotes.flatMap(({ paragraphs }) => paragraphs.slice(1)).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {extraNotes.map(({ heading: label, paragraphs }) => (
            <div key={label}><h3>{label}</h3>{paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
          ))}
          <ScopeExample id={heading} />
        </section>}
        questions={[
          [service.question, service.answer],
          ['What should we bring to the first discussion?', 'Bring a redacted example, the current reviewer and the source systems your team has approved for this work.'],
          ...(service.editorial?.questions ?? []).map(({ question, answer }) => [question, answer] as const),
        ]}
        related={related}
        consultation={{
          heading: 'Plan the first review handoff',
          text: 'Choose one queue and agree what a completed handoff should contain.',
          label: 'Book a consultation',
        }}
      />
    </ServiceGuideLayout>
  );
}
