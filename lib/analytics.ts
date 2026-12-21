export const GA4_ID = 'G-CZ31QYXLKK'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/** Contact intent only. Never pass a WhatsApp URL, form data or chat reference. */
export function reportContact(method: 'whatsapp' | 'phone'): void {
  try {
    window.gtag?.('event', method === 'whatsapp' ? 'whatsapp_lead' : 'phone_lead', {
      send_to: GA4_ID,
      contact_method: method,
      page_path: window.location.pathname,
    })
  } catch {
    // Contact links must work even with analytics blocked.
  }
}
