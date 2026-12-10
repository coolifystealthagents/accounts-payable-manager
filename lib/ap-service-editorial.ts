type ServiceEditorial = {
  title: string;
  description: string;
  handoff: string;
  paragraphs: [string, string];
  next: string;
  related: string[];
};

export const apServiceEditorial: Record<string, ServiceEditorial> = {
  'invoice-intake': {
    title: 'Outsourced invoice intake',
    description: 'Capture invoices from email, portals and approved scans. Give AP reviewers a numbered queue, source records and traceable duplicate flags.',
    handoff: 'The intake record your AP lead receives',
    paragraphs: [
      'The capture log records the supplier, invoice reference, entity, receipt time and original channel. A billing address or PO reference may suggest the owning entity. The record remains in the exception queue until an authorized owner verifies an ambiguous assignment.',
      'Record the first accepted submission and flag later copies, including invoices that arrive through both the supplier portal and shared inbox. Send a handoff by queue owner with complete items, possible duplicates and the outstanding source needed for each held item.'
    ],
    next: 'Review an invoice intake queue',
    related: ['three-way-match-support', 'vendor-record-upkeep', 'approval-routing']
  },
  'three-way-match-support': {
    title: 'Three-way match support',
    description: 'Compare invoice lines against purchase orders and receipts. Route quantity, unit, price and missing-receipt exceptions with their source evidence.',
    handoff: 'A line-level match packet for the buyer',
    paragraphs: [
      'Show ordered, received and billed quantity on the same line, with the unit of measure and purchase order revision. Keep freight, tax and pricing variances distinct so the next owner can see which record needs attention.',
      'If two partial receipts share one purchase order, identify which quantities were already invoiced and attach the receipt references supporting the current bill. Send a missing receipt to receiving and a price variance to the buyer, with the client’s tolerance rule and the exception age.'
    ],
    next: 'Review your matching exceptions',
    related: ['invoice-intake', 'approval-routing', 'payment-run-preparation']
  },
  'vendor-record-upkeep': {
    title: 'Vendor master file maintenance',
    description: 'Review supplier records, flag duplicates and prepare approved changes with a field-level audit trail for the vendor data owner.',
    handoff: 'A field-by-field change record',
    paragraphs: [
      'Review legal name, supplier identifier, business unit and active status before proposing an update. Save the current value, requested value and source reference with the request. When two records look alike, mark them as a potential duplicate and include the open invoice implications.',
      'Deliver routine contact updates and sensitive requests in distinct queues. The vendor master owner reviews sensitive changes through an independently verified channel and records the decision. Leave existing records in place until that owner authorizes a change or merge.'
    ],
    next: 'Review your vendor change queue',
    related: ['invoice-intake', 'payment-run-preparation', 'ap-reporting-support']
  },
  'approval-routing': {
    title: 'Invoice approval routing',
    description: 'Assign invoices using the approved owner matrix. Track review status, delegated approvals and exceptions through to the accountable owner.',
    handoff: 'A review queue with the next owner named',
    paragraphs: [
      'Start with the entity, cost centre and approval thresholds specified by finance. Show the approval rule applied, supporting receipt or matching record, due date and current owner on each routed item.',
      'An absent approver only changes the route when a documented delegation covers that invoice. If the route remains unclear, keep the item visible as a hold and send the proposed owner, invoice context and missing instruction to the AP process owner.'
    ],
    next: 'Review your approval queue',
    related: ['three-way-match-support', 'payment-run-preparation', 'ap-reporting-support']
  },
  'payment-run-preparation': {
    title: 'Payment run preparation',
    description: 'Build a reviewable list of eligible invoices, holds and exceptions for the finance team that authorizes and releases payments.',
    handoff: 'A cut-off packet for treasury review',
    paragraphs: [
      'Agree the entities, currency groupings, payment date and cut-off with the paying team. The proposed run records eligible items and separately lists holds, incomplete approvals and exceptions, with a source reference for each entry.',
      'If an invoice becomes eligible after the agreed cut-off, preserve the original snapshot and give treasury a dated change list. Treasury accepts or rejects the change, reconciles the final population to the payment system and retains authority for release.'
    ],
    next: 'Review your payment run handoff',
    related: ['approval-routing', 'vendor-record-upkeep', 'ap-reporting-support']
  },
  'ap-reporting-support': {
    title: 'Accounts payable reporting',
    description: 'Prepare AP aging, open invoice, payment status and exception reports from approved source data with consistent definitions and review notes.',
    handoff: 'A review packet the controller can reproduce',
    paragraphs: [
      'Match the cut-off and population across the aging, open invoice and exception views. Record who provided each export and its refresh time. Label differences between pending, approved, held and paid items so the same invoice does not quietly inflate multiple totals.',
      'When an export is stale or a subsidiary extract is unavailable, flag the affected totals and record what finance needs to reconcile. Send the summary and the exceptions register together so reviewers can trace an aging movement back to the specific invoices responsible.'
    ],
    next: 'Review your AP reporting process',
    related: ['payment-run-preparation', 'approval-routing', 'invoice-intake']
  }
};
