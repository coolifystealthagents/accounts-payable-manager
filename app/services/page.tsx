
import { WorkSample } from '@/components/WorkSample';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { site } from '@/lib/site';
import { ArrowIcon, ServiceIcon, ServiceRoleIcon } from '@/components/Icons';
import { media } from '@/lib/media';

export const metadata: Metadata = { title: 'Accounts payable support services', description: `Explore controlled remote accounts payable support roles for ${site.audience}.`, alternates: { canonical: '/services' } };

const faqs = [
  ['Which service should come first?', 'Begin with the recurring queue where inputs, an accountable owner, and the completion standard are already visible. Invoice intake is often a practical first route, but the right starting point depends on where preparation is consuming review time.'],
  ['Can several services be combined?', 'Yes. Combine adjacent workflows only after each handoff, access boundary, review point, and escalation path is clear. A focused first population makes the operating model easier to test.'],
  ['Does the specialist approve invoices or release payments?', 'No. The service system is designed for preparation, evidence, routing, and operational visibility. Accounting judgment, sensitive vendor changes, approvals, and payment release remain with authorized personnel.'],
  ['What should we bring to a consultation?', 'Bring a non-sensitive example of the queue, its current owner, source systems, approximate volume, completion standard, common exceptions, and the people who retain decisions.']
];

export default function ServicesPage() {
  return <main data-work-design="accountspayablemanager" id="main-content" tabIndex={-1} className="services-index">
    <header className="art-hero">
      <div className="art-copy"><p className="eyebrow">Accounts payable support services</p><h1>One service system. Six controlled queues.</h1><p>Build focused remote support around invoice records, matching evidence, vendor data, approvals, payment preparation, and operational reporting. Preparation moves forward; every financial decision stays with your authorized team.</p><Link className="button primary" href="/contact-us">Map your first workflow</Link></div>
      <figure className="art-photo">
        <Image src="/brand-studio/services.webp" alt="A receiving clerk checking shipment documentation" width={1344} height={768} priority sizes="(max-width: 760px) 100vw, 55vw" />
      </figure>
    </header>
    <WorkSample directory />
    <section className="content-wrap service-system-intro"><div className="section-heading"><h2>Choose the queue that needs clearer preparation.</h2><p>Each route below names a distinct operational purpose, the work a specialist can prepare, and the destination where your team can review the full scope, controls, scenarios, and FAQs.</p></div><div className="handoff-ledger" aria-label="Service system handoff model"><span>Approved source</span><span>Specialist preparation</span><span>Review-ready evidence</span><span>Accountable decision</span></div><div className="service-directory">{site.services.map((service) => <Link className="service-row" href={`/services/${service.slug}`} key={service.slug}><span className="service-icon" aria-hidden="true"><ServiceRoleIcon slug={service.slug} /></span><div><h3>{service.name}</h3><p>{service.short}</p><ul>{service.tasks.map((task) => <li key={task}>{task}</li>)}</ul></div><span className="text-link">Open the full role <ArrowIcon /></span></Link>)}</div></section>
    <section className="section services-guidance"><div><p className="eyebrow">Role design</p><h2>Start with an accountable handoff, not a broad job title.</h2></div><ol className="guidance-list" aria-label="Role design steps"><li><span className="guidance-icon"><ServiceIcon name="invoice" /></span><div><h3>Name the queue</h3><p>Choose recurring work with a visible source, current owner, and practical completion standard.</p></div></li><li><span className="guidance-icon"><ServiceIcon name="approval" /></span><div><h3>Protect decision rights</h3><p>Separate preparation and coordination from accounting judgment, vendor-sensitive changes, approval, and payment release.</p></div></li><li><span className="guidance-icon"><ServiceIcon name="match" /></span><div><h3>Define the evidence</h3><p>State what a reviewer needs to confirm the work and understand any exception.</p></div></li><li><span className="guidance-icon"><ServiceIcon name="report" /></span><div><h3>Review before expanding</h3><p>Test one controlled population, sample completed records, then improve the checklist before adding scope.</p></div></li></ol></section>
    <section className="section service-boundary"><div><p className="eyebrow">A practical boundary</p><h2>What support does and does not own</h2></div><div className="service-columns"><div><h3>Support can prepare</h3><ul><li>Approved source and queue records</li><li>Completeness and exception checks</li><li>Status, ownership, and routing updates</li><li>Review-ready summaries and evidence</li></ul></div><div><h3>Your team decides</h3><ul><li>Accounting and tax treatment</li><li>Vendor-sensitive changes</li><li>Invoice and exception approval</li><li>Payment creation, authorization, and release</li></ul></div></div></section>
    <section className="section decision-support"><div><h2>A practical way to choose a starting service</h2><p>Follow the first unresolved handoff rather than the broadest job description.</p></div><ul className="decision-options"><li><span className="decision-option-icon"><ServiceIcon name="invoice" /></span><div><strong>Records arrive without a consistent queue?</strong><span>Start with invoice intake.</span></div></li><li><span className="decision-option-icon"><ServiceIcon name="match" /></span><div><strong>Purchase, receipt, and invoice evidence is hard to assemble?</strong><span>Start with three way match support.</span></div></li><li><span className="decision-option-icon"><ServiceIcon name="approval" /></span><div><strong>Ownership and follow-up are unclear?</strong><span>Start with approval routing.</span></div></li><li><span className="decision-option-icon"><ServiceIcon name="report" /></span><div><strong>Reviewers rebuild payment or reporting views?</strong><span>Start with payment preparation or AP reporting.</span></div></li></ul></section>
    <section className="content-wrap service-faq"><h2>Questions before you choose</h2>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
    <section className="inline-cta"><h2>Not sure which service should come first?</h2><p>Bring the queue that creates the most searching, status chasing, or repeated preparation. We will help define a controlled starting role.</p><Link className="button primary" href="/contact-us">Book a free consultation</Link></section>
  </main>;
}
