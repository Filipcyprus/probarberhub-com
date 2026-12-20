import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { config, waLink, telLink } from './config'
import { categories, products } from './data'
import { WhatsAppIcon, PhoneIcon } from './icons'
import { ProductGrid, CtaBand, Reveal } from './ui'

export function ProductPage() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)
  const [active, setActive] = useState(0)

  useEffect(() => {
    setActive(0)
  }, [id])

  if (!product) {
    return (
      <section className="section notfound">
        <div className="container">
          <h1>404</h1>
          <p>That product doesn't exist.</p>
          <Link className="btn btn--neon btn--lg" to="/products">
            Back to shop
          </Link>
        </div>
      </section>
    )
  }

  const cat = categories.find((c) => c.id === product.category)!
  const gallery = product.images.length ? product.images : [product.image]
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)

  return (
    <>
      <div className="container crumb">
        <Link to="/">Home</Link> <span>/</span> <Link to="/products">Shop</Link> <span>/</span>{' '}
        <Link to={`/products?category=${cat.id}`}>{cat.name}</Link> <span>/</span>{' '}
        <span className="crumb__current">{product.name}</span>
      </div>

      <section className="pdp">
        <div className="container pdp__inner">
          <Reveal className="pdp__gallery">
            <div className="pdp__main">
              <img src={gallery[active]} alt={product.name} />
              <span className="prod-card__badge pdp__badge">{cat.name}</span>
            </div>
            {gallery.length > 1 && (
              <div className="pdp__thumbs">
                {gallery.map((src, i) => (
                  <button
                    key={src}
                    className={`pdp__thumb ${i === active ? 'is-active' : ''}`}
                    onClick={() => setActive(i)}
                    aria-label={`Photo ${i + 1}`}
                  >
                    <img src={src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </Reveal>

          <Reveal className="pdp__info" delay={100}>
            <h1>{product.name}</h1>
            <p className="pdp__spec">{product.spec}</p>
            <p className="pdp__desc">{product.description}</p>

            <ul className="pdp__highlights">
              {product.highlights.map((h) => (
                <li key={h}>
                  <span className="dot" />
                  {h}
                </li>
              ))}
            </ul>

            {product.specs && product.specs.length > 0 && (
              <div className="pdp__specs">
                <h2>Specifications</h2>
                <dl>
                  {product.specs.map((s) => (
                    <div className="pdp__specrow" key={s.label}>
                      <dt>{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="pdp__tags">
              {product.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>

            <div className="pdp__notice">No public pricing — request stock &amp; trade terms below.</div>

            <div className="pdp__actions">
              <a
                className="btn btn--neon btn--lg"
                href={waLink(product.name)}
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

      {related.length > 0 && (
        <section className="section section--paper">
          <div className="container">
            <h2 className="pdp__related-title">More {cat.name}</h2>
            <ProductGrid items={related} />
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}
