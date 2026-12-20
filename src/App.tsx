import { useEffect, useState } from 'react'
import {
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink,
  Outlet,
  useLocation,
  useSearchParams,
} from 'react-router-dom'
import { config, waLink, telLink } from './config'
import { categories, products, type CategoryId } from './data'
import { WhatsAppIcon } from './icons'
import {
  Reveal,
  SectionHead,
  PageHero,
  TrustBar,
  CategoryGrid,
  Featured,
  ProductGrid,
  DistributorBlock,
  ContactBlock,
  CtaBand,
  PerfumeBand,
  WhyUs,
  GreeceBand,
} from './ui'
import { ProductPage } from './ProductPage'

export function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="product/:id" element={<ProductPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="distributor" element={<DistributorPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

/* ----------------------------------------------------------- */

function ScrollToTop() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, search])
  return null
}

/* ----------------------------------------------------------- */

function Layout() {
  const location = useLocation()
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main key={location.pathname} className="page">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

function AnnouncementBar() {
  return (
    <div className="announce">
      <div className="container announce__inner">
        <span>★ {config.role.toUpperCase()}</span>
        <span className="announce__sep">·</span>
        <span>FOR PROFESSIONAL BARBERS — WHATSAPP OR CALL</span>
        <span className="announce__sep">·</span>
        <span className="announce__gr">WE SHIP TO GREECE</span>
      </div>
    </div>
  )
}

function Logo({ light = false }: { light?: boolean }) {
  const [ok, setOk] = useState(true)
  if (!ok) return <span className={`brand__mark ${light ? 'brand__mark--light' : ''}`}>{config.brand}</span>
  return (
    <img
      className={`brand__logo ${light ? 'brand__logo--light' : ''}`}
      src="/img/rovra-logo.png"
      alt={config.brand}
      onError={() => setOk(false)}
    />
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const linkClass = ({ isActive }: { isActive: boolean }) => (isActive ? 'is-current' : '')

  return (
    <header className="nav">
      <div className="nav__inner container">
        <Link to="/" className="brand" onClick={close}>
          <Logo />
          <span className="brand__region">{config.region}</span>
        </Link>

        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          <NavLink to="/" end onClick={close} className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/products" onClick={close} className={linkClass}>
            Shop
          </NavLink>

          <div className="nav__drop">
            <NavLink to="/categories" onClick={close} className={linkClass}>
              Categories <span className="caret" aria-hidden="true">▾</span>
            </NavLink>
            <div className="nav__droppanel">
              {categories.map((c) => (
                <Link
                  key={c.id}
                  to={`/products?category=${c.id}`}
                  className="nav__dropitem"
                  onClick={close}
                >
                  <img src={c.image} alt="" loading="lazy" />
                  <span>{c.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <NavLink to="/about" onClick={close} className={linkClass}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={close} className={linkClass}>
            Contact
          </NavLink>
        </nav>

        <div className="nav__right">
          <a
            className="btn btn--neon btn--sm nav__cta"
            href={waLink()}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon className="btn__icon" /> Enquire
          </a>
          <button
            className="nav__toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}

/* ----------------------------------------------------------- */
/*  HERO CAROUSEL                                              */
/* ----------------------------------------------------------- */

const slides = [
  {
    img: '/img/banners/banner-clippers.jpg',
    eyebrow: 'Clippers',
    title: 'Power & Precision',
    accent: 'In Every Cut',
    text: 'High-torque cordless clippers built for all-day fades — the full ROVRA range, now in Cyprus.',
    ctaTo: '/products?category=clippers',
    ctaLabel: 'Shop clippers',
  },
  {
    img: '/img/banners/banner-dryers.jpg',
    eyebrow: 'Hair Dryers',
    title: 'Salon-Grade',
    accent: 'Airflow',
    text: 'High-speed brushless dryers that cut drying time at the chair without the weight.',
    ctaTo: '/products?category=dryers',
    ctaLabel: 'Shop dryers',
  },
  {
    img: '/img/banners/banner-razors.jpg',
    eyebrow: 'Blades & Razors',
    title: 'Sharp To The',
    accent: 'Last Detail',
    text: 'Straight razors, half blades and replacement blades for a flawless, clean finish.',
    ctaTo: '/products?category=blades',
    ctaLabel: 'Shop blades & razors',
  },
]

function HeroCarousel() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5500)
    return () => clearInterval(t)
  }, [])
  const s = slides[i]

  return (
    <section className="heroc">
      <div className="heroc__slides">
        {slides.map((sl, idx) => (
          <div
            key={idx}
            className={`heroc__slide ${idx === i ? 'is-active' : ''}`}
            style={{ backgroundImage: `url(${sl.img})` }}
            aria-hidden={idx !== i}
          />
        ))}
      </div>
      <div className="heroc__overlay" aria-hidden="true" />

      <div className="container heroc__content">
        <div className="heroc__copy" key={i}>
          <span className="eyebrow eyebrow--neon">{s.eyebrow}</span>
          <h1 className="heroc__title">
            {s.title}
            <span className="heroc__accent">{s.accent}</span>
          </h1>
          <p className="heroc__lead">{s.text}</p>
          <div className="heroc__actions">
            <Link className="btn btn--neon btn--lg" to={s.ctaTo}>
              {s.ctaLabel}
            </Link>
            <a
              className="btn btn--outline-light btn--lg"
              href={waLink()}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon className="btn__icon" /> Check availability
            </a>
          </div>
        </div>
      </div>

      <div className="heroc__dots">
        {slides.map((_, idx) => (
          <button
            key={idx}
            className={idx === i ? 'is-active' : ''}
            onClick={() => setI(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

/* ----------------------------------------------------------- */
/*  PAGES                                                       */
/* ----------------------------------------------------------- */

function Home() {
  return (
    <>
      <HeroCarousel />
      <TrustBar />
      <GreeceBand />
      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow="The range" title="Shop by category" />
          <CategoryGrid />
          <div className="center-cta">
            <Link className="btn btn--outline-dark btn--lg" to="/products">
              View all products →
            </Link>
          </div>
        </div>
      </section>
      <Featured />
      <WhyUs />
      <PerfumeBand />
      <CtaBand />
    </>
  )
}

/* ----------------------------------------------------------- */

function ProductsPage() {
  const [params, setParams] = useSearchParams()
  const active = (params.get('category') as CategoryId | null) ?? 'all'

  const setFilter = (f: CategoryId | 'all') => {
    if (f === 'all') setParams({})
    else setParams({ category: f })
  }

  const shown = active === 'all' ? products : products.filter((p) => p.category === active)

  return (
    <>
      <PageHero
        eyebrow="Catalogue"
        title="Shop the range"
        sub="Tap any product to check availability and price — we reply on WhatsApp. No public pricing."
      />
      <section className="section">
        <div className="container">
          <div className="filters">
            <button
              className={`chip ${active === 'all' ? 'is-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                className={`chip ${active === c.id ? 'is-active' : ''}`}
                onClick={() => setFilter(c.id)}
              >
                {c.name}
              </button>
            ))}
          </div>
          <ProductGrid items={shown} />
        </div>
      </section>
      <CtaBand />
    </>
  )
}

/* ----------------------------------------------------------- */

function CategoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="The range"
        title="Categories"
        sub="Browse the full ROVRA line-up by category. Tap a category to see the products."
      />
      <section className="section section--paper">
        <div className="container">
          <CategoryGrid />
        </div>
      </section>
      <CtaBand />
    </>
  )
}

/* ----------------------------------------------------------- */

function DistributorPage() {
  return (
    <>
      <PageHero
        eyebrow="For professionals"
        title="ROVRA for professional barbers"
        sub="The official, exclusive ROVRA distributor for Cyprus — for barbers and salons who want exceptional results."
      />
      <section className="section">
        <DistributorBlock />
      </section>
      <TrustBar />
      <CtaBand />
    </>
  )
}

/* ----------------------------------------------------------- */

const aboutStats = [
  { k: '8', v: 'Product categories' },
  { k: '100+', v: 'SKUs in the ROVRA range' },
  { k: '1', v: 'Exclusive distributor in Cyprus' },
]

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="ROVRA, now in Cyprus"
        sub="Professional barber tools, supplied and supported locally."
      />
      <section className="section">
        <div className="container about">
          <Reveal className="about__lead">
            <p>
              ROVRA builds professional-grade barber tools — precision clippers, trimmers, shavers,
              hair dryers, scissors and accessories, all under the promise of{' '}
              <strong>Precision. Power. Performance.</strong>
            </p>
            <p>
              As the <strong>official exclusive distributor in {config.region}</strong>, we bring the
              full ROVRA range to local professionals. Every item is backed by
              manufacturer warranty — held in local stock so you don't wait on overseas shipping.
            </p>
            <p>
              We sell to professionals only: barbers and salons who use the tools in their own work. Pricing is shared
              privately, and availability is always one WhatsApp message or phone call away.
            </p>
          </Reveal>
          <div className="about__stats">
            {aboutStats.map((st, idx) => (
              <Reveal key={st.v} delay={idx * 90}>
                <div className="about__stat">
                  <span className="about__k">{st.k}</span>
                  <span className="about__v">{st.v}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Featured />
      <CtaBand />
    </>
  )
}

/* ----------------------------------------------------------- */

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Check availability & price"
        sub="No online checkout — reach us directly and we'll sort availability for you."
      />
      <section className="section">
        <div className="container">
          <ContactBlock />
          <div className="contact__meta">
            <div>
              <h4>Hours</h4>
              <p>{config.hours}</p>
            </div>
            <div>
              <h4>Our shop</h4>
              <p>{config.city}</p>
            </div>
            <div>
              <h4>Professionals only</h4>
              <p>Barbers · Barbershops · Salons</p>
            </div>
          </div>
        </div>
      </section>
      <GreeceBand />
    </>
  )
}

/* ----------------------------------------------------------- */

function NotFound() {
  return (
    <section className="section notfound">
      <div className="container">
        <h1>404</h1>
        <p>That page doesn't exist.</p>
        <Link className="btn btn--neon btn--lg" to="/">
          Back to home
        </Link>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------- */

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="brand">
            <Logo light />
            <span className="brand__region">{config.region}</span>
          </div>
          <p>{config.role}.</p>
          <p className="footer__tag">{config.tagline}</p>
        </div>
        <div className="footer__cols">
          <div className="footer__col">
            <h4>Explore</h4>
            <Link to="/products">Shop</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer__col">
            <h4>Top categories</h4>
            {categories.slice(0, 4).map((c) => (
              <Link to={`/products?category=${c.id}`} key={c.id}>
                {c.name}
              </Link>
            ))}
          </div>
          <div className="footer__col">
            <h4>Contact</h4>
            <a href={waLink()} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={telLink()}>{config.phoneDisplay}</a>
            <a href={`mailto:${config.email}`}>{config.email}</a>
            <span className="footer__muted">{config.city}</span>
          </div>
        </div>
      </div>
      <div className="container footer__fine">
        © {new Date().getFullYear()} {config.legalName}, operated by {config.company}. ROVRA is a trademark of its respective owner.
        Independent authorised distributor for Cyprus.
        <br />
        {config.company} · Registered in Cyprus, no. {config.regNo} · VAT no. {config.vatNo} · Registered office: {config.registeredOffice}
      </div>
    </footer>
  )
}

function FloatingWhatsApp() {
  return (
    <a className="fab" href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <WhatsAppIcon className="fab__icon" />
    </a>
  )
}
