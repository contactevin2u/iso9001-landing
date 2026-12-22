import Script from 'next/script'
import StructuredData from '@/components/StructuredData'
import GclidTracker from '@/components/GclidTracker'
import { GA4_ID } from '@/lib/analytics'
import { langTag, type Locale } from '@/lib/i18n/config'
import { plexSans, sourceSerif } from '@/lib/fonts'

/** The <html> and <body> every page shares, in the page's own language. */
export default function RootDocument({
  locale,
  children,
}: {
  locale: Locale
  children: React.ReactNode
}) {
  return (
    <html lang={langTag[locale]} className={`${plexSans.variable} ${sourceSerif.variable}`}>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-795120559"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA4_ID}');
            // Route Ads events individually. A broad Ads config also starts hospital-bed GA4.
            gtag('event', 'page_view', { send_to: 'AW-795120559' });
          `}
        </Script>
      </head>
      <body className={`${plexSans.className} bg-white text-gray-900`}>
        <StructuredData />
        <GclidTracker />
        {children}
      </body>
    </html>
  )
}
