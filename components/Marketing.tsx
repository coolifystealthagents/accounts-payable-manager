
import { WorkSample } from '@/components/WorkSample';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { blogPosts } from '@/lib/content';
import { media } from '@/lib/media';
import { ArrowIcon, CheckIcon, ServiceIcon, ServiceRoleIcon, SparkIcon } from './Icons';

const CTA = ({ id, children }: { id: string; children: React.ReactNode }) => <Link id={id} className="button primary" href="/contact-us">{children} <ArrowIcon /></Link>;

function ServiceCards() { return <div className="home-service-list">{site.services.map((service) => <Link className="home-service-row reveal" href={`/services/${service.slug}`} key={service.slug}><span className="service-icon"><ServiceRoleIcon slug={service.slug} /></span><div><h3>{service.name}</h3><p>{service.short}</p><ul>{service.tasks.slice(0, 2).map((task) => <li key={task}>{task}</li>)}</ul></div><span className="text-link">Review the workflow <ArrowIcon /></span></Link>)}</div>; }
function Principles() { return <div className="principles">{site.principles.map((item) => <div key={item}><CheckIcon /><span>{item}</span></div>)}</div>; }
function Latest() { return <div className="article-grid">{blogPosts.slice(0, 3).map((post) => <Link href={`/blog/${post.slug}`} className="article-card" key={post.slug}><span className="pill">{post.category}</span><h3>{post.title}</h3><p>{post.description}</p><span className="text-link">Read the guide <ArrowIcon /></span></Link>)}</div>; }

export function HomePage() {
  const design = site.design;
  return <main data-work-design="accountspayablemanager" id="main-content" tabIndex={-1} className={`home design-${design}`}>
    <section className="art-hero">
      <div className="art-copy"><p className="eyebrow">{site.eyebrow}</p><h1>{site.hero} <em>{site.heroAccent}</em></h1><p className="hero-body">{site.heroBody}</p><div className="hero-actions"><CTA id="cta-home-hero-bookcall">Book a free consultation</CTA><Link className="quiet-link" href="/services">See specialist roles</Link></div><Principles /></div>
      <figure className="art-photo">
        <Image src="/brand-studio/cover.webp" alt="Lavender document trays with purchase paperwork on an indigo desk" width={1344} height={768} priority sizes="(max-width: 760px) 100vw, 55vw" />
        <figcaption><SparkIcon /><span>{site.manifesto}</span></figcaption>
      </figure>
    </section>
    <WorkSample />
    {design === 'signal' && <section className="signal-strip" aria-label="Inside sales workflow"><span>Prospecting support</span><span>CRM hygiene</span><span>Follow through</span><span>Pipeline visibility</span></section>}
    {design === 'conversation' && <section className="conversation-band"><div className="bubble one">Clear replies</div><div className="bubble two">Useful context</div><div className="bubble three">Thoughtful escalation</div></section>}
    <section className="section intro"><div className="intro-copy"><p className="eyebrow">Specialist support, shaped around your work</p><h2>Build capacity without lowering the bar.</h2><p>{site.manifesto} Your assistant works from documented priorities, clear decision rights, and a practical review rhythm.</p></div><figure className="intro-media" data-reveal-media><Image src={media.homeSupport.src} alt={media.homeSupport.alt} width={media.homeSupport.width} height={media.homeSupport.height} sizes="(max-width: 900px) 90vw, 42vw" style={{ objectPosition: media.homeSupport.position }} /></figure></section>
    <section className="section services"><div className="section-heading"><p className="eyebrow">Roles that fit the work</p><h2>Choose the support your team can actually use.</h2></div><ServiceCards /></section>
    <section className="section method">
      <div className="method-intro"><p className="eyebrow">A useful working model</p><h2>Define. Delegate. Improve.</h2><p>Start with the recurring work that already has an owner, a standard, and a clear escalation path. Then create a small review loop that makes the handoff stronger over time.</p></div>
      <figure className="method-art"><Image src="/images/apm/ap-invoice-exception-handoff.webp" alt="Two finance colleagues review an invoice exception together at a desk; one points to a line item while the other takes notes." width={1536} height={1024} sizes="(max-width: 900px) calc(100vw - 3rem), (max-width: 1440px) 42vw, 600px" /></figure>
      <ol className="method-steps" aria-label="Three-step accounts payable workflow"><li><span className="method-step-icon"><ServiceIcon name="approval" /></span><span><strong>Define the boundary.</strong> Separate preparation and coordination from financial or executive judgment.</span></li><li><span className="method-step-icon"><ServiceIcon name="invoice" /></span><span><strong>Document the handoff.</strong> Set inputs, output format, review points, and exception rules.</span></li><li><span className="method-step-icon"><ServiceIcon name="report" /></span><span><strong>Improve with evidence.</strong> Review a focused sample and update the process when patterns emerge.</span></li></ol>
      <div className="method-action"><CTA id="cta-home-method-consultation">Plan a free consultation</CTA></div>
    </section>
    <section className="section journal"><div className="section-heading"><p className="eyebrow">Field notes</p><h2>Practical guidance for better delegation.</h2></div><Latest /></section>
    <section className="closing"><p className="eyebrow">Make room for the work only you can do</p><h2>Let us map your first specialist support role.</h2><p>A focused conversation can turn scattered tasks into a clear, reviewable role brief.</p><CTA id="cta-home-closing-schedulecall">Schedule a free call</CTA></section>
  </main>;
}
