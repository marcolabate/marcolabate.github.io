import type { Metadata } from 'next';
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { certifications } from '@/data/certifications';
import { siteUrl, siteName, siteTitle, metaDescription, defaultOgImage, ogImageAlt } from '@/lib/site';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: '%s | Marco Labate' },
  description: metaDescription,
  alternates: { canonical: '/' },
  openGraph: {
    title: siteTitle,
    description: metaDescription,
    url: '/',
    siteName,
    type: 'website',
    images: [{ url: defaultOgImage, width: 1200, height: 630, type: 'image/png', alt: ogImageAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: metaDescription,
    images: [{ url: defaultOgImage, alt: ogImageAlt }],
  },
};

// Synchronizes theme preference with <meta name="color-scheme"> and data-theme
// before paint so light-dark() resolves with zero flash (modern-web-guidance).
const themeScript = `(() => {
  try {
    const saved = localStorage.getItem('theme');
    const theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute('content', theme);
  } catch {
    document.documentElement.dataset.theme = 'dark';
  }
})();`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: siteName, alternateName: siteTitle, url: siteUrl },
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Marco Labate',
      jobTitle: 'Senior Game QA / DevQA Analyst',
      url: siteUrl,
      sameAs: ['https://www.linkedin.com/in/marco-labate/'],
      address: { '@type': 'PostalAddress', addressCountry: 'IT' },
      knowsLanguage: ['it', 'en'],
      knowsAbout: [
        'Game QA',
        'Embedded DevQA',
        'Regression testing',
        'Exploratory testing',
        'UAT',
        'SQL data validation',
        'Playtesting',
      ],
      worksFor: [
        { '@type': 'Organization', name: 'DAQA' },
        { '@type': 'Organization', name: 'Kosmoy' },
        { '@type': 'Organization', name: 'TXT Group' },
      ],
      hasCredential: certifications.map((certification) => ({
        '@type': 'EducationalOccupationalCredential',
        name: certification.title,
        description: certification.description,
        credentialCategory: 'Professional certification',
        dateCreated: certification.issuedDate,
        recognizedBy: { '@type': 'Organization', name: certification.issuer },
        ...(certification.credentialId ? { identifier: certification.credentialId } : {}),
        ...(certification.credentialUrl ? { url: certification.credentialUrl } : {}),
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${jakarta.variable}`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="dark" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
