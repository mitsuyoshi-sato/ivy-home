'use client'

import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { useEffect, useState } from 'react'

const idMeasurement = 'G-T1GWRYB3MQ'
const idClarity = 'zwdrkhtq9z'
const hostnameProduction = 'www.ivyho.me'
const eventsBySection = {
  works: 'lp_works_view',
  faq: 'lp_faq_view',
  contact: 'lp_contact_view',
} as const

type LpEvent =
  | 'contact_cta_click'
  | 'generate_lead'
  | (typeof eventsBySection)[keyof typeof eventsBySection]

declare global {
  interface Window {
    gtag?: (command: 'event', name: LpEvent) => void
  }
}

export const trackLpEvent = (name: LpEvent) => {
  window.gtag?.('event', name)
}

export const _Analytics = () => {
  const pathname = usePathname()
  const [stateClarityEnabled, setClarityEnabled] = useState(false)
  const [stateReady, setReady] = useState(false)

  useEffect(() => {
    setClarityEnabled(
      window.location.hostname === hostnameProduction &&
        pathname === '/solar-battery',
    )
  }, [pathname])

  useEffect(() => {
    document.addEventListener('click', __onContactClick, true)

    return () => {
      document.removeEventListener('click', __onContactClick, true)
    }
  }, [])

  useEffect(() => {
    if (
      stateReady &&
      pathname === '/solar-battery' &&
      typeof IntersectionObserver !== 'undefined'
    ) {
      return __observeSectionViews()
    }
  }, [pathname, stateReady])

  return (
    <>
      <Script
        id="lp-ga4-init"
        onReady={() => setReady(true)}
        strategy="afterInteractive"
      >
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
      {stateClarityEnabled && (
        <Script id="lp-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${idClarity}");
          `}
        </Script>
      )}
    </>
  )
}

const __observeSectionViews = () => {
  const eventsPending = new Map<Element, LpEvent>()
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const event = eventsPending.get(e.target)

      if (e.isIntersecting && event) {
        eventsPending.delete(e.target)
        observer.unobserve(e.target)
        trackLpEvent(event)
      }
    })
  })

  Object.entries(eventsBySection).forEach(([id, event]) => {
    const el = document.getElementById(id)

    if (el) {
      eventsPending.set(el, event)
      observer.observe(el)
    }
  })

  return () => {
    observer.disconnect()
    eventsPending.clear()
  }
}

const __onContactClick = (event: MouseEvent) => {
  if (
    event.target instanceof Element &&
    event.target.closest(
      'a[href="#contact"], a[href="/solar-battery#contact"], a[href="/solar-battery?area=shikoku#contact"]',
    )
  ) {
    trackLpEvent('contact_cta_click')
  }
}
