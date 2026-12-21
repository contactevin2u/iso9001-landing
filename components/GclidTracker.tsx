'use client'

import { useEffect } from 'react'
import { captureClickIds } from '@/lib/beacon'
import { reportContact } from '@/lib/analytics'

/** Stores gclid/gbraid/wbraid from the landing URL for the Chatbaby beacon. */
export default function GclidTracker() {
  useEffect(() => {
    captureClickIds()
    // Include telephone links in server-rendered pages and the shared footer.
    function onPhoneClick(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a[href^="tel:"]')) {
        reportContact('phone')
      }
    }
    document.addEventListener('click', onPhoneClick, true)
    return () => document.removeEventListener('click', onPhoneClick, true)
  }, [])
  return null
}
