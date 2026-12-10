import { approvedAPGroups, approvedAPServices } from '@/lib/approved-ap-services';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { site } from '@/lib/site';
import { ServiceIcon, ServiceRoleIcon } from '@/components/Icons';
import { serviceMedia } from '@/lib/media';
import { apServiceEditorial } from '@/lib/ap-service-editorial';
import './services-editorial.css';

export const metadata: Metadata = { title: 'Accounts payable support services', description: 'Explore accounts payable services for intake, reconciliation, vendor records, payments, reporting and support during periods of higher volume.', alternates: { canonical: '/services' } };

const checkpoints = [
  { id: 'invoice-evidence', title: 'Receive and match invoices', summary: 'Build a clean queue and connect each bill to its purchase and receipt evidence.', slugs: ['invoice-intake', 'three-way-match-support'] },
  { id: 'vendor-and-approvals', title: 'Verify vendors and route approvals', summary: 'Keep changes traceable and put each decision in the correct person’s queue.', slugs: ['vendor-record-upkeep', 'approval-routing'] },
  { id: 'payments-and-reports', title: 'Prepare payment runs and reports', summary: 'Give treasury and controllers a review packet with visible holds and sources.', slugs: ['payment-run-preparation', 'ap-reporting-support'] }
];

const faqs = [
  ['Which service should come first?', 'Begin with the recurring queue where inputs, an accountable owner, and the completion standard are already visible. Invoice intake is often a practical first route, but the right starting point depends on where preparation is consuming review time.'],
  ['Can several services be combined?', 'Yes. Combine adjacent workflows only after each handoff, access boundary, review point, and escalation path is clear. A focused first population makes the operating model easier to test.'],
  ['Does the specialist approve invoices or release payments?', 'No. The service system is designed for preparation, evidence, routing, and operational visibility. Accounting judgment, sensitive vendor changes, approvals, and payment release remain with authorized personnel.'],
  ['What should we bring to a consultation?', 'Bring a non-sensitive example of the queue, its current owner, source systems, approximate volume, completion standard, common exceptions, and the people who retain decisions.']
];

