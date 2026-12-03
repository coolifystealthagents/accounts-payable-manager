import Link from 'next/link';
import { site } from '@/lib/site';

const needs: Record<string, string> = {
  "invoice-intake": "Log an incoming invoice",
  "three-way-match-support": "Check order and receipt quantities",
  "vendor-record-upkeep": "Maintain vendor records",
  "approval-routing": "Route a bill to its approver",
  "payment-run-preparation": "Prepare the payment packet",
  "ap-reporting-support": "Report queue status"
};

export function WorkSample({ directory = false }: { directory?: boolean }) {
  if (directory) return (
    <nav className="scope-index" aria-label="Service directory shortcuts">
      <h2>Choose the payable control that needs support.</h2>
      <ul>{site.services.map(role => <li key={role.slug}><Link href={`/services/${role.slug}`}><div><small>{needs[role.slug]}</small>{role.name}</div><span aria-hidden="true"> ↗</span></Link></li>)}</ul>
    </nav>
  );
  return (
    <section className="work-sample" aria-label="Illustrative workflow">
      <div><small>Invoice controls · Example</small><h2>Where an invoice pauses</h2><p>A three-way match gives the approver a clear record when an invoice differs from the delivery.</p></div>
      <div className="match"><small>Three-way match · Example</small><ul><li><span>Purchase order</span><b>24 units</b></li><li><span>Receiving record</span><b>22 units</b></li><li><span>Supplier invoice</span><b>24 units</b></li></ul><aside>Hold for review · 2 units outstanding</aside></div>
    </section>
  );
}
