'use client'

import Script from 'next/script'
import { useEffect } from 'react'

const idMeasurement = 'G-T1GWRYB3MQ'

declare global {
  interface Window {
    gtag?: (
      command: 'event',
      name: 'contact_cta_click' | 'generate_lead',
    ) => void
  }
}

export const trackLpEvent = (name: 'contact_cta_click' | 'generate_lead') => {
  window.gtag?.('event', name)
}

export const _Analytics = () => {
  useEffect(() => {
    document.addEventListener('click', __onContactClick, true)

    return () => {
      document.removeEventListener('click', __onContactClick, true)
    }
  }, [])

  return (
    <>
      <Script id="lp-ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.gtag = function () { window.dataLayer.push(arguments); };
          window.gtag('js', new Date());
          window.gtag('config', '${idMeasurement}');
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${idMeasurement}`}
        strategy="afterInteractive"
      />
    </>
  )
}

const __onContactClick = (event: MouseEvent) => {
  if (
    event.target instanceof Element &&
    event.target.closest('a[href="#contact"], a[href="/solar-battery#contact"]')
  ) {
    trackLpEvent('contact_cta_click')
  }
}
