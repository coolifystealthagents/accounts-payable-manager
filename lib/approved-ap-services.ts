import approved from './approved-ap-services.json';

type ApprovedAPService = {
  title: string;
  group: string;
  topics: string[];
  inputs: string;
  example: string;
  deliverables: string;
  owner: string;
  question: string;
  answer: string;
  image: string;
  alt: string;
  editorial?: {
    heading?: string;
    intro?: string;
    reviewExample?: { heading: string; paragraphs: string[] };
    sections: { heading: string; paragraphs: string[] }[];
    questions: { question: string; answer: string }[];
  };
};

export const approvedAPServices: Record<string, ApprovedAPService> = approved;

export const approvedAPGroups = [
  { id: 'invoice', label: 'Invoice processing', related: 'invoice-intake' },
  { id: 'vendors', label: 'Vendor records and communication', related: 'vendor-record-upkeep' },
  { id: 'payments', label: 'Payment operations', related: 'payment-run-preparation' },
  { id: 'reconciliation', label: 'Reconciliation and close', related: 'ap-reporting-support' },
  { id: 'volume', label: 'Capacity and process documentation', related: 'approval-routing' }
];

export type { ApprovedAPService };
