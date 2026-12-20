// =============================================================
//  ROVRA CYPRUS — SITE CONFIGURATION
//  Edit the values below to update contact details site-wide.
//  (Phone / WhatsApp / email appear here ONCE — change once, done.)
// =============================================================

export const config = {
  brand: 'ROVRA',
  region: 'Cyprus',
  legalName: 'ROVRA Cyprus',
  company: 'Altifil Holdings Ltd', // registered company behind the site
  regNo: 'HE495984',
  vatNo: '60428421D',
  registeredOffice: 'Panagioti Christodoulou 12, 5510 Avgorou, Cyprus',
  tagline: 'Precision. Power. Performance.',
  role: 'Official Exclusive Distributor in Cyprus',

  // --- Contact details --------------------------------------
  // WhatsApp number in FULL INTERNATIONAL format, digits only
  // (country code + number, no "+", no spaces). Cyprus = 357.
  whatsappNumber: '35795742890',
  // Display version of the phone number (shown to visitors).
  phoneDisplay: '+357 95 742 890',
  // tel: link version (digits and + only).
  phoneTel: '+35795742890',

  email: 'contact@rovra.cy',
  city: 'Panepistimiou 20, Aglantzia 2109, Nicosia, Cyprus',
  hours: 'Phone and WhatsApp, at reasonable hours',

  // Prefilled message used when a visitor taps a WhatsApp button.
  whatsappDefaultMessage:
    "Hello ROVRA Cyprus, I'm a professional and I'd like to check availability and price for:",
} as const

// Build a wa.me link with an optional product-specific message.
export function waLink(productName?: string): string {
  const base = config.whatsappDefaultMessage
  const text = productName ? `${base} ${productName}` : base
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export function telLink(): string {
  return `tel:${config.phoneTel}`
}
