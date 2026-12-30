type TocItem = { id: string; label: string };

export function MobileToc({ items }: { items: TocItem[] }) {
  return (
    <details className="mobile-toc" aria-label="Article contents">
      <summary className="mobile-toc-toggle">
        <span>On this page</span>
        <span className="mobile-toc-state" aria-hidden="true">
          <span className="mobile-toc-open">Open</span>
          <span className="mobile-toc-close">Close</span>
        </span>
      </summary>
      <nav id="mobile-toc-list" aria-label="Table of contents">
        {items.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
      </nav>
    </details>
  );
}
