import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { config, waLink, telLink } from './config'
import { categories, products, type Product } from './data'
import { WhatsAppIcon, PhoneIcon } from './icons'

/* -------- Reveal on scroll -------- */
export function Reveal({
  children,
  className = '',
  delay = 0,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li'
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVis(true)
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const Tag = as as any
  return (
    <Tag
      ref={ref}
      className={`reveal ${vis ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

/* -------- Section heading -------- */
export function SectionHead({
  eyebrow,
  title,
  sub,
  align = 'center',
  light = false,
}: {
  eyebrow: string
  title: string
  sub?: string
  align?: 'center' | 'left'
  light?: boolean
}) {
  return (
    <div className={`sec-head sec-head--${align} ${light ? 'sec-head--light' : ''}`}>
      <span className="eyebrow eyebrow--green">{eyebrow}</span>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  )
}

/* -------- Interior page header -------- */
export function PageHero({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string
  title: string
  sub?: string
}) {
  return (
    <section className="pagehero">
      <div className="pagehero__bg" aria-hidden="true" />
      <div className="container pagehero__inner">
        <span className="eyebrow eyebrow--green">{eyebrow}</span>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
    </section>
  )
}

/* -------- Trust bar -------- */
const trust = [
  { k: 'Try Before You Buy', v: 'We pass by so you can test the tools' },
  { k: 'Local Stock', v: 'Held in Cyprus, ready when you need it' },
  { k: 'Pro Pricing', v: 'For professionals, shared privately' },
  { k: 'Expert Support', v: 'Spares & after-sales, one message away' },
]

export function TrustBar() {
  return (
    <section className="trustbar">
      <div className="container trustbar__grid">
        {trust.map((t) => (
          <div className="trustbar__item" key={t.k}>
            <span className="trustbar__k">{t.k}</span>
            <span className="trustbar__v">{t.v}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/* -------- Category grid -------- */
export function CategoryGrid({ dark = true }: { dark?: boolean }) {
  return (
    <div className="cats">
      {categories.map((c, i) => (
        <Reveal key={c.id} delay={i * 60}>
          <Link to={`/products?category=${c.id}`} className={`cat ${dark ? '' : 'cat--light'}`}>
            <div className="cat__media">
              <img src={c.image} alt={c.name} loading="lazy" />
            </div>
            <div className="cat__label">
              <h3>
                {c.name}
                <sup className="cat__count">{products.filter((p) => p.category === c.id).length}</sup>
              </h3>
              <span className="cat__arrow">→</span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

/* -------- Featured product -------- */
const featuredSpecs = [
  'Vector motor, up to 10,000 RPM',
  'Faper blade, 0.3 to 1.0 mm',
  '5-click length lever',
  'About 120 minutes per charge',
  'Aluminium lower body',
]

export function Featured() {
  return (
    <section className="featured">
      <div className="container featured__inner">
        <Reveal className="featured__media">
          <img src="/img/products/clippers-supercut.jpg" alt="ROVRA Supercut Clipper" />
        </Reveal>
        <Reveal className="featured__body" delay={120}>
          <span className="eyebrow eyebrow--green">Featured</span>
          <h2 className="featured__title">Precision. Power. Performance.</h2>
          <p className="featured__name">ROVRA Supercut Clipper — 10,000 RPM</p>
          <p className="featured__desc">
            The flagship fade machine: a quiet high-speed motor, a Faper blade and a lever that
            steps the length as you work. Available in lime, black and white.
          </p>
          <ul className="featured__specs">
            {featuredSpecs.map((s) => (
              <li key={s}>
                <span className="dot" />
                {s}
              </li>
            ))}
          </ul>
          <div className="featured__actions">
            <a
              className="btn btn--neon btn--lg"
              href={waLink('ROVRA Supercut Clipper')}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon className="btn__icon" /> Request availability
            </a>
            <a className="btn btn--outline-dark btn--lg" href={telLink()}>
              <PhoneIcon className="btn__icon" /> {config.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* -------- Product card + grid -------- */
export function ProductCard({ p }: { p: Product }) {
  const cat = categories.find((c) => c.id === p.category)!
  return (
    <article className="prod-card">
      <Link to={`/product/${p.id}`} className="prod-card__link">
        <div className="prod-card__media">
          <img src={p.image} alt={p.name} loading="lazy" />
          <span className="prod-card__badge">{cat.name}</span>
        </div>
        <div className="prod-card__titlewrap">
          <h3>{p.name}</h3>
          <p className="prod-card__spec">{p.spec}</p>
        </div>
      </Link>
      <div className="prod-card__body">
        <p className="prod-card__desc">{p.description}</p>
        <div className="prod-card__tags">
          {p.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        <div className="prod-card__actions">
          <a className="btn btn--neon btn--sm" href={waLink(p.name)} target="_blank" rel="noreferrer">
            <WhatsAppIcon className="btn__icon" /> Availability
          </a>
          <a className="btn btn--outline-dark btn--sm" href={telLink()}>
            <PhoneIcon className="btn__icon" /> Call
          </a>
        </div>
      </div>
    </article>
  )
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="prod-grid">
      {items.map((p, i) => (
        <Reveal key={p.id} delay={(i % 3) * 80}>
          <ProductCard p={p} />
        </Reveal>
      ))}
    </div>
  )
}

/* -------- Distributor perks -------- */
const perks = [
  {
    title: 'Exclusive & official',
    body: 'We are the sole authorised ROVRA distributor in Cyprus — every tool comes with manufacturer warranty.',
  },
  {
    title: 'Professional pricing',
    body: 'For barbers and salons who use the tools in their own work. Prices are shared privately on request, never listed publicly.',
  },
  {
    title: 'Local stock & fast supply',
    body: 'Held in Cyprus for quick turnaround — no long waits or overseas shipping headaches for professionals who need tools now.',
  },
  {
    title: 'Real support',
    body: 'Spares, replacement blades and after-sales help from people who actually use the gear. One WhatsApp away.',
  },
]

export function DistributorBlock() {
  return (
    <div className="container dist">
      <div className="dist__intro">
        <SectionHead
          eyebrow="Why partner with us"
          title="The official ROVRA channel in Cyprus"
          sub="Built for professionals — priced privately, supported locally."
          align="left"
        />
        <div className="dist__actions">
          <a className="btn btn--neon btn--lg" href={waLink()} target="_blank" rel="noreferrer">
            <WhatsAppIcon className="btn__icon" /> Open a professional account
          </a>
          <a className="btn btn--outline-dark btn--lg" href={telLink()}>
            <PhoneIcon className="btn__icon" /> {config.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="dist__grid">
        {perks.map((p, i) => (
          <Reveal key={p.title} delay={i * 80}>
            <div className="perk">
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

/* -------- Contact block -------- */
export function ContactBlock() {
  return (
    <div className="contact">
      <a className="contact__card contact__card--wa" href={waLink()} target="_blank" rel="noreferrer">
        <WhatsAppIcon className="contact__icon" />
        <span className="contact__label">WhatsApp</span>
        <span className="contact__value">{config.phoneDisplay}</span>
        <span className="contact__hint">Fastest — tap to message us</span>
      </a>
      <a className="contact__card" href={telLink()}>
        <PhoneIcon className="contact__icon" />
        <span className="contact__label">Call</span>
        <span className="contact__value">{config.phoneDisplay}</span>
        <span className="contact__hint">{config.hours}</span>
      </a>
      <a className="contact__card" href={`mailto:${config.email}`}>
        <span className="contact__icon contact__icon--em">@</span>
        <span className="contact__label">Email</span>
        <span className="contact__value">{config.email}</span>
        <span className="contact__hint">{config.city}</span>
      </a>
    </div>
  )
}

/* -------- CTA band -------- */
/* Shipping to Greece, with the BoxNow loss limit */
export function GreeceBand() {
  return (
    <section className="greece">
      <div className="container greece__inner">
        <div className="greece__main">
          <span className="eyebrow">Delivery to Greece</span>
          <h2>We ship to Greece</h2>
          <p>Professional barbers in Greece can order ROVRA from us, delivered by BoxNow.</p>
          <a className="btn btn--neon btn--lg" href={waLink('delivery to Greece')} target="_blank" rel="noreferrer">
            <WhatsAppIcon className="btn__icon" /> Order to Greece
          </a>
          <details className="greece__terms">
            <summary>Terms and conditions</summary>
            <p>
              If a parcel sent with BoxNow is lost, we can only refund up to €100 of its value, due to BoxNow’s
              terms and conditions.
            </p>
            <p>Please consider this before placing an order worth more than €100.</p>
          </details>
        </div>
      </div>
    </section>
  )
}

/* Why barbers buy from us */
const reasons = [
  { k: '5-star customer service', v: 'Quick answers, honest advice and real help after you buy.' },
  { k: 'Call the owner', v: 'No call centre. Call the owner directly, at reasonable hours.' },
  { k: 'Always with you', v: 'We stay with you for spares, after-sales and anything you need.' },
  { k: 'WhatsApp anytime', v: 'Send a message whenever it suits you and we will get back to you.' },
]

export function WhyUs() {
  return (
    <section className="section why">
      <div className="container">
        <SectionHead eyebrow="Why ROVRA Cyprus" title="What makes us great?" />
        <div className="why__stars" aria-hidden="true">★★★★★</div>
        <div className="why__grid">
          {reasons.map((r) => (
            <div className="why__card" key={r.k}>
              <h3>{r.k}</h3>
              <p>{r.v}</p>
            </div>
          ))}
        </div>
        <div className="why__actions">
          <a className="btn btn--neon btn--lg" href={telLink()}>
            <PhoneIcon className="btn__icon" /> Call the owner
          </a>
          <a className="btn btn--outline-dark btn--lg" href={waLink()} target="_blank" rel="noreferrer">
            <WhatsAppIcon className="btn__icon" /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  )
}

/* Arabic perfumes, supplied through our sister site */
export function PerfumeBand() {
  return (
    <section className="perfume">
      <div className="container perfume__inner">
        <div>
          <span className="eyebrow eyebrow--neon">Dubai Aromas</span>
          <h2>Want to stock Arabic perfumes in your barbershop?</h2>
          <p>Call us, or visit dubaiaromas.cy to see the range.</p>
        </div>
        <div className="perfume__actions">
          <a className="btn btn--neon btn--lg" href="https://dubaiaromas.cy" target="_blank" rel="noreferrer">
            Visit dubaiaromas.cy
          </a>
          <a className="btn btn--outline-light btn--lg" href={telLink()}>
            <PhoneIcon className="btn__icon" /> Call us
          </a>
        </div>
      </div>
    </section>
  )
}

export function CtaBand() {
  return (
    <section className="ctaband">
      <div className="container ctaband__inner">
        <div>
          <h2>Want to try ROVRA tools before you buy?</h2>
          <p>Call us and we'll pass by your barbershop, so you can test them on the job first.</p>
        </div>
        <div className="ctaband__actions">
          <a className="btn btn--dark btn--lg" href={waLink()} target="_blank" rel="noreferrer">
            <WhatsAppIcon className="btn__icon" /> WhatsApp us
          </a>
          <a className="btn btn--outline-ink btn--lg" href={telLink()}>
            <PhoneIcon className="btn__icon" /> {config.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  )
}
