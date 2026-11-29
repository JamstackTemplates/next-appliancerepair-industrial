import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/alumni-sans';
import '@fontsource/damion';
import '@fontsource-variable/sofia-sans';
import '@fontsource/b612-mono/400.css';
import '@fontsource/b612-mono/700.css';
import { ThemeProvider } from 'jamstacks';
import { ThemeScript } from 'jamstacks/server';
import { SiteHeader } from '../components/site-header';
import { SiteFooter } from '../components/site-footer';
import { businessDescription, businessName } from '../content/business';
import { site } from '../lib/site';
import './tailwind.input.css';

export const metadata: Metadata = {
  title: { default: businessName, template: `%s — ${businessName}` },
  description: businessDescription,
  ...(site.url ? { metadataBase: new URL(`${site.url}/`) } : {}),
  openGraph: {
    type: 'website',
    siteName: businessName,
    title: businessName,
    description: businessDescription,
    images: [
      {
        url: '/hero-light.webp',
        width: 1200,
        height: 896,
        alt: 'Illustration of an appliance repair workbench',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/hero-light.webp'],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
