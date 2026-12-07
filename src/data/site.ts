// Single source of truth for business details shown across the site.
// Edit here; every page reads from this file.

export const site = {
  name: 'DhanVriksha Financial Services LLP',
  shortName: 'DhanVriksha',
  tagline: 'Growing Wealth. Securing Futures.',
  phones: ['+91 98608 89996', '+91 98234 56722'],
  phoneLinks: ['+919860889996', '+919823456722'],
  // Number used for the WhatsApp button (country code + number, digits only).
  whatsapp: '919860889996',
  email: 'inquiries@dhanvriksha.com',
  address: {
    line1: 'Shop No. G9, Kamla Residency',
    line2: 'Sant Tukaram Hospital Square',
    city: 'Akola',
    state: 'Maharashtra',
    country: 'India',
  },
  mapQuery: 'Kamla Residency, Sant Tukaram Hospital Square, Akola, Maharashtra',
  // Office hours: leave empty until confirmed; the site hides them when empty.
  hours: [] as { days: string; time: string }[],
  // Registrations (e.g. AMFI ARN, IRDAI licence). Shown in the footer and on
  // the relevant service pages only when filled in. Never put unverified numbers here.
  registrations: [] as { label: string; value: string }[],
}

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state}, ${site.address.country}`

export const whatsappLink = (text = 'Hello DhanVriksha, I would like to know more about your services.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

export const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`
