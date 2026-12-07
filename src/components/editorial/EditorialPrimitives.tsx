import { ArrowLeft, ArrowUpRight, Download } from 'lucide-react';
import { publicCvPath, publicCvDownloadName } from '@/lib/site';

export function PageLead({
  title,
  backHref,
  backLabel,
  children,
}: {
  title: string;
  backHref?: string;
  backLabel?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="page-lead">
      <div className="shell">
        {backHref && backLabel && (
          <a href={backHref} className="text-action-muted focus-ring" style={{ marginBottom: '1rem' }}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{backLabel}</span>
          </a>
        )}
        <h1>{title}</h1>
        {children && <div className="page-lead-body">{children}</div>}
      </div>
    </header>
  );
}

export function MetadataStrip({ items }: { items: ReadonlyArray<{ label: string; value: string }> }) {
  return (
    <dl className="meta-strip">
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd className="tabular">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function EditorialTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: ReadonlyArray<string>;
  rows: ReadonlyArray<ReadonlyArray<string>>;
}) {
  return (
    <div className="table-scroll">
      <table className="editorial-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={`${caption}-${rowIndex}`}>
              {row.map((cell, cellIndex) => (
                <td key={`${rowIndex}-${cellIndex}`} className={cellIndex === 0 ? 'tabular' : undefined}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function StepSequence({ steps }: { steps: ReadonlyArray<string> }) {
  return (
    <ol className="step-sequence">
      {steps.map((step, index) => (
        <li key={step}>
          <span className="step-sequence-num">Step {index + 1}</span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}

export function ClosingBand({
  heading = 'Looking for a QA analyst who stays close to the build?',
  summary = 'Based in Italy, collaborating remotely with international game studios and software engineering teams.',
}: {
  heading?: string;
  summary?: string;
}) {
  return (
    <section className="page-section-alt" aria-labelledby="closing-band-heading">
      <div
        className="shell"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 20rem), 1fr))',
          gap: '2rem 3rem',
          alignItems: 'end',
        }}
      >
        <div>
          <h2 id="closing-band-heading" className="section-heading">
            {heading}
          </h2>
          <p className="prose-stack" style={{ marginTop: '1rem' }}>
            {summary}
          </p>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '1rem 1.75rem',
            justifyContent: 'flex-start',
          }}
        >
          <a href="/contact/" className="cta-primary focus-ring">
            <span>Get in touch</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href={publicCvPath} download={publicCvDownloadName} className="text-action-muted focus-ring">
            <Download size={16} aria-hidden="true" />
            <span>Download CV (PDF)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
