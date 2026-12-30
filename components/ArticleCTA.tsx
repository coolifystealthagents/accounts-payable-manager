import Link from 'next/link';

export function ArticleCTA({ id, headline, body }: { id: string; headline: string; body: string }) {
  return (
    <section className="inline-cta article-cta" aria-label="Consultation offer">
      <div>
        <p className="eyebrow">Need a hand with the queue?</p>
        <h2>{headline}</h2>
        <p>{body}</p>
      </div>
      <Link id={id} className="button primary article-cta-button" data-banner-cta href="/contact-us">Book a free consultation</Link>
    </section>
  );
}
