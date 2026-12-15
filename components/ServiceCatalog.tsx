import Link from 'next/link';
import { site } from '@/lib/site';

type Service = (typeof site.services)[number];
type Example = [string, string, string, string];

const examples: Record<string, Example> = {
  "invoice-intake": [
    "An invoice arrives without a PO",
    "A supplier emails a bill with no purchase-order reference.",
    "Log receipt, check for duplicates and route the missing reference to purchasing.",
    "Purchasing confirms the order before matching."
  ],
  "three-way-match-support": [
    "The receipt is short",
    "A supplier bills for ten units while receiving records eight.",
    "Attach the order, invoice and receipt and isolate the two-unit variance.",
    "The buyer resolves the discrepancy before release."
  ],
  "vendor-record-upkeep": [
    "A supplier requests new bank details",
    "A change request arrives from an unfamiliar email address.",
    "Preserve the original request and prepare the verification record.",
    "The authorized vendor owner independently verifies the change."
  ],
  "approval-routing": [
    "An approver is away",
    "A due invoice sits in an absent manager’s queue.",
    "Identify the documented delegate and prepare the approval packet with its due date.",
    "The delegated approver makes the decision."
  ],
  "payment-run-preparation": [
    "A due bill is still on hold",
    "A payment proposal includes an invoice with an unresolved receipt variance.",
    "Separate the held bill and prepare the eligible items with supporting references.",
    "Treasury authorizes the final payment run."
  ],
  "ap-reporting-support": [
    "A backlog appears at close",
    "Month-end intake rises while approved invoices remain steady.",
    "Separate unentered, disputed and approved items with an owner for each exception.",
    "The AP lead chooses where to assign capacity."
  ]
};

export function ServiceExample({ slug, assignment = examples[slug] }: { slug: string; assignment?: Example }) {
  const [title, ...steps] = assignment;
  const labels = ["Queue item", "Control evidence", "Authorized owner"];
  return (
    <section className="field-example" aria-label="Illustrative service assignment">
      <div><small>Example assignment</small><h2>{title}</h2></div>
      <dl>{steps.map((step, i) => <div key={labels[i]}><dt>{labels[i]}</dt><dd>{step}</dd></div>)}</dl>
    </section>
  );
}

function Entry({ service, directory, note }: { service: Service; directory: boolean; note?: string }) {
  return (
    <Link className="studio-entry" href={`/services/${service.slug}`}>
      <img loading="lazy" decoding="async" src={`/service-studio/${service.slug}.webp`} width="640" height="360" alt="" />
      <div className="studio-copy"><h3>{service.name}</h3><p>{service.short}</p>
        {directory && <p className="studio-output"><b>Example assignment</b>{examples[service.slug][0]}</p>}
        {note && <p>{note}</p>}
        <span className="studio-link">Review checkpoint <span aria-hidden="true">→</span></span>
      </div>
    </Link>
  );
}

export function ServiceCatalog({ directory = false, notes }: { directory?: boolean; notes?: Record<string, string> }) {
  const groups = ["Receive and match", "Verify and route", "Prepare and report"];
  const entry = (service: Service) => <Entry key={service.slug} service={service} directory={directory} note={notes?.[service.slug]} />;
  return (
    <section className="studio-catalog approval" id="service-directory" aria-label="Service catalog">
      <header><h2>From invoice receipt to payment review</h2><p>Locate the checkpoint where a supplier bill, a missing receipt or a delayed approval needs attention.</p></header>
      <div className="approval-route">{groups.map((group, i) => <section key={group}><h4>{group}</h4><div>{site.services.slice(i * 2, i * 2 + 2).map(entry)}</div></section>)}</div>
    </section>
  );
}

export function SelectionGuide() {
  return (
    <section className="selection-guide">
      <header><h2>Identify the hold before moving the invoice</h2><p>Take one bill that missed a payment run. Trace its stop point to the missing evidence or decision.</p></header>
      <div><h3>Evidence is missing</h3><p>A missing purchase order, receipt or supplier reference belongs in intake or matching. Record the discrepancy before sending an approval request.</p></div>
      <div><h3>Evidence is complete</h3><p>Check the approval owner and delegation rules. Only an approved bill should move into a proposed payment packet.</p></div>
    </section>
  );
}