export default function ServicesPage() {
  return <main data-work-design="accountspayablemanager" id="main-content" tabIndex={-1} className="services-index">
    <header className="art-hero">
      <div className="art-copy"><p className="eyebrow">Accounts payable support services</p><h1>Accounts payable support for every handoff</h1><p>Build focused remote support around invoice records, matching evidence, vendor data, approvals, payment preparation, and operational reporting. Preparation moves forward; every financial decision stays with your authorized team.</p><div className="ap-service-actions"><Link className="button primary" href="/contact-us">Map your first workflow</Link><a href="#service-directory">Browse accounts payable services</a></div></div>
      <figure className="art-photo">
        <Image src="/brand-studio/services.webp" alt="A receiving clerk checking shipment documentation" width={1344} height={768} priority sizes="(max-width: 760px) 100vw, 55vw" />
      </figure>
    </header>
    <section className="ap-directory" id="service-directory" aria-labelledby="ap-directory-heading">
      <header>
        <h2 id="ap-directory-heading">Find your next AP checkpoint</h2>
        <nav className="ap-directory-nav" aria-label="Service categories">
          {checkpoints.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
          <a href="#more-ap-services">More accounts payable services</a>
        </nav>
      </header>
      {checkpoints.map(({ id, title, summary, slugs }) => (
        <section className="ap-checkpoint" id={id} key={id} aria-labelledby={`${id}-title`}>
          <header><h3 id={`${id}-title`}>{title}</h3><p>{summary}</p></header>
          <ul>
            {site.services.filter(({ slug }) => slugs.includes(slug)).map((service) => {
              const image = serviceMedia[service.slug];
              const editorial = apServiceEditorial[service.slug];
              return <li key={service.slug}>
                <Link className="ap-directory-entry" href={`/services/${service.slug}`}>
                  <span className="ap-directory-photo">
                    <Image src={image.src} alt="" fill sizes="(max-width: 600px) 104px, 188px" style={{ objectPosition: image.position }} />
                  </span>
                  <span><strong><ServiceRoleIcon slug={service.slug} />{editorial.title}</strong><span>{service.short}</span></span>
                  <span aria-hidden="true" className="ap-directory-arrow">↗</span>
                </Link>
              </li>;
            })}
          </ul>
        </section>
      ))}
    </section>

    <section className="ap-directory ap-expanded-directory" id="more-ap-services" aria-labelledby="ap-expanded-heading">
      <h2 id="ap-expanded-heading">More accounts payable services</h2>
      <nav className="ap-directory-nav" aria-label="Specialist accounts payable categories">
        {approvedAPGroups.map(({ id, label }) => <a key={id} href={`#ap-${id}`}>{label}</a>)}
      </nav>
      {approvedAPGroups.map(({ id, label }) => <section className="ap-checkpoint" key={id} id={`ap-${id}`} aria-labelledby={`ap-${id}-title`}>
        <header><h3 id={`ap-${id}-title`}>{label}</h3></header>
        <ul>{Object.entries(approvedAPServices).filter(([, service]) => service.group === id).map(([slug, service]) => (
          <li key={slug}><Link className="ap-directory-entry" href={`/services/${slug}`}>
            <span className="ap-directory-photo"><Image src={service.image} alt="" fill sizes="(max-width: 600px) 104px, 188px" /></span>
            <span><strong>{service.title}</strong><span>{service.deliverables}</span></span>
            <span className="ap-directory-arrow" aria-hidden="true">↗</span>
          </Link></li>
        ))}</ul>
      </section>)}
    </section>

    <section className="section services-guidance"><div><p className="eyebrow">Role design</p><h2>Start with a handoff an owner can review</h2></div><ol className="guidance-list" aria-label="Role design steps"><li><span className="guidance-icon"><ServiceIcon name="invoice" /></span><div><h3>Name the queue</h3><p>Choose recurring work with a visible source, current owner, and practical completion standard.</p></div></li><li><span className="guidance-icon"><ServiceIcon name="approval" /></span><div><h3>Protect decision rights</h3><p>Separate preparation and coordination from accounting judgment, vendor-sensitive changes, approval, and payment release.</p></div></li><li><span className="guidance-icon"><ServiceIcon name="match" /></span><div><h3>Define the evidence</h3><p>State what a reviewer needs to confirm the work and understand any exception.</p></div></li><li><span className="guidance-icon"><ServiceIcon name="report" /></span><div><h3>Review before expanding</h3><p>Start with one supplier’s invoices. Review a sample with the approver and adjust the checklist before adding another supplier.</p></div></li></ol></section>
    <section className="section service-boundary"><div><p className="eyebrow">A practical boundary</p><h2>Who prepares and who approves</h2></div><div className="service-columns"><div><h3>Support can prepare</h3><ul><li>Approved source and queue records</li><li>Completeness and exception checks</li><li>Status, ownership, and routing updates</li><li>Review-ready summaries and evidence</li></ul></div><div><h3>Your team decides</h3><ul><li>Accounting and tax treatment</li><li>Vendor-sensitive changes</li><li>Invoice and exception approval</li><li>Payment creation, authorization, and release</li></ul></div></div></section>
    <section className="section decision-support"><div><h2>A practical way to choose a starting service</h2><p>Start by identifying the first handoff that stalls when evidence or ownership is unclear.</p></div><ul className="decision-options"><li><span className="decision-option-icon"><ServiceIcon name="invoice" /></span><div><strong>Records arrive without a consistent queue?</strong><span>Start with invoice intake.</span></div></li><li><span className="decision-option-icon"><ServiceIcon name="match" /></span><div><strong>Purchase, receipt, and invoice evidence is hard to assemble?</strong><span>Start with three-way match support.</span></div></li><li><span className="decision-option-icon"><ServiceIcon name="approval" /></span><div><strong>Ownership and follow-up are unclear?</strong><span>Start with approval routing.</span></div></li><li><span className="decision-option-icon"><ServiceIcon name="report" /></span><div><strong>Reviewers rebuild payment or reporting views?</strong><span>Start with payment preparation or AP reporting.</span></div></li></ul></section>
    <section className="content-wrap service-faq ap-centered-faq"><h2>Questions before you choose</h2>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
    <section className="inline-cta"><h2>Not sure which service should come first?</h2><p>Bring the queue that creates the most searching, status chasing, or repeated preparation. We will help define a controlled starting role.</p><Link className="button primary" href="/contact-us">Book a free consultation</Link></section>
  </main>;
}
