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
  'clippers-pulse': ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'],
  'clippers-supercut': ['1.jpg', '2.png', '3.png', '4.jpg', '5.png'],
  'clippers-voron': ['1.jpg', '2.jpg', '3.jpg', '4.jpg'],
  'trimmers-elite': ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'],
  'trimmers-pulse': ['1.jpg', '2.jpg', '3.jpg', '4.jpg'],
  'trimmers-supercut': ['1.jpg', '2.jpg', '3.jpg', '4.jpg'],
  'trimmers-voron': ['1.jpg', '2.jpg', '3.jpg', '4.jpg'],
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
  { id: 'accessories', name: 'Accessories', blurb: 'Combs, brushes, mats, cases, care kits and everyday spares.', image: img('acc-comb-green.jpg') },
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
  {
    id: 'r-impact-v2-clipper',
    name: 'ROVRA Impact V2 Clipper',
    category: 'clippers',
    spec: '9,000 RPM · 3 speeds · Taper blade',
    description:
      'The second-generation Impact: a quiet brushless motor with three speeds up to 9,000 RPM, a Taper blade and about four hours of cordless work.',
    highlights: ['Brushless motor: 7,000 / 8,000 / 9,000 RPM', 'Taper blade', 'About 4 hours per charge', 'Magnetic guards included'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-professional-hair-clippers-impact-green-front-view.jpg?v=1772721500&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-professional-hair-clippers-impact-green-front-view.jpg?v=1772721500&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-professional-hair-clippers-impact-green-side-view.jpg?v=1772721500&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-professional-hair-clippers-impact-green-side-view-angled.jpg?v=1772721500&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-professional-hair-clippers-impact-green-blade-close-up.jpg?v=1772721500&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-professional-hair-clippers-impact-green-side-view-angle.jpg?v=1772721500&width=800',
    ],
  },
  {
    id: 'r-legion-clipper',
    name: 'ROVRA Legion Clipper',
    category: 'clippers',
    spec: '6,000 / 7,200 RPM · Fade blade · LED display',
    description:
      'A brushless clipper with two power settings, titanium-plated Fade blades and an LED battery display. Runs for up to four hours.',
    highlights: ['Brushless motor, 6,000 or 7,200 RPM', 'Titanium-plated Fade blade', 'LED battery display', 'Up to 4 hours per charge'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovralegion_2_jpg.jpg?v=1773847613&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovralegion_2_jpg.jpg?v=1773847613&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra_legion_1_jpg.jpg?v=1773847624&width=800',
    ],
  },
  {
    id: 'r-pulse-clipper-lime',
    name: 'ROVRA Pulse Clipper — Lime',
    category: 'clippers',
    spec: '7,200 RPM · Brushless motor · Faper blade',
    description:
      'The Pulse clipper in lime: brushless motor, Faper blade and about two and a half hours of cordless cutting.',
    highlights: ['Brushless motor, 7,200 RPM', 'Faper blade', 'Up to 150 minutes per charge', 'USB charging'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-hair-clipper-pulse-green-cordless.jpg?v=1772720336&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-hair-clipper-pulse-green-cordless.jpg?v=1772720336&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-hair-clipper-pulse-wireless-geen-charging-base.jpg?v=1772720336&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-hair-clipper-pulse-green-black-side-view.jpg?v=1772720336&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-hair-clipper-pulse-green-black-side-profile.jpg?v=1772720336&width=800',
    ],
  },
  {
    id: 'r-impact-v2-trimmer',
    name: 'ROVRA Impact V2 Trimmer',
    category: 'trimmers',
    spec: '9,000 RPM · 3 speeds · T-Wide blade',
    description:
      'A brushless trimmer with three speeds and a wide T blade for clean outlines, with about four hours per charge.',
    highlights: ['Brushless motor: 7,000 / 8,000 / 9,000 RPM', 'T-Wide blade', 'LED battery indicator', 'About 4 hours per charge'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-trimmer-for-barber-yellow-power-display.jpg?v=1772719691&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-trimmer-for-barber-yellow-power-display.jpg?v=1772719691&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-trimmer-for-barber-yellow-side-view.jpg?v=1772719691&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-trimmer-for-barber-yellow-profile-view.jpg?v=1772719691&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-trimmer-for-barber-yellow-blade-close-up.jpg?v=1772719691&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-trimmer-for-barber-yellow-angle-side-view.jpg?v=1772719691&width=800',
    ],
  },
  {
    id: 'r-super-cut-shaver',
    name: 'ROVRA Super Cut Shaver',
    category: 'shavers',
    spec: 'Close shave · Washable blades',
    description:
      'A foil shaver with a strong motor for a close finish. The blades come off for a quick rinse between clients.',
    highlights: ['Close, smooth finish', 'Removable blades you can rinse', 'Cordless'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-supercut-shaver.png?v=1777533113&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-supercut-shaver.png?v=1777533113&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-supercut-shaver-details.png?v=1777533113&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-supercut-foil.png?v=1777533113&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-supercut-shaver-kit.png?v=1777533113&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/supercut-clean-lines-shaver.png?v=1777533113&width=800',
    ],
  },
  {
    id: 'r-intense-green',
    name: 'ROVRA Intense — Green',
    category: 'dryers',
    spec: '110,000 RPM · Brushless · LED display',
    description:
      'The Intense dryer in green: high airflow from a brushless motor, with four heat levels, four speeds and an LED display.',
    highlights: ['1600W, 110,000 RPM brushless motor', '4 speeds and 4 heat levels', 'LED display', 'Corded'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-high-speed-hair-dryer-intense-green-accessories.jpg?v=1752823255&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-high-speed-hair-dryer-intense-green-accessories.jpg?v=1752823255&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/P21X1.jpg?v=1752823517&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/P1X1.jpg?v=1752823517&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-high-speed-hair-dryer-intense-green-back-view.jpg?v=1752823517&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-high-speed-hair-dryer-intense-green-side-view.jpg?v=1752823517&width=800',
    ],
  },
  {
    id: 'r-student-scissor-set-5-5',
    name: 'ROVRA Student Scissor Set 5.5"',
    category: 'scissors',
    spec: '5.5 inch · Cutting and thinning · Case',
    description:
      'A starter pair of cutting and thinning scissors in a zip case, sized 5.5 inches for learning and daily practice.',
    highlights: ['5.5 inch cutting and thinning scissors', 'Zip case', 'Suited to students'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-student-barber-scissors-set-open-case-with-scissors.png?v=1751973984&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-student-barber-scissors-set-open-case-with-scissors.png?v=1751973984&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-barber-scissors-set-for-students-closeup-scissors-on-case.jpg?v=1751978365&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-student-barber-scissors-set-straight-scissor.png?v=1751973984&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-student-barber-scissors-set-thinning-scissor.png?v=1751973984&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-student-barber-scissors-set-crossed-thinning-scissors.png?v=1751973984&width=800',
    ],
  },
  {
    id: 'r-leather-scissor-pouch',
    name: 'ROVRA Leather Scissor Pouch',
    category: 'scissors',
    spec: 'Leather · Protects your scissors',
    description:
      'A leather pouch that keeps scissors and small tools together and protected at the station or on the move.',
    highlights: ['Leather finish', 'Keeps tools organised', 'Easy to carry'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-hairdresser-scissors-pouch-black-leather-snap-closure.png?v=1751971083&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-hairdresser-scissors-pouch-black-leather-snap-closure.png?v=1751971083&width=800',
    ],
  },
  {
    id: 'r-cape-gold-r',
    name: 'ROVRA Cape — Gold R',
    category: 'capes',
    spec: 'Black with gold R',
    description:
      'A black professional cape with the gold ROVRA R.',
    highlights: ['Professional cutting cape', 'Gold R design'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/hairdresser-collar-cape-black-waterproof-salon-use.jpg?v=1751976555&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/hairdresser-collar-cape-black-waterproof-salon-use.jpg?v=1751976555&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/hairdresser-collar-cape-neoprene-collar-clip-details.png?v=1751976555&width=800',
    ],
  },
  {
    id: 'r-neoprene-collar-cape-black',
    name: 'ROVRA Neoprene Collar Cape — Black',
    category: 'capes',
    spec: 'Neoprene collar · Black',
    description:
      'A black cape with a neoprene collar for a comfortable, close fit at the neck.',
    highlights: ['Neoprene collar', 'Black R design'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/PELERINAMODEL3.jpg?v=1758701409&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/PELERINAMODEL3.jpg?v=1758701409&width=800',
    ],
  },
  {
    id: 'r-neoprene-collar-cape-green',
    name: 'ROVRA Neoprene Collar Cape — Green',
    category: 'capes',
    spec: 'Neoprene collar · Green',
    description:
      'The neoprene-collar cape in bright green.',
    highlights: ['Neoprene collar', 'Green R design'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/PELERINAMODEL2.jpg?v=1758702003&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/PELERINAMODEL2.jpg?v=1758702003&width=800',
    ],
  },
  {
    id: 'r-neoprene-cape-in-your-mind',
    name: 'ROVRA Neoprene Cape — In Your Mind',
    category: 'capes',
    spec: 'Neoprene collar · Printed',
    description:
      'A green printed cape with a neoprene collar.',
    highlights: ['Neoprene collar', 'Printed design'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/PELERINAMODEL1_7ec08184-eb23-41b3-a909-e4367b6b9c76.jpg?v=1758703034&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/PELERINAMODEL1_7ec08184-eb23-41b3-a909-e4367b6b9c76.jpg?v=1758703034&width=800',
    ],
  },
  {
    id: 'r-cape-gold-stripes',
    name: 'ROVRA Cape — Gold Stripes',
    category: 'capes',
    spec: 'Black with gold stripes',
    description:
      'A black cape with diagonal gold stripes.',
    highlights: ['Professional cutting cape', 'Gold stripe design'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-barber-cape-black-gold-logo-design.png?v=1751970339&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-barber-cape-black-gold-logo-design.png?v=1751970339&width=800',
    ],
  },
  {
    id: 'r-cape-white-signature',
    name: 'ROVRA Cape — White Signature',
    category: 'capes',
    spec: 'White',
    description:
      'A white cape with ROVRA lettering.',
    highlights: ['Professional cutting cape', 'White'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-barber-cape-white-logo-front.png?v=1751970224&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-barber-cape-white-logo-front.png?v=1751970224&width=800',
    ],
  },
  {
    id: 'r-cape-black-signature',
    name: 'ROVRA Cape — Black Signature',
    category: 'capes',
    spec: 'Black',
    description:
      'A black cape with gold ROVRA lettering.',
    highlights: ['Professional cutting cape', 'Black'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-barber-cape-black-logo-gold.png?v=1751970158&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-barber-cape-black-logo-gold.png?v=1751970158&width=800',
    ],
  },
  {
    id: 'r-kids-cape-superhero',
    name: 'ROVRA Kids Cape — Superhero',
    category: 'capes',
    spec: 'For children',
    description:
      'A superhero print cape that makes haircuts easier with young clients.',
    highlights: ['Children’s size', 'Superhero design'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/childrens-barber-cape-superhero-blue-red-yellow-cityscape.jpg?v=1751972138&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/childrens-barber-cape-superhero-blue-red-yellow-cityscape.jpg?v=1751972138&width=800',
    ],
  },
  {
    id: 'r-kids-cape-astronaut',
    name: 'ROVRA Kids Cape — Astronaut',
    category: 'capes',
    spec: 'For children',
    description:
      'A space-themed cape for young clients.',
    highlights: ['Children’s size', 'Astronaut design'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/childrens-astronaut-haircut-cape-white-astronaut-blue-space-background.jpg?v=1751972091&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/childrens-astronaut-haircut-cape-white-astronaut-blue-space-background.jpg?v=1751972091&width=800',
    ],
  },
  {
    id: 'r-faper-blade-mim-up',
    name: 'ROVRA Faper Blade — Mim Up+',
    category: 'blades',
    spec: 'Clipper blade · Carbon steel',
    description:
      'A replacement Faper clipper blade in carbon steel, adjustable to zero gap.',
    highlights: ['Carbon steel', 'Zero-gap adjustable'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/MIMUPPLUSBLADE.jpg_1.jpg?v=1783592133&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/MIMUPPLUSBLADE.jpg_1.jpg?v=1783592133&width=800',
    ],
  },
  {
    id: 'r-faper-blade-shadow-cut',
    name: 'ROVRA Faper Blade — Shadow Cut',
    category: 'blades',
    spec: 'Clipper blade · Carbon steel',
    description:
      'A replacement Faper clipper blade in carbon steel with the Shadow Cut pattern.',
    highlights: ['Carbon steel', 'Zero-gap adjustable'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/SHADOWCUTBLADE.jpg_3.jpg?v=1783592324&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/SHADOWCUTBLADE.jpg_3.jpg?v=1783592324&width=800',
    ],
  },
  {
    id: 'r-super-cut-clipper-blade',
    name: 'ROVRA Super Cut Clipper Blade',
    category: 'blades',
    spec: 'Faper · Supreme Cut',
    description:
      'Replacement Faper blade for the Super Cut clipper.',
    highlights: ['For the Super Cut clipper', 'Carbon steel'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-clipper-blade-replacement-supreme-cut-rc595b.jpg?v=1751976857&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-clipper-blade-replacement-supreme-cut-rc595b.jpg?v=1751976857&width=800',
    ],
  },
  {
    id: 'r-super-cut-trimmer-blade',
    name: 'ROVRA Super Cut Trimmer Blade',
    category: 'blades',
    spec: 'Advanced · Most Line',
    description:
      'A replacement trimmer blade with a very close line edge.',
    highlights: ['Carbon steel', 'Advanced line edge'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ADVANCEDCUTBLADE550X550.jpg?v=1760349850&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ADVANCEDCUTBLADE550X550.jpg?v=1760349850&width=800',
    ],
  },
  {
    id: 'r-voron-expert-blade',
    name: 'ROVRA Voron Expert Blade',
    category: 'blades',
    spec: 'Faper · Clipper',
    description:
      'Replacement Faper blade for the Voron clipper.',
    highlights: ['For the Voron clipper', 'Carbon steel'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-expert-professional-clipper-blade-replacement-front-back.jpg?v=1751978550&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rova-expert-professional-clipper-blade-replacement-front-back.jpg?v=1751978550&width=800',
    ],
  },
  {
    id: 'r-voron-electro-blade',
    name: 'ROVRA Voron Electro Blade',
    category: 'blades',
    spec: 'Taper · Clipper',
    description:
      'Replacement Taper blade for the Voron clipper.',
    highlights: ['For the Voron clipper', 'Carbon steel'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-electro-professional-clipper-blade-replacement-closeup.jpg?v=1751975537&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-electro-professional-clipper-blade-replacement-closeup.jpg?v=1751975537&width=800',
    ],
  },
  {
    id: 'r-voron-ultimate-trimmer-blade',
    name: 'ROVRA Voron Ultimate Trimmer Blade',
    category: 'blades',
    spec: 'Trimmer blade',
    description:
      'Replacement blade for the Voron trimmer.',
    highlights: ['For the Voron trimmer', 'Carbon steel'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-trimmer-blade-replacement-black-metal-blades.jpg?v=1751978602&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-trimmer-blade-replacement-black-metal-blades.jpg?v=1751978602&width=800',
    ],
  },
  {
    id: 'r-voron-defines-trimmer-blade',
    name: 'ROVRA Voron Defines Trimmer Blade',
    category: 'blades',
    spec: 'Trimmer blade',
    description:
      'A second blade option for the Voron trimmer, for defined lines.',
    highlights: ['For the Voron trimmer', 'Carbon steel'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-defines-professional-trimmer-blade-model-rc104g.jpg?v=1751976899&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-defines-professional-trimmer-blade-model-rc104g.jpg?v=1751976899&width=800',
    ],
  },
  {
    id: 'r-impact-leading-v2-blade',
    name: 'ROVRA Impact Leading V2 Blade',
    category: 'blades',
    spec: 'Clipper blade',
    description:
      'Replacement blade for the Impact clipper.',
    highlights: ['For Impact clippers', 'Carbon steel'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-clipper-blade-leading-v2-rc585b.jpg?v=1751972668&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-clipper-blade-leading-v2-rc585b.jpg?v=1751972668&width=800',
    ],
  },
  {
    id: 'r-impact-prime-v3-blade',
    name: 'ROVRA Impact Prime V3 Blade',
    category: 'blades',
    spec: 'Taper · Clipper',
    description:
      'Replacement Taper blade for the Impact clipper.',
    highlights: ['For Impact clippers', 'Carbon steel'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra.jpg?v=1765442068&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra.jpg?v=1765442068&width=800',
    ],
  },
  {
    id: 'r-impact-advanced-v2-blade',
    name: 'ROVRA Impact Advanced V2 Blade',
    category: 'blades',
    spec: 'Trimmer blade',
    description:
      'Replacement blade for the Impact trimmer.',
    highlights: ['For Impact trimmers', 'Carbon steel'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-trimmer-blade-for-professionals-advanced-v2-black.jpg?v=1751972304&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-trimmer-blade-for-professionals-advanced-v2-black.jpg?v=1751972304&width=800',
    ],
  },
  {
    id: 'r-impact-advanced-v3-blade',
    name: 'ROVRA Impact Advanced V3 Blade',
    category: 'blades',
    spec: 'Trimmer blade · Most Line',
    description:
      'A close-cutting replacement blade for the Impact V2 trimmer.',
    highlights: ['For the Impact V2 trimmer', 'Carbon steel'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ADVANCEDV3BLADE1200x1200_jpg.jpg?v=1771424796&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ADVANCEDV3BLADE1200x1200_jpg.jpg?v=1771424796&width=800',
    ],
  },
  {
    id: 'r-impact-precision-v1-6-blade',
    name: 'ROVRA Impact Precision V1.6 Blade',
    category: 'blades',
    spec: 'Gold · Trimmer blade',
    description:
      'A gold-finish replacement blade for the Impact trimmer.',
    highlights: ['For Impact trimmers', 'Gold finish'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-precision-trimmer-blade-v16-gold-metal.jpg?v=1751972357&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-precision-trimmer-blade-v16-gold-metal.jpg?v=1751972357&width=800',
    ],
  },
  {
    id: 'r-x-shave-v2-foil-set',
    name: 'ROVRA X-Shave V2 Foil Set',
    category: 'blades',
    spec: 'Replacement foil and blades',
    description:
      'A replacement foil and cutter set for the X-Shave V2.',
    highlights: ['For the X-Shave V2', 'Foil and cutters'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-x-shave-v2-replacement-foil-foil-front-view-with-logo.jpg?v=1751972593&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-x-shave-v2-replacement-foil-foil-front-view-with-logo.jpg?v=1751972593&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-x-shave-v2-replacement-foil-foil-closeup-black-background.png?v=1751972593&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-x-shave-v2-replacement-foil-foil-and-cutters-set-black-background.png?v=1751972593&width=800',
    ],
  },
  {
    id: 'r-swedish-razor-blades-100',
    name: 'ROVRA Swedish Razor Blades — 100',
    category: 'blades',
    spec: 'Swedish stainless · 100 pack',
    description:
      'Swedish stainless steel razor blades in a box of 100.',
    highlights: ['100 blades', 'Swedish stainless steel'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_SWEDISH_STAINLESS_STEEL_BLADE_1200x1200_9ec210e7-7483-47ee-9a2e-7866116301b7.jpg?v=1763463604&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_SWEDISH_STAINLESS_STEEL_BLADE_1200x1200_9ec210e7-7483-47ee-9a2e-7866116301b7.jpg?v=1763463604&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-swedish-stainless-steel-razor-blades-pack-with-blades-laying.jpg?v=1763463604&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-swedish-stainless-steel-razor-blades-single-blade-closeup.png?v=1763463604&width=800',
    ],
  },
  {
    id: 'r-texturising-razor',
    name: 'ROVRA Texturising Razor',
    category: 'blades',
    spec: 'Finger razor',
    description:
      'A finger razor for texturising and thinning detail.',
    highlights: ['Texturising and thinning', 'Compact finger grip'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_FINGER_RAZOR_1200x1200_545ef7e6-1dab-428f-a01d-b3687e290e08.jpg?v=1763465604&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_FINGER_RAZOR_1200x1200_545ef7e6-1dab-428f-a01d-b3687e290e08.jpg?v=1763465604&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-barber-razor-for-hair-texturizing-with-hands-using-hair.jpg?v=1763465604&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-barber-razor-for-hair-texturizing-black-leather-case.png?v=1763465604&width=800',
    ],
  },
  {
    id: 'r-clipper-guard-set',
    name: 'ROVRA Clipper Guard Set',
    category: 'accessories',
    spec: 'Fits 40 mm blades',
    description:
      'A set of clipper guards for 40 mm blades.',
    highlights: ['Fits 40 mm blades', 'Secure fit'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-barber-clipper-guard-set-3pieces-different-lengths.jpg?v=1751977837&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-barber-clipper-guard-set-3pieces-different-lengths.jpg?v=1751977837&width=800',
    ],
  },
  {
    id: 'r-guard-1-5-mm',
    name: 'ROVRA Guard 1.5 mm',
    category: 'accessories',
    spec: '1.5 mm',
    description:
      'A 1.5 mm clipper guard for 40 mm blades.',
    highlights: ['1.5 mm', 'Fits 40 mm blades'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-intermediate-clipper-guard-1.5mm-black-plastic.jpg?v=1751977713&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-intermediate-clipper-guard-1.5mm-black-plastic.jpg?v=1751977713&width=800',
    ],
  },
  {
    id: 'r-guard-3-mm',
    name: 'ROVRA Guard 3 mm',
    category: 'accessories',
    spec: '3 mm',
    description:
      'A 3 mm clipper guard for 40 mm blades.',
    highlights: ['3 mm', 'Fits 40 mm blades'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-3mm-clipper-guard-attachment-black-number-1.jpg?v=1751977613&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-3mm-clipper-guard-attachment-black-number-1.jpg?v=1751977613&width=800',
    ],
  },
  {
    id: 'r-guard-4-5-mm',
    name: 'ROVRA Guard 4.5 mm',
    category: 'accessories',
    spec: '4.5 mm',
    description:
      'A 4.5 mm clipper guard for 40 mm blades.',
    highlights: ['4.5 mm', 'Fits 40 mm blades'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-4.5mm-clipper-guard-black-316-inch.jpg?v=1751977795&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-4.5mm-clipper-guard-black-316-inch.jpg?v=1751977795&width=800',
    ],
  },
  {
    id: 'r-magnetic-guard-1-5-mm-green',
    name: 'ROVRA Magnetic Guard 1.5 mm — Green',
    category: 'accessories',
    spec: 'Magnetic · 1.5 mm',
    description:
      'A magnetic 1.5 mm guard that stays firmly on the blade.',
    highlights: ['Magnetic', '1.5 mm'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/gratarverdeA1.5mm.jpg?v=1759845479&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/gratarverdeA1.5mm.jpg?v=1759845479&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/gratarverdeA1.5mm_2.jpg?v=1759845485&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/gratarverdeA1.5mm_3.jpg?v=1759845489&width=800',
    ],
  },
  {
    id: 'r-magnetic-guard-4-5-mm-green',
    name: 'ROVRA Magnetic Guard 4.5 mm — Green',
    category: 'accessories',
    spec: 'Magnetic · 4.5 mm',
    description:
      'A magnetic 4.5 mm guard that stays firmly on the blade.',
    highlights: ['Magnetic', '4.5 mm'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/gratarverdeB4.5mm_1.jpg?v=1759845438&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/gratarverdeB4.5mm_1.jpg?v=1759845438&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/gratarverdeB4.5mm_2.jpg?v=1759845445&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/gratarverdeB4.5mm_3.jpg?v=1759845450&width=800',
    ],
  },
  {
    id: 'r-pulse-cover-neon-green',
    name: 'ROVRA Pulse Cover — Neon Green',
    category: 'accessories',
    spec: 'Clipper cover',
    description:
      'A replacement body cover for the Pulse clipper.',
    highlights: ['For the Pulse clipper', 'Neon green'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-clipper-cover-for-barbers-pulse-neon-yellow.jpg?v=1751978869&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-clipper-cover-for-barbers-pulse-neon-yellow.jpg?v=1751978869&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-clipper-cover-for-barbers-pulse-clean-white.jpg?v=1751978869&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/carcasa_neagra_pulse_poza_barberstore_jpg.jpg?v=1770383461&width=800',
    ],
  },
  {
    id: 'r-pulse-cover-black',
    name: 'ROVRA Pulse Cover — Black',
    category: 'accessories',
    spec: 'Clipper cover',
    description:
      'A replacement body cover for the Pulse clipper.',
    highlights: ['For the Pulse clipper', 'Black'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/carcasaneagrapulsepozarovra_jpg.jpg?v=1770383553&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/carcasaneagrapulsepozarovra_jpg.jpg?v=1770383553&width=800',
    ],
  },
  {
    id: 'r-intense-dryer-stand',
    name: 'ROVRA Intense Dryer Stand',
    category: 'accessories',
    spec: 'Metal · Black',
    description:
      'A metal stand with a silicone base for the Intense dryer.',
    highlights: ['For the Intense dryer', 'Silicone base'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRAINTENSEMETALLICHOLDER_11200x1200_b9e2b19a-e473-44b1-b928-e17e88fae99d.jpg?v=1763464389&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRAINTENSEMETALLICHOLDER_11200x1200_b9e2b19a-e473-44b1-b928-e17e88fae99d.jpg?v=1763464389&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRAINTENSEMETALLICHOLDER_21200x1200_68eb6fb1-08de-42a7-90c2-a192923c27cd.jpg?v=1763464390&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRAINTENSEMETALLICHOLDER_31200x1200_957125df-7a1a-41ca-8bb3-fd1b66ecc9b2.jpg?v=1763464389&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRAINTENSEMETALLICHOLDER_41200x1200_41f49821-572f-4d1f-aaee-9b55e18d0f0e.jpg?v=1763464389&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRAINTENSEMETALLICHOLDER_51200x1200_dff30316-d247-4b51-906b-17b7a5985308.jpg?v=1763464390&width=800',
    ],
  },
  {
    id: 'r-horus-curly-diffuser',
    name: 'ROVRA Horus Curly Diffuser',
    category: 'accessories',
    spec: 'Magnetic diffuser',
    description:
      'A magnetic diffuser that adds volume to curly hair on the Horus dryer.',
    highlights: ['For the Horus dryer', 'Magnetic fit'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/12.jpg?v=1753960925&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/12.jpg?v=1753960925&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/0018284_difuzor-curly-rovra-pentru-uscatorul-de-par-horus_550.jpg?v=1753960940&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/0018285_difuzor-curly-rovra-pentru-uscatorul-de-par-horus.jpg?v=1753960951&width=800',
    ],
  },
  {
    id: 'r-styling-comb-lime',
    name: 'ROVRA Styling Comb — Lime',
    category: 'accessories',
    spec: 'Heat-resistant',
    description:
      'A flexible, heat-resistant styling comb.',
    highlights: ['Heat-resistant', 'Flexible'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-innovative-styling-tools-green-double-ended-comb-alt.jpg?v=1751969098&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-innovative-styling-tools-green-double-ended-comb-alt.jpg?v=1751969098&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-innovative-styling-tools-yellow-double-ended-comb.jpg?v=1751969098&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-innovative-styling-tools-multi-color-combs-black-green-orange-yellow.png?v=1751969098&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-innovative-styling-tools-yellow-comb-fine-toothed.jpg?v=1751969098&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-innovative-styling-tools-yellow-comb-close-up-logo.jpg?v=1751969098&width=800',
    ],
  },
  {
    id: 'r-x-barber-comb',
    name: 'ROVRA X-Barber Comb',
    category: 'accessories',
    spec: 'Styling comb',
    description:
      'A barber comb for sectioning and styling work.',
    highlights: ['Precise teeth', 'Lightweight'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/professional-hair-styling-comb-green-plastic-long-toothed.jpg?v=1772721182&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/professional-hair-styling-comb-green-plastic-long-toothed.jpg?v=1772721182&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/professional-hair-styling-comb-teal-plastic.jpg?v=1772721182&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/professional-hair-styling-comb-light-green-plastic.jpg?v=1772721182&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/professional-hair-styling-comb-yellow-plastic.jpg?v=1772721182&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/professional-hair-styling-comb-orange-plastic.jpg?v=1772721182&width=800',
    ],
  },
  {
    id: 'r-carbon-clipper-over-comb',
    name: 'ROVRA Carbon Clipper-Over-Comb',
    category: 'accessories',
    spec: 'Carbon fibre · Anti-static',
    description:
      'A carbon fibre comb for clipper-over-comb work.',
    highlights: ['Carbon fibre', 'Anti-static'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRACLIPPEROVERCOMB_11200x1200_5aa0d6c4-da52-4ec0-8825-cb5c1f96cf1e.jpg?v=1763464728&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRACLIPPEROVERCOMB_11200x1200_5aa0d6c4-da52-4ec0-8825-cb5c1f96cf1e.jpg?v=1763464728&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRACLIPPEROVERCOMB_21200x1200_3b11deac-42c5-4f14-97ba-7339f99d5770.jpg?v=1763464729&width=800',
    ],
  },
  {
    id: 'r-metal-styling-comb',
    name: 'ROVRA Metal Styling Comb',
    category: 'accessories',
    spec: 'Metal',
    description:
      'A metal comb for sectioning and creative detail.',
    highlights: ['Metal', 'Sectioning and detail'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_DIFFUSE_COMB_2_1200x1200_407fc0f0-f80f-41ea-9856-54abb1e4b493.jpg?v=1763464679&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_DIFFUSE_COMB_2_1200x1200_407fc0f0-f80f-41ea-9856-54abb1e4b493.jpg?v=1763464679&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-metal-barber-comb-multiple-combs-and-box.png?v=1763464679&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_DIFFUSE_COMB_1_1200x1200_fb949254-ed5d-459d-b868-569b4ae1e714.jpg?v=1763464679&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-metal-barber-comb-packaging-difusse-design.png?v=1763464679&width=800',
    ],
  },
  {
    id: 'r-compact-metal-comb',
    name: 'ROVRA Compact Metal Comb',
    category: 'accessories',
    spec: 'Metal · Wide tooth',
    description:
      'A compact wide-tooth metal comb.',
    highlights: ['Metal', 'Compact'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_SLEEK_COMB_1200x1200_8563ba07-f6ee-43db-b6ca-de00f6622fc1.jpg?v=1763463894&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_SLEEK_COMB_1200x1200_8563ba07-f6ee-43db-b6ca-de00f6622fc1.jpg?v=1763463894&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_SLEEK_COMB_2_1200x1200_5609b9aa-380d-41c5-be66-833fa441e907.jpg?v=1763463894&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-metal-barber-comb-sleek-packaging-black-gold-text.png?v=1763463894&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-metal-barber-comb-packaging-back-description-multilanguage.png?v=1763463894&width=800',
    ],
  },
  {
    id: 'r-aero-brush-xl',
    name: 'ROVRA Aero Brush XL',
    category: 'accessories',
    spec: 'Vented brush',
    description:
      'A vented brush that lets air through for faster blow-drying.',
    highlights: ['Vented design', 'Rounded bristle tips'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-vented-hair-brush-green-angled-full-view.jpg?v=1751978241&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-vented-hair-brush-green-angled-full-view.jpg?v=1751978241&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-vented-hair-brush-green-front-full-view.jpg?v=1751978241&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-vented-hair-brush-green-side-profile.jpg?v=1751978241&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-vented-hair-brush-green-back-vent-design.jpg?v=1751978241&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-vented-hair-brush-green-side-view-bristles.jpg?v=1751978241&width=800',
    ],
  },
  {
    id: 'r-aero-brush-l',
    name: 'ROVRA Aero Brush L',
    category: 'accessories',
    spec: 'Vented brush',
    description:
      'A slimmer vented brush for quick blow-drying.',
    highlights: ['Vented design', 'Flexible bristles'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/aero1.jpg?v=1763468827&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/aero1.jpg?v=1763468827&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_AERO_BRUSH_L_2_1200x1200_245b5c61-d706-4766-ab07-8b44a81df01b.jpg?v=1763469437&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_AERO_BRUSH_L_5_1200x1200_d0854d21-c7f9-4793-97ff-255215195ce6.jpg?v=1763469486&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_AERO_BRUSH_L_1_B_1200x1200_75b75643-b16b-4295-89bc-6dd0e03709db.jpg?v=1763469486&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_AERO_BRUSH_L_1_B_1200x1200_22314371-627d-47c0-af98-8eadb8d2de77.jpg?v=1763466233&width=800',
    ],
  },
  {
    id: 'r-8rpm-round-brush',
    name: 'ROVRA 8RPM Round Brush',
    category: 'accessories',
    spec: 'Round styling brush',
    description:
      'A small round brush for volume on short hair, fringes and beards.',
    highlights: ['Compact', 'Volume and shape'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/paragon11200x1200.jpg?v=1764752294&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/paragon11200x1200.jpg?v=1764752294&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/paragon_2_1200x1200_2851e25e-028e-4fc9-91f7-5171c627231d.jpg?v=1764752306&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/paragon_3_1200x1200_45a37370-e2f7-4b7d-b0bb-45d8f6864882.jpg?v=1764752312&width=800',
    ],
  },
  {
    id: 'r-neck-brush-clear',
    name: 'ROVRA Neck Brush — Clear',
    category: 'accessories',
    spec: 'Soft bristles',
    description:
      'A soft neck brush with a clear handle.',
    highlights: ['Dense soft bristles', 'Comfortable handle'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_BARBER_CLEANING_BRUSH_1200x1200_4e2b3559-3ef5-4e9e-a99e-64787ce8fa64.jpg?v=1763465798&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_BARBER_CLEANING_BRUSH_1200x1200_4e2b3559-3ef5-4e9e-a99e-64787ce8fa64.jpg?v=1763465798&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-barber-cleaning-brush-packaged.png?v=1763465798&width=800',
    ],
  },
  {
    id: 'r-sponge-neck-brush',
    name: 'ROVRA Sponge Neck Brush',
    category: 'accessories',
    spec: 'Sponge',
    description:
      'A sponge neck brush with a handle for quick clean-up.',
    highlights: ['Soft sponge', 'Ergonomic handle'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-sponge-neck-duster-brush-black-handle-packaged.jpg?v=1751971302&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-sponge-neck-duster-brush-black-handle-packaged.jpg?v=1751971302&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-sponge-neck-duster-brush-black-packaging-closeup.png?v=1751971301&width=800',
    ],
  },
  {
    id: 'r-disposable-sponge-duster',
    name: 'ROVRA Disposable Sponge Duster',
    category: 'accessories',
    spec: 'Disposable',
    description:
      'Sponge dusters to clear loose hair from face and neck.',
    highlights: ['Disposable', 'Hygienic'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/disposable-sponge-neck-duster-black-spongy-rectangular-white-background.jpg?v=1751969658&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/disposable-sponge-neck-duster-black-spongy-rectangular-white-background.jpg?v=1751969658&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/disposable-sponge-neck-duster-black-spongy-rectangular.png?v=1751969658&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/disposable-sponge-neck-duster-black-adhesive-back-view.png?v=1751969658&width=800',
    ],
  },
  {
    id: 'r-precision-water-sprayer',
    name: 'ROVRA Precision Water Sprayer',
    category: 'accessories',
    spec: 'Trigger sprayer',
    description:
      'A compact water sprayer with a precise trigger.',
    highlights: ['Compact', 'Precise spray'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_MIST_BOTTLE_100ml_1200x1200_055dfbaf-846c-499d-81d2-978f93a0eb55.jpg?v=1763465552&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_MIST_BOTTLE_100ml_1200x1200_055dfbaf-846c-499d-81d2-978f93a0eb55.jpg?v=1763465552&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovr-barber-water-sprayer-hand-spraying-hair.jpg?v=1763465552&width=800',
    ],
  },
  {
    id: 'r-300-ml-salon-spray-bottle',
    name: 'ROVRA 300 ml Salon Spray Bottle',
    category: 'accessories',
    spec: '300 ml',
    description:
      'A 300 ml fine-mist spray bottle.',
    highlights: ['300 ml', 'Fine mist'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-300ml-black-salon-spray-bottle-transparent-body.png?v=1751968147&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-300ml-black-salon-spray-bottle-transparent-body.png?v=1751968147&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-300ml-black-salon-spray-bottle-spraying-hand-held.jpg?v=1751968147&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-300ml-black-salon-spray-bottle-with-packaging-set.jpg?v=1751968147&width=800',
    ],
  },
  {
    id: 'r-fine-mist-spray-bottle',
    name: 'ROVRA Fine Mist Spray Bottle',
    category: 'accessories',
    spec: 'Fine mist',
    description:
      'An ergonomic fine-mist bottle for daily salon use.',
    highlights: ['Ergonomic shape', 'Fine mist'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-barber-spray-bottle-black-top-clear-body.png?v=1751968777&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-barber-spray-bottle-black-top-clear-body.png?v=1751968777&width=800',
    ],
  },
  {
    id: 'r-silicone-hair-clips-4',
    name: 'ROVRA Silicone Hair Clips — 4',
    category: 'accessories',
    spec: 'Set of 4',
    description:
      'Four sectioning clips.',
    highlights: ['Set of 4', 'Secure hold'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_SILICONE_CLIPS_1_1200x1200_e789e197-8146-41a3-ac82-aa7476f585c0.jpg?v=1763464553&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_SILICONE_CLIPS_1_1200x1200_e789e197-8146-41a3-ac82-aa7476f585c0.jpg?v=1763464553&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-silicone-hair-clips-packaging-and-clips.jpg?v=1763464553&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-professional-silicone-hair-clips-open-clip-detail.jpg?v=1763464553&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_SILICONE_CLIPS_2_1200x1200_4d6f7437-50eb-4084-b377-9050e27b83b7.jpg?v=1763464553&width=800',
    ],
  },
  {
    id: 'r-5-in-1-clipper-spray',
    name: 'ROVRA 5-in-1 Clipper Spray',
    category: 'accessories',
    spec: 'Cleaning and cooling',
    description:
      'A spray that cleans and cools clipper blades between cuts.',
    highlights: ['5-in-1 formula', 'Cools blades'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_CLEANING_SPRAY_1200x1200_0420c288-1244-4c96-8cd4-81c5dad0fe78.jpg?v=1763465016&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/ROVRA_CLEANING_SPRAY_1200x1200_0420c288-1244-4c96-8cd4-81c5dad0fe78.jpg?v=1763465016&width=800',
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/rovra-hair-clipper-cleaning-spray-in-use-with-electric-clipper.jpg?v=1763465016&width=800',
    ],
  },
  {
    id: 'r-square-hand-mirror',
    name: 'ROVRA Square Hand Mirror',
    category: 'accessories',
    spec: 'Handheld',
    description:
      'A light square mirror with a sturdy handle.',
    highlights: ['Lightweight', 'Handheld'],
    tags: [],
    image: 'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/barber-hand-mirror-black-square-frame-handle.png?v=1751968908&width=800',
    images: [
      'https://cdn.shopify.com/s/files/1/0787/4759/9184/files/barber-hand-mirror-black-square-frame-handle.png?v=1751968908&width=800',
    ],
  },
]
