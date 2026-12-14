type ReviewExample = { heading: string; paragraphs: string[] };

export function WorkedExamplePreview({ example }: { example?: ReviewExample }) {
  if (!example) return null;

  return (
    <div className="ap-worked-example-preview">
      <p>Worked example</p>
      <a href="#worked-example">{example.heading}</a>
    </div>
  );
}

export function WorkedExample({ example }: { example?: ReviewExample }) {
  if (!example) return null;

  return (
    <div className="content-wrap service-prose ap-worked-example-wrap">
      <section id="worked-example" className="scenario-section" aria-labelledby="worked-example-heading" tabIndex={-1}>
        <h2 id="worked-example-heading">{example.heading}</h2>
        {example.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>
    </div>
  );
}
