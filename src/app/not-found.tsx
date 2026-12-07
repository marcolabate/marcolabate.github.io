import Link from 'next/link';

export default function NotFound() {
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
      <div style={{ maxWidth: '34rem' }}>
        <h1 style={{ fontSize: 'var(--text-heading)', fontWeight: 700, lineHeight: 1.05 }}>
          Page not found.
        </h1>
        <p className="prose-stack" style={{ marginTop: '1rem' }}>
          The requested portfolio route does not exist or has moved.
        </p>
        <div style={{ marginTop: '1.75rem' }}>
          <Link href="/" className="cta-primary focus-ring">
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
