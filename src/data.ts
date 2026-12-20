// Product catalogue for ROVRA Cyprus.
// No prices are stored here by design — this is a B2B availability catalogue.
// Professionals request stock & trade terms via WhatsApp / phone.

export type CategoryId =
  | 'clippers'
  | 'trimmers'
  | 'shavers'
  | 'dryers'
  | 'scissors'
  | 'capes'
  | 'blades'
  | 'accessories'

export interface Category {
  id: CategoryId
  name: string
  blurb: string
  image: string
}

export interface SpecRow {
  label: string
  value: string
}

export interface Product {
  id: string
  name: string
  category: CategoryId
  spec: string
  description: string
  highlights: string[]
  specs?: SpecRow[]
  tags: string[]
  image: string
  images: string[]
}

const img = (name: string) => `/img/products/${name}`
const galleryFiles: Record<string, string[]> = {
  'clippers-elite': ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'],
  'clippers-impact': ['1.jpg', '2.jpg', '3.jpg', '4.jpg'],
  'clippers-pulse': ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'],
  'clippers-supercut': ['1.jpg', '2.png', '3.png', '4.jpg', '5.png'],
  'clippers-voron': ['1.jpg', '2.jpg', '3.jpg', '4.jpg'],
  'clippers-xclip': ['1.jpg', '2.jpg', '3.jpg', '4.jpg'],
  'trimmers-elite': ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'],
  'trimmers-impact': ['1.jpg', '2.jpg', '3.jpg', '4.jpg'],
  'trimmers-pulse': ['1.jpg', '2.jpg', '3.jpg', '4.jpg'],
  'trimmers-supercut': ['1.jpg', '2.jpg', '3.jpg', '4.jpg'],
  'trimmers-voron': ['1.jpg', '2.jpg', '3.jpg', '4.jpg'],
  'trimmers-xtrim': ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'],
  'shavers-pulse-single': ['1.png', '2.jpg'],
  'shavers-pulse-triple': ['1.png', '2.jpg', '3.jpeg'],
  'shavers-xshave': ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'],
  'dryers-horus': ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'],
  'dryers-intense': ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'],
}

function gallery(id: string, cover: string): string[] {
  const files = galleryFiles[id]
  if (!files) return [cover]
  return files.map((f) => `/img/gallery/${id}/${f}`)
}

export const categories: Category[] = [
  { id: 'clippers', name: 'Clippers', blurb: 'High-torque cordless clippers built for all-day fades.', image: img('clippers-elite.jpg') },
  { id: 'trimmers', name: 'Trimmers', blurb: 'Zero-gapped detail trimmers for crisp lines and edges.', image: img('trimmers-elite.jpg') },
  { id: 'shavers', name: 'Shavers', blurb: 'Foil & single-blade shavers for a smooth, close finish.', image: img('shavers-xshave.jpg') },
  { id: 'dryers', name: 'Hair Dryers', blurb: 'Powerful high-speed dryers built for the chair.', image: img('dryers-horus.jpg') },
  { id: 'scissors', name: 'Scissors', blurb: 'Barber shear sets for cutting and texturising.', image: img('scissors-student.png') },
  { id: 'capes', name: 'Barber Capes', blurb: 'Durable, stain-resistant capes in multiple finishes.', image: img('capes-black.jpg') },
  { id: 'blades', name: 'Blades & Razors', blurb: 'Replacement blades, half blades and straight razors.', image: img('razors-gold.png') },
  { id: 'accessories', name: 'Accessories', blurb: 'Combs, brushes, mats, cases, care kits and everyday spares.', image: img('acc-combs-brushes.jpg') },
]

