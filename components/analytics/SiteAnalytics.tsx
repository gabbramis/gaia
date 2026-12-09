'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { FacebookPixel } from './FacebookPixel';

export function SiteAnalytics() {
  const pathname = usePathname();
  if (pathname === '/access') return null;

  return (
    <>
      <Script id="gaia-google-analytics" src="https://www.googletagmanager.com/gtag/js?id=G-CW45R8E3FG" strategy="lazyOnload" />
      <Script id="gaia-google-analytics-init" strategy="lazyOnload">
        {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-CW45R8E3FG');`}
      </Script>
      <FacebookPixel />
    </>
  );
}
