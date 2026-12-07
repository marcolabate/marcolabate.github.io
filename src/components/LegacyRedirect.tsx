import Link from 'next/link';

export function LegacyRedirect({ to }: { to: string }) {
  return (
    <main
      className="shell"
      style={{
        minHeight: '100dvh',
        display: 'grid',
        placeItems: 'center',
        paddingBlock: '4rem',
      }}
    >
      <div style={{ maxWidth: '30rem' }}>
        <meta httpEquiv="refresh" content={`0;url=${to}`} />
        <script dangerouslySetInnerHTML={{ __html: `window.location.replace(${JSON.stringify(to)});` }} />
        <h1 style={{ fontSize: 'var(--text-heading)', fontWeight: 700 }}>Redirecting</h1>
        <p className="prose-stack" style={{ marginTop: '0.85rem' }}>
          This page has moved to a new URL.
        </p>
        <Link href={to} className="text-action focus-ring" style={{ marginTop: '1rem' }}>
          Continue to {to}
        </Link>
      </div>
    </main>
  );
}
