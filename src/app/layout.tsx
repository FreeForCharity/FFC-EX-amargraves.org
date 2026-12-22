import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://amargraves.org'),
  title: 'Amar Graves',
  description: 'The personal page for Amar Graves. Under development.',
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://amargraves.org/',
    siteName: 'Amar Graves',
    title: 'Amar Graves',
    description: 'The personal page for Amar Graves. Under development.',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon.svg', type: 'image/svg+xml' }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        {children}
        <footer
          style={{
            background: '#0b1220',
            color: '#d5dbe6',
            fontSize: '14px',
            lineHeight: 1.6,
            padding: '14px 12px',
            textAlign: 'center',
          }}
        >
          Supported by{' '}
          <a
            href="https://freeforcharity.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'inherit', textDecoration: 'underline' }}
          >
            Free For Charity
          </a>
          {' | '}
          <a
            href="https://github.com/FreeForCharity/FFC-EX-amargraves.org#manage-this-site"
            rel="noopener"
            style={{ color: 'inherit', textDecoration: 'underline' }}
          >
            Manage this site
          </a>
        </footer>
      </body>
    </html>
  )
}
