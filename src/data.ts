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
  { id: 'accessories', name: 'Accessories', blurb: 'Combs, mats, cases, care kits and everyday spares.', image: img('acc-station-mat.jpg') },
]

export const products: Product[] = [
  // Clippers
  {
    id: 'clippers-elite',
    name: 'ROVRA Elite Clipper',
    category: 'clippers',
    spec: '10,000 RPM · Linear motor · 0-gap blade',
    description:
      'The Elite pairs a linear motor with a zero-gap Faper blade, giving a fast, quiet cut that stays sharp through back-to-back appointments. It runs a full 3-hour shift on a single charge and returns to full power in the same time on its matching charging stand — built as the anchor tool for barbers who fade every day.',
    highlights: [
      '10,000 RPM linear motor for a fast, smooth cut',
      'Zero-gap Faper blade holds its edge through long sessions',
      '180-minute working time, 180-minute full recharge',
      'Comes with a matching charging stand for the station',
    ],
    specs: [
      { label: 'Motor', value: '10,000 RPM · Linear' },
      { label: 'Blade', value: 'Faper, 0-gap adjustable' },
      { label: 'Working time', value: '180 minutes' },
      { label: 'Charging time', value: '180 minutes' },
    ],
    tags: ['Cordless', 'Charging stand'],
    image: img('clippers-elite.jpg'),
    images: gallery('clippers-elite', img('clippers-elite.jpg')),
  },
  {
    id: 'clippers-impact',
    name: 'ROVRA Impact Clipper',
    category: 'clippers',
    spec: '7,500 RPM · Rotary motor · High-torque',
    description:
      'Impact is built around a rotary motor tuned for torque rather than raw speed, so it powers through thick, coarse and dense hair without bogging down mid-cut. A 240-minute working time — the longest in the ROVRA clipper range — makes it the choice for barbers running a full day of back-to-back clients on one charge.',
    highlights: [
      '7,500 RPM rotary motor built for torque over thin hair speed',
      'Fade blade holds up to dense, coarse hair',
      '240-minute working time — the longest in the range',
      '240-minute full recharge',
    ],
    specs: [
      { label: 'Motor', value: '7,500 RPM · Rotary' },
      { label: 'Blade', value: 'Fade, 0-gap adjustable' },
      { label: 'Working time', value: '240 minutes' },
      { label: 'Charging time', value: '240 minutes' },
    ],
    tags: ['Cordless', 'High-torque'],
    image: img('clippers-impact.jpg'),
    images: gallery('clippers-impact', img('clippers-impact.jpg')),
  },
  {
    id: 'clippers-pulse',
    name: 'ROVRA Pulse Clipper',
    category: 'clippers',
    spec: 'Cordless · Lightweight body',
    description:
      'Pulse trades outright power for balance — a lighter body and a slimmer grip built to stay comfortable through a full day of guard changes, scissor-over-comb work and everything in between. This is the clipper barbers reach for when hand fatigue matters more than chasing the highest RPM number.',
    highlights: [
      'Lightweight body reduces hand and wrist fatigue',
      'Balanced grip designed for long sessions',
      'Steady, predictable cutting across every guard length',
      'Cordless for full mobility around the chair',
    ],
    tags: ['Cordless', 'Lightweight'],
    image: img('clippers-pulse.jpg'),
    images: gallery('clippers-pulse', img('clippers-pulse.jpg')),
  },
  {
    id: 'clippers-supercut',
    name: 'ROVRA Supercut Clipper',
    category: 'clippers',
    spec: '10,000 RPM · Vector motor · 3 colours',
    description:
      "The flagship of the range. A Vector motor spinning at 10,000 RPM drives a zero-gap Faper blade for the clean, skin-close fade the model is built around, and the whole machine is available in black, yellow or lime so a shop can colour-match its chairs. Two hours of charge buys three hours of runtime — enough for a full working day without a midday top-up.",
    highlights: [
      '10,000 RPM Vector motor for fast, clean skin fades',
      'Zero-gap Faper blade for tight, skin-close work',
      '120-minute working time, 180-minute recharge',
      'Available in black, yellow or lime',
    ],
    specs: [
      { label: 'Motor', value: '10,000 RPM · Vector' },
      { label: 'Blade', value: 'Faper, 0-gap adjustable' },
      { label: 'Working time', value: '120 minutes' },
      { label: 'Charging time', value: '180 minutes' },
      { label: 'Colours', value: 'Black, Yellow, Lime' },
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
      "Voron is the highest-RPM clipper in the ROVRA line-up, built around a Vector motor and a semi-fade blade for barbers who want maximum cutting speed for tight, control-heavy work around the ears and nape. Three hours of runtime from a two-hour charge keeps it ready for a full shift.",
    highlights: [
      '13,000 RPM Vector motor — the fastest in the ROVRA clipper range',
      'Semi-fade blade for detailed, control-heavy blending',
      '180-minute working time, 120-minute recharge',
      'Compact, agile body for tight-space cutting',
    ],
    specs: [
      { label: 'Motor', value: '13,000 RPM · Vector' },
      { label: 'Blade', value: 'Semi-Fade, 0-gap adjustable' },
      { label: 'Working time', value: '180 minutes' },
      { label: 'Charging time', value: '120 minutes' },
    ],
    tags: ['Cordless', 'Compact'],
    image: img('clippers-voron.jpg'),
    images: gallery('clippers-voron', img('clippers-voron.jpg')),
  },
  {
    id: 'clippers-xclip',
    name: 'ROVRA X-Clip',
    category: 'clippers',
    spec: 'Cordless · All-purpose blade',
    description:
      'X-Clip is the straightforward, dependable option — an all-purpose blade and a no-frills cordless build that make it the natural second or third chair machine for a busy shop, or a solid first clipper for a barber just starting out.',
    highlights: [
      'All-purpose blade suited to everyday cutting',
      'Dependable second or third-chair machine',
      'Simple, low-maintenance cordless design',
      'Straightforward choice for barbers starting out',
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
    spec: '9,000 RPM · Linear motor · 0-gap blade',
    description:
      "The trimmer half of the Elite set. A linear motor at 9,000 RPM drives the zero-gap blade the range is named for, giving sharp, consistent lines for hairline work, beard detailing and outlining. It shares its charging dock with the Elite Clipper, so both tools top up together at the same station.",
    highlights: [
      '9,000 RPM linear motor for consistent detail work',
      'Zero-gap blade for tight, clean lines',
      '120-minute working time, 180-minute recharge',
      'Charging dock matches the Elite Clipper stand',
    ],
    specs: [
      { label: 'Motor', value: '9,000 RPM · Linear' },
      { label: 'Blade', value: '0-gap adjustable' },
      { label: 'Working time', value: '120 minutes' },
      { label: 'Charging time', value: '180 minutes' },
    ],
    tags: ['Cordless', 'Charging dock'],
    image: img('trimmers-elite.jpg'),
    images: gallery('trimmers-elite', img('trimmers-elite.jpg')),
  },
  {
    id: 'trimmers-impact',
    name: 'ROVRA Impact Trimmer',
    category: 'trimmers',
    spec: 'Cordless · LED display · High-torque',
    description:
      "Impact carries a built-in LED charge display so there's never a guess about battery life mid-shift, paired with a high-torque detail blade that holds its edge through thick beards and dense hairlines without slowing down.",
    highlights: [
      'High-torque detail blade for dense beards',
      'Built-in LED display shows battery status at a glance',
      'Holds its edge through long sessions',
      'Cordless for full chairside mobility',
    ],
    tags: ['Cordless', 'High-torque'],
    image: img('trimmers-impact.jpg'),
    images: gallery('trimmers-impact', img('trimmers-impact.jpg')),
  },
  {
    id: 'trimmers-pulse',
    name: 'ROVRA Pulse Trimmer',
    category: 'trimmers',
    spec: 'Cordless · Slim ergonomic grip',
    description:
      "Pulse mirrors the Pulse Clipper's philosophy in a detail tool — a slim, ergonomic body built for the control-heavy work of outlines and beard detailing, light enough for fast between-cut touch-ups without switching tools.",
    highlights: [
      'Slim, ergonomic grip for detail control',
      'Built for outlines and beard detailing',
      'Fast enough for between-cut touch-ups',
      'Balanced weight for extended precision work',
    ],
    tags: ['Cordless', 'Slim grip'],
    image: img('trimmers-pulse.jpg'),
    images: gallery('trimmers-pulse', img('trimmers-pulse.jpg')),
  },
  {
    id: 'trimmers-supercut',
    name: 'ROVRA Super Cut Trimmer',
    category: 'trimmers',
    spec: '8,500 RPM · 0-gap blade',
    description:
      "The detail companion to the Supercut Clipper, running at 8,500 RPM with the same zero-gap adjustment for a matched, high-performance chair set-up. Two hours of runtime from a three-hour charge keeps it in step with the rest of the Supercut set.",
    highlights: [
      '8,500 RPM motor for fast, precise detail work',
      'Zero-gap blade adjustment',
      '120-minute working time, 180-minute recharge',
      'Designed to pair with the Supercut Clipper',
    ],
    specs: [
      { label: 'Motor', value: '8,500 RPM' },
      { label: 'Blade', value: '0-gap adjustable' },
      { label: 'Working time', value: '120 minutes' },
      { label: 'Charging time', value: '180 minutes' },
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
      "The fastest trimmer ROVRA makes. A 13,000 RPM Vector motor and a wide T-blade give Voron the speed for hairline work, edge-ups and detail that needs a steady hand at pace, backed by three hours of runtime per charge.",
    highlights: [
      '13,000 RPM Vector motor — the fastest ROVRA trimmer',
      'T-Wide blade with 0-gap adjustment',
      '180-minute working time, 120-minute recharge',
      'Ideal for hairline work and fast edge-ups',
    ],
    specs: [
      { label: 'Motor', value: '13,000 RPM · Vector' },
      { label: 'Blade', value: 'T-Wide, 0-gap adjustable' },
      { label: 'Working time', value: '180 minutes' },
      { label: 'Charging time', value: '120 minutes' },
    ],
    tags: ['Cordless', 'Precision tip'],
    image: img('trimmers-voron.jpg'),
    images: gallery('trimmers-voron', img('trimmers-voron.jpg')),
  },
  {
    id: 'trimmers-xtrim',
    name: 'ROVRA X-Trim',
    category: 'trimmers',
    spec: '6,500 RPM · Rotary motor · T-Wide blade',
    description:
      "X-Trim runs a rotary motor at 6,500 RPM with a wide T-blade — a dependable everyday detailer for lineups, necklines and beard work that doesn't need to chase the top-end RPM figures to get the job done reliably, shift after shift.",
    highlights: [
      '6,500 RPM rotary motor for everyday detail work',
      'T-Wide blade with 0-gap adjustment',
      '120-minute working time, 60-minute quick recharge',
      'Reliable across lineups, necklines and beards',
    ],
    specs: [
      { label: 'Motor', value: '6,500 RPM · Rotary' },
      { label: 'Blade', value: 'T-Wide, 0-gap adjustable' },
      { label: 'Working time', value: '120 minutes' },
      { label: 'Charging time', value: '60 minutes' },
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
    spec: '8,800 RPM · Crunch blade · Gold Titanium foil',
    description:
      "X-Shave V2 steps up to 8,800 RPM and a Crunch-technology blade behind its Gold Titanium foil, built for barbers who need a dependable bald finish on demand. It ships with a charging stand and runs two hours per charge.",
    highlights: [
      '8,800 RPM motor with Crunch blade technology',
      'Gold Titanium foil for a close, comfortable finish',
      '120-minute working time, 180-minute recharge',
      'Charging stand included for the station',
    ],
    specs: [
      { label: 'Motor', value: '8,800 RPM' },
      { label: 'Blade', value: 'Crunch technology' },
      { label: 'Foil', value: 'Gold Titanium' },
      { label: 'Battery', value: 'Lithium-ion' },
      { label: 'Working time', value: '120 minutes' },
      { label: 'Charging time', value: '180 minutes' },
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
      "Horus is built around a 110,000 RPM motor and 1,600W of power, with active ionic technology that conditions hair as it dries and three heat and speed settings to match any texture. The black and gold finish is designed to sit on the station, not hide in a drawer.",
    highlights: [
      '110,000 RPM motor with 1,600W of power',
      'Active ionic technology conditions as it dries',
      'Three heat and speed settings',
      'Black/gold finish built for daily professional use',
    ],
    specs: [
      { label: 'Motor speed', value: '110,000 RPM' },
      { label: 'Power', value: '1,600W' },
      { label: 'Technology', value: 'Active ionic' },
      { label: 'Settings', value: '3 heat/speed levels' },
    ],
    tags: ['High-speed', 'Nano-tech'],
    image: img('dryers-horus.jpg'),
    images: gallery('dryers-horus', img('dryers-horus.jpg')),
  },
  {
    id: 'dryers-intense',
    name: 'ROVRA Intense',
    category: 'dryers',
    spec: '110,000 RPM · Brushless · Nano ionic · LED',
    description:
      "Intense runs the same 110,000 RPM figure as Horus but on a brushless motor with nano ionic technology and a built-in LED display, and comes in black or green so a shop can match it to the rest of its ROVRA kit.",
    highlights: [
      '110,000 RPM brushless motor for long-term durability',
      'Nano ionic technology for smoother, faster drying',
      'Built-in LED display',
      'Available in Black or Green',
    ],
    specs: [
      { label: 'Motor speed', value: '110,000 RPM' },
      { label: 'Motor type', value: 'Brushless' },
      { label: 'Technology', value: 'Nano ionic' },
      { label: 'Display', value: 'LED' },
      { label: 'Colours', value: 'Black, Green' },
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