export const products: Product[] = [
  // Clippers
  {
    id: 'clippers-elite',
    name: 'ROVRA Elite Clipper',
    category: 'clippers',
    spec: '10,000 RPM · Linear motor · Faper blade',
    description:
      'The linear motor holds a steady 10,000 RPM through thick hair. With a zero-gap adjustable Faper blade and about three hours per charge, it suits a full day of fades.',
    highlights: [
      'Linear motor, 10,000 RPM',
      'Faper blade with 0-gap adjustment',
      'About 3 hours of cutting per charge',
      'Charging stand',
    ],
    specs: [
      { label: 'Motor', value: 'Linear, 10,000 RPM' },
      { label: 'Blade', value: 'Faper, 0-gap adjustable' },
      { label: 'Battery life', value: 'Approx. 180 min' },
      { label: 'Charging time', value: '180 min' },
    ],
    tags: ['Cordless', 'Charging stand'],
    image: img('clippers-elite.jpg'),
    images: gallery('clippers-elite', img('clippers-elite.jpg')),
  },
  {
    id: 'clippers-impact',
    name: 'ROVRA Impact Clipper',
    category: 'clippers',
    spec: '7,500 RPM · Rotary motor · Fade blade',
    description:
      'Built for long days: the Impact runs for about four hours on a charge. A quiet rotary motor turns a Fade blade, and the LED display shows how much battery is left.',
    highlights: [
      'Rotary motor, 7,500 RPM',
      'Fade blade with 0-gap adjustment',
      'About 4 hours of cutting per charge',
      'LED battery display',
      'Quiet running',
    ],
    specs: [
      { label: 'Motor', value: 'Rotary, 7,500 RPM' },
      { label: 'Blade', value: 'Fade, 0-gap adjustable' },
      { label: 'Battery life', value: 'Approx. 240 min' },
      { label: 'Charging time', value: '240 min' },
      { label: 'Voltage', value: '100–240V, 50–60 Hz' },
    ],
    tags: ['Cordless', 'High-torque'],
    image: img('clippers-impact.jpg'),
    images: gallery('clippers-impact', img('clippers-impact.jpg')),
  },
  {
    id: 'clippers-pulse',
    name: 'ROVRA Pulse Clipper',
    category: 'clippers',
    spec: '7,200 RPM · Brushless motor · Faper blade',
    description:
      'A brushless motor and Faper blade in a comfortable body, with up to three hours of cordless cutting for everyday work.',
    highlights: [
      'Brushless motor, 7,200 RPM',
      'Faper blade with 0-gap adjustment',
      'Up to 3 hours of cutting per charge',
      'Cordless',
    ],
    specs: [
      { label: 'Motor', value: 'Brushless, 7,200 RPM' },
      { label: 'Blade', value: 'Faper, 0-gap adjustable' },
      { label: 'Battery life', value: 'Up to 180 min' },
      { label: 'Charging time', value: '150 min' },
      { label: 'Voltage', value: '100–240V, 50–60 Hz' },
    ],
    tags: ['Cordless', 'Lightweight'],
    image: img('clippers-pulse.jpg'),
    images: gallery('clippers-pulse', img('clippers-pulse.jpg')),
  },
  {
    id: 'clippers-supercut',
    name: 'ROVRA Supercut Clipper',
    category: 'clippers',
    spec: '10,000 RPM · Vector motor · Faper blade',
    description:
      'A high-speed vector motor drives the Faper blade at up to 10,000 RPM, quietly. The 5-click lever lets you step the length as you fade, and the metal lower body gives it a solid feel in the hand.',
    highlights: [
      'Vector motor, up to 10,000 RPM',
      'Faper blade, 0.3 to 1.0 mm',
      '5-click length lever',
      'Quiet running',
      'Aluminium lower body',
    ],
    specs: [
      { label: 'Motor', value: 'Vector, up to 10,000 RPM' },
      { label: 'Blade', value: 'Faper' },
      { label: 'Cutting length', value: '0.3 – 1.0 mm' },
      { label: 'Battery life', value: 'Approx. 120 min' },
      { label: 'Charging time', value: '180 min' },
      { label: 'Weight', value: '303 g' },
    ],
    tags: ['10,000 RPM', '3 colours'],
    image: img('clippers-supercut.jpg'),
    images: gallery('clippers-supercut', img('clippers-supercut.jpg')),
  },
  {
    id: 'clippers-voron',
    name: 'ROVRA Voron Clipper',
    category: 'clippers',
    spec: '13,000 RPM · Vector motor · Semi-fade blade',
    description:
      'The fastest clipper here. Its 13,000 RPM vector motor stays quiet, cuts from 0.0 mm, and comes with a spare Taper blade alongside the fitted Semi-fade.',
    highlights: [
      'Vector motor, 13,000 RPM',
      'Semi-fade blade fitted, Taper blade included',
      'Cuts from 0.0 to 1.0 mm',
      'Quiet running',
      'Metallic finish',
    ],
    specs: [
      { label: 'Motor', value: 'Vector, 13,000 RPM' },
      { label: 'Blade', value: 'Semi-fade + Taper spare' },
      { label: 'Cutting length', value: '0.0 – 1.0 mm' },
      { label: 'Battery life', value: 'Approx. 180 min' },
      { label: 'Charging time', value: '120 min' },
      { label: 'Weight', value: '302 g' },
    ],
    tags: ['Cordless', 'Compact'],
    image: img('clippers-voron.jpg'),
    images: gallery('clippers-voron', img('clippers-voron.jpg')),
  },
  {
    id: 'clippers-xclip',
    name: 'ROVRA X-Clip',
    category: 'clippers',
    spec: '7,200 RPM · Semi-fade blade · Digital display',
    description:
      'An all-rounder with a digital display. The fitted Semi-fade blade cuts cleanly, and a Fade UP+ replacement blade is included for more versatility.',
    highlights: [
      '7,200 RPM motor',
      'Semi-fade blade fitted',
      'Fade UP+ blade included',
      'Digital display',
      'About 3 hours per charge',
    ],
    specs: [
      { label: 'Motor', value: 'Rotary, 7,200 RPM' },
      { label: 'Blade', value: 'Semi-fade' },
      { label: 'Battery life', value: 'Approx. 180 min' },
      { label: 'Charging time', value: '180 min' },
    ],
    tags: ['Cordless', 'All-purpose'],
    image: img('clippers-xclip.jpg'),
    images: gallery('clippers-xclip', img('clippers-xclip.jpg')),
  },

  // Trimmers
  {
    id: 'trimmers-elite',
    name: 'ROVRA Elite Trimmer',
    category: 'trimmers',
    spec: '9,000 RPM · Linear motor · T-Wide blade',
    description:
      'A powerful linear motor and T-Wide blade for crisp line-ups. It weighs 200 g and comes with a charging stand and black and gold covers.',
    highlights: [
      'Linear motor, 9,000 RPM',
      'T-Wide blade for contours',
      'Black and gold covers included',
      'Charging stand, charger, brush and oil',
      'LED battery indicator',
    ],
    specs: [
      { label: 'Motor', value: 'Linear, 9,000 RPM' },
      { label: 'Blade', value: 'T-Wide, 0-gap' },
      { label: 'Battery life', value: 'Approx. 120 min' },
      { label: 'Charging time', value: '180 min' },
      { label: 'Weight', value: '200 g' },
    ],
    tags: ['Cordless', 'Charging dock'],
    image: img('trimmers-elite.jpg'),
    images: gallery('trimmers-elite', img('trimmers-elite.jpg')),
  },
  {
    id: 'trimmers-impact',
    name: 'ROVRA Impact Trimmer',
    category: 'trimmers',
    spec: '7,900 RPM · T-Wide blade · LED display',
    description:
      'Four hours of cordless trimming for outlines and detail work, with a T-Wide blade, an extra Fade UP blade and an LED display.',
    highlights: [
      '7,900 RPM motor',
      'T-Wide blade, plus a Fade UP blade',
      'About 4 hours per charge',
      'LED display',
      'Charging stand',
    ],
    specs: [
      { label: 'Motor', value: 'Rotary, 7,900 RPM' },
      { label: 'Blade', value: 'T-Wide, 0-gap' },
      { label: 'Battery life', value: 'Approx. 240 min' },
      { label: 'Charging time', value: '240 min' },
    ],
    tags: ['Cordless', 'High-torque'],
    image: img('trimmers-impact.jpg'),
    images: gallery('trimmers-impact', img('trimmers-impact.jpg')),
  },
  {
    id: 'trimmers-pulse',
    name: 'ROVRA Pulse Trimmer',
    category: 'trimmers',
    spec: '7,200 RPM · T-Wide blade · DLC coating',
    description:
      'A quiet, compact trimmer with a DLC-coated steel T-Wide blade for clean contours. Guards and a charging stand are in the box.',
    highlights: [
      '7,200 RPM motor',
      'DLC-coated stainless steel T-Wide blade',
      'Quiet running',
      'Charging stand, guards and Type-C cable',
    ],
    specs: [
      { label: 'Motor', value: '7,200 RPM' },
      { label: 'Blade', value: 'T-Wide, DLC coated' },
      { label: 'Battery life', value: 'Approx. 120 min' },
      { label: 'Charging time', value: '120 min' },
    ],
    tags: ['Cordless', 'Slim grip'],
    image: img('trimmers-pulse.jpg'),
    images: gallery('trimmers-pulse', img('trimmers-pulse.jpg')),
  },
  {
    id: 'trimmers-supercut',
    name: 'ROVRA Super Cut Trimmer',
    category: 'trimmers',
    spec: '8,500 RPM · Vector motor · T-Wide blade',
    description:
      'The matching trimmer to the Super Cut clipper: a quiet vector motor, a T-Wide blade for sharp outlines and a soft-touch grip.',
    highlights: [
      'Vector motor, 8,500 RPM',
      'T-Wide blade for contours',
      'LED battery indicator',
      'Soft-touch grip',
      'Quiet running',
    ],
    specs: [
      { label: 'Motor', value: 'Vector, 8,500 RPM' },
      { label: 'Blade', value: 'T-Wide' },
      { label: 'Battery life', value: 'Approx. 120 min' },
      { label: 'Charging time', value: '180 min' },
      { label: 'Voltage', value: '100–240V, 50–60 Hz' },
    ],
    tags: ['Cordless', 'Set match'],
    image: img('trimmers-supercut.jpg'),
    images: gallery('trimmers-supercut', img('trimmers-supercut.jpg')),
  },
  {
    id: 'trimmers-voron',
    name: 'ROVRA Voron Trimmer',
    category: 'trimmers',
    spec: '13,000 RPM · Vector motor · T-Wide blade',
    description:
      'A 13,000 RPM vector motor for very close detailing, down to 0.0 mm, in a 232 g body with a metallic finish.',
    highlights: [
      'Vector motor, 13,000 RPM',
      'Cuts from 0.0 to 0.1 mm',
      'Quiet running',
      'Charging stand',
    ],
    specs: [
      { label: 'Motor', value: 'Vector, 13,000 RPM' },
      { label: 'Blade', value: 'T-Wide' },
      { label: 'Cutting length', value: '0.0 – 0.1 mm' },
      { label: 'Battery life', value: 'Approx. 180 min' },
      { label: 'Charging time', value: '120 min' },
      { label: 'Weight', value: '232 g' },
    ],
    tags: ['Cordless', 'Precision tip'],
    image: img('trimmers-voron.jpg'),
    images: gallery('trimmers-voron', img('trimmers-voron.jpg')),
  },
  {
    id: 'trimmers-xtrim',
    name: 'ROVRA X-Trim',
    category: 'trimmers',
    spec: '6,500 RPM · T-Wide blade · 60 min charge',
    description:
      'A simple, quiet trimmer that is ready again after an hour on charge, with a T-Wide blade cutting from 0.0 mm.',
    highlights: [
      '6,500 RPM motor',
      'T-Wide blade, 0.0 to 0.5 mm',
      'Full charge in 60 minutes',
      'LED battery indicator',
    ],
    specs: [
      { label: 'Motor', value: 'Rotary, 6,500 RPM' },
      { label: 'Blade', value: 'T-Wide' },
      { label: 'Cutting length', value: '0.0 – 0.5 mm' },
      { label: 'Battery life', value: 'Approx. 120 min' },
      { label: 'Charging time', value: '60 min' },
    ],
    tags: ['Cordless', 'All-purpose'],
    image: img('trimmers-xtrim.jpg'),
    images: gallery('trimmers-xtrim', img('trimmers-xtrim.jpg')),
  },

  // Shavers
  {
    id: 'shavers-pulse-single',
    name: 'ROVRA Pulse Single Blade Shaver',
    category: 'shavers',
    spec: '8,000 RPM · Gold Titanium foil · Single blade',
    description:
      "The single-blade Pulse is built for close outline work rather than large-area shaving — an 8,000 RPM motor behind a Gold Titanium foil for a smooth, close pass around edges and finishing lines, running two hours per charge.",
    highlights: [
      '8,000 RPM motor with a Gold Titanium foil',
      'Single-blade head for close outline work',
      '120-minute working time, 120-minute recharge',
      'Lithium-ion battery, compact cordless body',
    ],
    specs: [
      { label: 'Motor', value: '8,000 RPM' },
      { label: 'Foil', value: 'Gold Titanium' },
      { label: 'Battery', value: 'Lithium-ion' },
      { label: 'Working time', value: '120 minutes' },
      { label: 'Charging time', value: '120 minutes' },
    ],
    tags: ['Single blade', 'Compact'],
    image: img('shavers-pulse-single.png'),
    images: gallery('shavers-pulse-single', img('shavers-pulse-single.png')),
  },
  {
    id: 'shavers-pulse-triple',
    name: 'ROVRA Pulse Triple Blade Shaver',
    category: 'shavers',
    spec: '8,000 RPM · Gold Titanium foil · Triple blade',
    description:
      "The same 8,000 RPM motor and Gold Titanium foil as the single-blade Pulse, built into a triple-blade head that covers larger areas of the head and face in fewer passes — the faster option when a full shave-down is on the ticket.",
    highlights: [
      '8,000 RPM motor with a Gold Titanium foil',
      'Triple-blade head for faster, larger-area coverage',
      '120-minute working time, 120-minute recharge',
      'Lithium-ion battery for consistent cordless power',
    ],
    specs: [
      { label: 'Motor', value: '8,000 RPM' },
      { label: 'Foil', value: 'Gold Titanium' },
      { label: 'Battery', value: 'Lithium-ion' },
      { label: 'Working time', value: '120 minutes' },
      { label: 'Charging time', value: '120 minutes' },
    ],
    tags: ['Triple blade', 'Cordless'],
    image: img('shavers-pulse-triple.png'),
    images: gallery('shavers-pulse-triple', img('shavers-pulse-triple.png')),
  },
  {
    id: 'shavers-xshave',
    name: 'ROVRA X-Shave V2',
    category: 'shavers',
    spec: '8,800 RPM · Titanium-coated foil',
    description:
      'A foil shaver for a very close finish. The titanium-coated, anti-allergenic foil is kind to skin, and it sits on a charging stand between clients.',
    highlights: [
      '8,800 RPM motor',
      'Gold titanium-coated, anti-allergenic foil',
      'Stainless steel blades',
      'Charging stand with LED logo',
      'Cleaning brush',
    ],
    specs: [
      { label: 'Motor', value: '8,800 RPM' },
      { label: 'Foil', value: 'Titanium coated' },
      { label: 'Battery life', value: 'Up to 120 min' },
      { label: 'Charging time', value: '180 min' },
      { label: 'Weight', value: '169 g' },
    ],
    tags: ['8,800 RPM', 'Charging stand'],
    image: img('shavers-xshave.jpg'),
    images: gallery('shavers-xshave', img('shavers-xshave.jpg')),
  },

  // Hair dryers
  {
    id: 'dryers-horus',
    name: 'ROVRA Horus',
    category: 'dryers',
    spec: '110,000 RPM · 1600W · Active ionic',
    description:
      'A light 405 g dryer with a 110,000 RPM digital motor. Active ions help cut frizz, and magnetic attachments swap in seconds.',
    highlights: [
      '1600W, 110,000 RPM digital motor',
      'Active ionic technology',
      '3 heat settings and 3 speeds',
      'Cool shot',
      'Magnetic removable attachments',
    ],
    specs: [
      { label: 'Motor', value: 'Digital, 110,000 RPM' },
      { label: 'Power', value: '1600W' },
      { label: 'Heat / speed', value: '3 / 3' },
      { label: 'Weight', value: '405 g' },
    ],
    tags: ['High-speed', 'Nano-tech'],
    image: img('dryers-horus.jpg'),
    images: gallery('dryers-horus', img('dryers-horus.jpg')),
  },
  {
    id: 'dryers-intense',
    name: 'ROVRA Intense',
    category: 'dryers',
    spec: '110,000 RPM · Brushless · LED display',
    description:
      'A high-airflow brushless dryer with an LED display, four heat levels and four speeds, plus self-clean, memory and button-lock functions.',
    highlights: [
      '1600W, 110,000 RPM brushless motor',
      'LED display with temperature',
      '4 speeds, 4 heat levels and cold blast',
      'Self-clean, memory and button lock',
      'Corded',
    ],
    specs: [
      { label: 'Motor', value: 'Brushless, 110,000 RPM' },
      { label: 'Power', value: '1600W' },
      { label: 'Heat / speed', value: '4 / 4' },
      { label: 'Voltage', value: '100–240V, 50–60 Hz' },
    ],
    tags: ['Black', 'Green'],
    image: img('dryers-intense.jpg'),
    images: gallery('dryers-intense', img('dryers-intense.jpg')),
  },

  // Scissors
  {
    id: 'scissors-student',
    name: 'ROVRA Student Scissor Set',
    category: 'scissors',
    spec: 'Straight + thinning shear · Carrying case',
    description:
      'Complete starter shear set with straight and thinning scissors in a protective carrying case — ideal for academies and new barbers.',
    highlights: [
      'Straight and thinning shear included',
      'Protective carrying case for transport',
      'Ideal starter set for academies and new barbers',
    ],
    tags: ['2-piece set', 'Case included'],
    image: img('scissors-student.png'),
    images: gallery('scissors-student', img('scissors-student.png')),
  },

  // Capes
  {
    id: 'capes-black',
    name: 'ROVRA Barber Cape — Black',
    category: 'capes',
    spec: 'Water-resistant · Snap closure',
    description: 'Classic black cutting cape in durable, stain-resistant fabric with an adjustable snap neckline.',
    highlights: [
      'Durable, stain-resistant fabric',
      'Adjustable snap neckline for a secure fit',
      'Classic black finish for any station',
    ],
    tags: ['Black', 'Water-resistant'],
    image: img('capes-black.jpg'),
    images: gallery('capes-black', img('capes-black.jpg')),
  },
  {
    id: 'capes-white',
    name: 'ROVRA Barber Cape — White',
    category: 'capes',
    spec: 'Water-resistant · Snap closure',
    description: 'Clean white cutting cape, matching the black in fabric quality and adjustable fit.',
    highlights: [
      'Same durable fabric as the black cape',
      'Adjustable snap neckline',
      'Clean white finish',
    ],
    tags: ['White', 'Water-resistant'],
    image: img('capes-white.jpg'),
    images: gallery('capes-white', img('capes-white.jpg')),
  },
  {
    id: 'capes-splash-green',
    name: 'ROVRA Barber Cape — Splash Green',
    category: 'capes',
    spec: 'Green & black splash print',
    description: 'Bold splash-print cape in ROVRA green and black for shops that want to stand out.',
    highlights: [
      'Bold green & black splash print',
      'Same durable, water-resistant fabric',
      'A statement piece for the station',
    ],
    tags: ['Green splash', 'Statement print'],
    image: img('capes-splash-green.jpg'),
    images: gallery('capes-splash-green', img('capes-splash-green.jpg')),
  },
  {
    id: 'capes-leopard',
    name: 'ROVRA Barber Cape — Leopard',
    category: 'capes',
    spec: 'Leopard print',
    description: 'Leopard-print cutting cape for a distinctive station look, same durable material throughout.',
    highlights: [
      'Distinctive leopard print finish',
      'Same durable material as the full range',
      'Adjustable snap neckline',
    ],
    tags: ['Leopard print'],
    image: img('capes-leopard.jpg'),
    images: gallery('capes-leopard', img('capes-leopard.jpg')),
  },

  // Blades & razors
  {
    id: 'blades-clipper-elite',
    name: 'ROVRA Elite Clipper Blade',
    category: 'blades',
    spec: 'Replacement blade · Fits Elite Clipper',
    description: 'Genuine replacement cutting blade for the ROVRA Elite Clipper to keep it cutting like new.',
    highlights: [
      'Genuine replacement part',
      'Direct fit for the ROVRA Elite Clipper',
      'Restores like-new cutting performance',
    ],
    tags: ['Replacement', 'Elite fit'],
    image: img('blades-clipper.jpeg'),
    images: gallery('blades-clipper-elite', img('blades-clipper.jpeg')),
  },
  {
    id: 'blades-trimmer-elite',
    name: 'ROVRA Elite Trimmer Blade',
    category: 'blades',
    spec: 'Replacement blade · Fits Elite Trimmer',
    description: 'Genuine replacement detail blade for the ROVRA Elite Trimmer, "The Most Line" edge.',
    highlights: [
      'Genuine replacement detail blade',
      'Direct fit for the ROVRA Elite Trimmer',
      'Keeps lines sharp and clean',
    ],
    tags: ['Replacement', 'Elite fit'],
    image: img('blades-trimmer.jpeg'),
    images: gallery('blades-trimmer-elite', img('blades-trimmer.jpeg')),
  },
  {
    id: 'blades-half-platinum',
    name: 'ROVRA Platinum Half Blades',
    category: 'blades',
    spec: 'Half blades · Platinum coated',
    description: 'Platinum-coated half blades for straight razors, packaged for professional turnover.',
    highlights: [
      'Platinum coating for a longer-lasting edge',
      'Packaged for fast professional turnover',
      'Fits standard straight razors',
    ],
    tags: ['Platinum', 'Half blade'],
    image: img('blades-half-platinum.jpg'),
    images: gallery('blades-half-platinum', img('blades-half-platinum.jpg')),
  },
  {
    id: 'razors-gold',
    name: 'ROVRA Gold Straight Razor',
    category: 'blades',
    spec: 'Stainless steel · Leather case',
    description: 'Gold-finish stainless steel straight razor with a protective leather case for shave-ups and line work.',
    highlights: [
      'Gold-finish stainless steel construction',
      'Protective leather case included',
      'Built for shave-ups and line work',
    ],
    tags: ['Stainless steel', 'Case included'],
    image: img('razors-gold.png'),
    images: gallery('razors-gold', img('razors-gold.png')),
  },

  // Accessories
  {
    id: 'acc-guards',
    name: 'ROVRA Colour Guard Set',
    category: 'accessories',
    spec: 'Universal fit · Colour-coded',
    description: 'Full set of colour-coded attachment guards that snap on securely across the ROVRA clipper range.',
    highlights: [
      'Colour-coded for fast size identification',
      'Secure snap-on fit',
      'Universal fit across the ROVRA clipper range',
    ],
    tags: ['Universal fit', 'Colour-coded'],
    image: img('acc-guards.png'),
    images: gallery('acc-guards', img('acc-guards.png')),
  },
  {
    id: 'acc-fade-comb',
    name: 'ROVRA Fade Comb',
    category: 'accessories',
    spec: 'Barber styling comb',
    description: 'Durable fade/styling comb built for daily use at the chair, sized for detail work.',
    highlights: [
      'Durable build for daily chair use',
      'Sized for detail and fade work',
      'Comfortable handle grip',
    ],
    tags: ['Styling comb'],
    image: img('acc-fade-comb.png'),
    images: gallery('acc-fade-comb', img('acc-fade-comb.png')),
  },
  {
    id: 'acc-cleaning-kit',
    name: 'ROVRA Clipper Care Kit',
    category: 'accessories',
    spec: 'Blade oil · Cleaning spray',
    description: 'Maintenance essentials — clipper oil and cleaning spray to extend blade life between services.',
    highlights: [
      'Blade oil and cleaning spray in one kit',
      'Extends blade life between services',
      'Essential for daily clipper maintenance',
    ],
    tags: ['Blade oil', 'Cleaning spray'],
    image: img('acc-cleaning-kit.png'),
    images: gallery('acc-cleaning-kit', img('acc-cleaning-kit.png')),
  },
  {
    id: 'acc-duster',
    name: 'ROVRA Neck Duster',
    category: 'accessories',
    spec: 'Soft bristle brush',
    description: 'Soft-bristle neck duster for a clean, comfortable finish after every cut.',
    highlights: [
      'Soft bristles for comfortable use',
      'Clean finish after every cut',
      'Compact size for the station',
    ],
    tags: ['Soft bristle'],
    image: img('acc-duster.jpg'),
    images: gallery('acc-duster', img('acc-duster.jpg')),
  },
  {
    id: 'acc-hairclips',
    name: 'ROVRA Gold Hair Clips',
    category: 'accessories',
    spec: 'Matte gold · Set of clips',
    description: 'Matte gold sectioning clips, boxed as a professional set for styling and colour work.',
    highlights: [
      'Matte gold finish',
      'Boxed as a professional set',
      'Suited to styling and colour work',
    ],
    tags: ['Matte gold', 'Set'],
    image: img('acc-hairclips.png'),
    images: gallery('acc-hairclips', img('acc-hairclips.png')),
  },
  {
    id: 'acc-dryer-holder',
    name: 'ROVRA Clipper & Dryer Holder',
    category: 'accessories',
    spec: 'Wall-mount organiser',
    description: 'Wall-mounted holder to keep clippers and dryers organised and within reach at the station.',
    highlights: [
      'Wall-mount design saves counter space',
      'Keeps clippers and dryers within reach',
      'Keeps the station organised',
    ],
    tags: ['Wall-mount'],
    image: img('acc-dryer-holder.png'),
    images: gallery('acc-dryer-holder', img('acc-dryer-holder.png')),
  },
  {
    id: 'acc-horus-diffuser',
    name: 'ROVRA Horus Magnetic Nozzle',
    category: 'accessories',
    spec: 'Magnetic attach · Fits Horus dryer',
    description: 'Magnetic nozzle/diffuser attachment for the ROVRA Horus dryer for styling versatility.',
    highlights: [
      'Magnetic attach for quick swaps',
      'Direct fit for the ROVRA Horus dryer',
      'Adds styling versatility',
    ],
    tags: ['Magnetic', 'Horus fit'],
    image: img('acc-horus-diffuser.jpg'),
    images: gallery('acc-horus-diffuser', img('acc-horus-diffuser.jpg')),
  },
  {
    id: 'acc-station-mat',
    name: 'ROVRA Magnetic Station Mat',
    category: 'accessories',
    spec: 'Magnetic · Holds guards & combs',
    description: 'Magnetic barber station mat that keeps guards, combs and clippers organised and to hand.',
    highlights: [
      'Magnetic surface holds tools in place',
      'Keeps guards, combs and clippers organised',
      'Everything within easy reach',
    ],
    tags: ['Magnetic', 'Organiser'],
    image: img('acc-station-mat.jpg'),
    images: gallery('acc-station-mat', img('acc-station-mat.jpg')),
  },
  {
    id: 'acc-mirror',
    name: 'ROVRA Anti-Shock Mirror',
    category: 'accessories',
    spec: 'Handheld · Anti-shock',
    description: 'Durable handheld anti-shock mirror for showing clients the finished cut from every angle.',
    highlights: [
      'Anti-shock build for daily durability',
      'Handheld for showing every angle',
      'A station essential for the reveal',
    ],
    tags: ['Handheld', 'Anti-shock'],
    image: img('acc-mirror.jpg'),
    images: gallery('acc-mirror', img('acc-mirror.jpg')),
  },
  {
    id: 'acc-neck-paper',
    name: 'ROVRA Neck Paper Strips',
    category: 'accessories',
    spec: 'Roll · Black',
    description: 'Disposable neck paper strips for hygienic, comfortable capes-on every time.',
    highlights: [
      'Disposable for hygienic use',
      'Comfortable capes-on fit',
      'Supplied on a roll for fast use',
    ],
    tags: ['Disposable', 'Roll'],
    image: img('acc-neck-paper.jpg'),
    images: gallery('acc-neck-paper', img('acc-neck-paper.jpg')),
  },
  {
    id: 'acc-power-hub',
    name: 'ROVRA Power Hub',
    category: 'accessories',
    spec: 'Multi-device charging station',
    description: 'Charging hub that keeps multiple ROVRA cordless tools powered and ready between clients.',
    highlights: [
      'Charges multiple ROVRA tools at once',
      'Keeps devices ready between clients',
      'Tidy, single charging point for the station',
    ],
    tags: ['Charging station'],
    image: img('acc-power-hub.jpg'),
    images: gallery('acc-power-hub', img('acc-power-hub.jpg')),
  },
  {
    id: 'acc-silicone-grips',
    name: 'ROVRA Silicone Grips',
    category: 'accessories',
    spec: 'Fits trimmers · Set of 3',
    description: 'Textured silicone grip sleeves for trimmers, improving control during detail work.',
    highlights: [
      'Textured surface for a secure hold',
      'Improves control during detail work',
      'Set of 3, fits ROVRA trimmers',
    ],
    tags: ['Set of 3', 'Trimmer fit'],
    image: img('acc-silicone-grips.png'),
    images: gallery('acc-silicone-grips', img('acc-silicone-grips.png')),
  },
  {
    id: 'acc-sprayer',
    name: 'ROVRA Mist Sprayer',
    category: 'accessories',
    spec: '200ml · Black trigger bottle',
    description: 'Fine-mist spray bottle for water and styling products, sized for everyday chair use.',
    highlights: [
      'Fine-mist spray for even coverage',
      '200ml size, sized for the chair',
      'Works with water or styling products',
    ],
    tags: ['200ml'],
    image: img('acc-sprayer.jpg'),
    images: gallery('acc-sprayer', img('acc-sprayer.jpg')),
  },
  {
    id: 'acc-suitcase',
    name: 'ROVRA Equipment Case',
    category: 'accessories',
    spec: 'Hard shell · Combination lock',
    description: 'Rugged hard-shell transport case with a combination lock to protect a full kit on the move.',
    highlights: [
      'Hard shell protects a full kit',
      'Combination lock for security',
      'Built for barbers on the move',
    ],
    tags: ['Hard shell', 'Lockable'],
    image: img('acc-suitcase.png'),
    images: gallery('acc-suitcase', img('acc-suitcase.png')),
  },
  {
    id: 'acc-backpack',
    name: 'ROVRA Travel Backpack',
    category: 'accessories',
    spec: 'Minimalist design · Black',
    description: 'Everyday barber backpack with a minimalist black design, built for mobile and travelling barbers.',
    highlights: [
      'Minimalist black design',
      'Built for mobile and travelling barbers',
      'Everyday practicality for the kit',
    ],
    tags: ['Black', 'Travel'],
    image: img('acc-backpack.png'),
    images: gallery('acc-backpack', img('acc-backpack.png')),
  },
  {
    id: 'acc-vest',
    name: 'ROVRA Barber Vest',
    category: 'accessories',
    spec: 'Multi-pocket · Adjustable straps',
    description: 'Multi-pocket barber vest with adjustable straps for keeping tools within arm\'s reach all shift.',
    highlights: [
      'Multiple pockets for tool storage',
      'Adjustable straps for a comfortable fit',
      'Keeps tools within reach all shift',
    ],
    tags: ['Multi-pocket'],
    image: img('acc-vest.jpg'),
    images: gallery('acc-vest', img('acc-vest.jpg')),
  },
  {
    id: 'acc-brush-fade',
    name: 'ROVRA Fade Brush',
    category: 'accessories',
    spec: 'Professional styling brush',
    description: 'Professional fade brush for blending and clean-up, a staple in every ROVRA station kit.',
    highlights: [
      'Built for blending and clean-up',
      'Professional-grade bristles',
      'A staple in every ROVRA station kit',
    ],
    tags: ['Styling brush'],
    image: img('acc-brush-fade.png'),
    images: gallery('acc-brush-fade', img('acc-brush-fade.png')),
  },
]
