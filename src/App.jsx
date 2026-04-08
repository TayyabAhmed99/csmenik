import { useCallback, useEffect, useRef, useState } from 'react'

const TELEGRAM_URL =
  import.meta.env.VITE_TELEGRAM_URL || 'https://t.me/your_csm_bot'

/** Banner in `public/` — override with e.g. VITE_HERO_IMAGE=/coming-bg.png */
const HERO_BG =
  import.meta.env.VITE_HERO_IMAGE || '/hero-bg.png'

/** Final CTA band — defaults to same art as hero; set VITE_CTA_IMAGE for a different file */
const CTA_BG =
  import.meta.env.VITE_CTA_IMAGE || HERO_BG

/** e.g. VITE_LOCATIONS_MAP=/map.png (file in public/) or absolute URL */
const LOCATIONS_MAP = (import.meta.env.VITE_LOCATIONS_MAP || '').trim()

const navLinks = [
  { href: '#how', label: 'How it works' },
  { href: '#locations', label: 'Locations' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
]

const steps = [
  {
    title: 'Book on Telegram',
    text: 'Tell us your travel dates, pickup point, and how many bags — all in a quick chat.',
  },
  {
    title: 'We collect your bags',
    text: 'Our team meets you at the airport, hotel, or a agreed spot and securely receives your luggage.',
  },
  {
    title: 'Store or forward',
    text: 'We store bags in a monitored facility or coordinate delivery when and where you need them.',
  },
  {
    title: 'Travel light',
    text: 'Explore hands-free. We return or hand off your bags on time for your next leg.',
  },
]

const pricingPlans = [
  {
    name: 'Short stop',
    price: 'From €12',
    period: '/ bag / day',
    bullets: ['Ideal for day trips', 'Same-city handoff', 'Basic insurance info via bot'],
    featured: false,
  },
  {
    name: 'City break',
    price: 'From €9',
    period: '/ bag / day (3+ days)',
    bullets: ['Priority support on Telegram', 'Flexible pickup windows', 'Photo check-in optional'],
    featured: true,
  },
  {
    name: 'Group / family',
    price: 'Custom',
    period: 'quote in chat',
    bullets: ['Multiple bags & routes', 'Event & tour coordination', 'Dedicated logistics window'],
    featured: false,
  },
]

const trustPoints = [
  {
    title: 'Secure handling',
    text: 'Sealed handoffs, tagged inventory, and monitored storage principles.',
  },
  {
    title: 'Reliable timing',
    text: 'Windows agreed up front; updates pushed in Telegram when status changes.',
  },
  {
    title: 'Built for tourists',
    text: 'Made for tight connections, checkout gaps, and “I don’t want to drag a suitcase” days.',
  },
  {
    title: 'Simple pricing',
    text: 'Clear day rates and bundles — no surprise fees hidden in fine print.',
  },
]

const faqItems = [
  {
    q: 'Is my luggage insured?',
    a: 'Coverage details depend on your route and service tier. Final terms are confirmed in Telegram before you pay through the bot’s flow.',
  },
  {
    q: 'Where can you pick up or deliver?',
    a: 'We operate in major hubs and tourist zones listed in the bot. If your spot is borderline, message us and we’ll confirm feasibility.',
  },
  {
    q: 'How far in advance should I book?',
    a: 'Same-day may be possible in peak season; we recommend at least 24–48 hours for guaranteed windows.',
  },
  {
    q: 'What if my flight is delayed?',
    a: 'Reply in Telegram with your new ETA. We reschedule handoffs when it’s safe and practical for the crew.',
  },
  {
    q: 'Do I need to install anything besides Telegram?',
    a: 'No separate app is required for booking — Telegram is the primary channel for this funnel.',
  },
]

function TelegramButton({ children, variant = 'primary', className = '', size = 'default', ...rest }) {
  const variantClass =
    variant === 'ghost' ? 'btn--ghost' : variant === 'white' ? 'btn--cta-white' : 'btn--primary'
  return (
    <a
      className={`btn ${variantClass} ${size === 'lg' ? 'btn--lg' : ''} ${className}`.trim()}
      href={TELEGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      {...rest}
    >
      {children}
    </a>
  )
}

function MenuIcon() {
  return (
    <svg className="nav__menu-icon" width={24} height={24} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        d="M4 7h16M4 12h16M4 17h16"
      />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg className="nav__close-icon" width={22} height={22} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        d="M6 6l12 12M18 6L6 18"
      />
    </svg>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuBtnRef = useRef(null)
  const closeBtnRef = useRef(null)
  const drawerRef = useRef(null)

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    queueMicrotask(() => menuBtnRef.current?.focus())
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
      queueMicrotask(() => closeBtnRef.current?.focus())
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const el = drawerRef.current
    if (!el) return
    if (menuOpen) el.removeAttribute('inert')
    else el.setAttribute('inert', '')
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, closeMenu])

  return (
    <>
      <a href="#main" className="sr-only">
        Skip to content
      </a>

      <header className="nav">
        <div className="container nav__inner">
          <a href="#" className="nav__logo" aria-label="CSM home" onClick={closeMenu}>
            <img src="/logo.png" alt="CSM" width={200} height={60} />
          </a>
          <nav className="nav__links" aria-label="Primary">
            {navLinks.map(({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="nav__toolbar">
            <TelegramButton className="nav__cta" aria-label="Start on Telegram">
              <span className="nav__cta-label nav__cta-label--desktop">Start on Telegram</span>
              <span className="nav__cta-label nav__cta-label--mobile">Telegram</span>
            </TelegramButton>
            <button
              ref={menuBtnRef}
              type="button"
              className="nav__menu-btn"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span className="sr-only">Open menu</span>
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`nav__backdrop ${menuOpen ? 'is-open' : ''}`}
        aria-hidden="true"
        onClick={closeMenu}
      />

      <div
        ref={drawerRef}
        id="site-menu"
        className={`nav__drawer ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!menuOpen}
      >
        <div className="nav__drawer-header">
          <a href="#" className="nav__drawer-logo" aria-label="CSM home" onClick={closeMenu}>
            <img src="/logo.png" alt="" width={200} height={60} />
          </a>
          <button
            ref={closeBtnRef}
            type="button"
            className="nav__drawer-close"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <CloseIcon />
          </button>
        </div>
        <nav className="nav__drawer-nav" aria-label="Mobile primary">
          {navLinks.map(({ href, label }) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <TelegramButton className="nav__drawer-cta" aria-label="Start on Telegram" onClick={closeMenu}>
            Start on Telegram
          </TelegramButton>
        </nav>
      </div>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__media" aria-hidden="true">
            <img
              src={HERO_BG}
              alt=""
              className="hero__img"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="hero__scrim" aria-hidden="true" />
          <div className="container hero__inner">
            <div className="hero__content">
              <span className="hero__eyebrow">Luggage &amp; tourist logistics</span>
              <h1 id="hero-title" className="hero__title">
                Your bags handled. Your trip, unburdened.
              </h1>
              <p className="hero__desc">
                CSM collects, stores, and delivers luggage for travellers — so you can move through
                cities and connections without dragging suitcases everywhere.
              </p>
              <div className="hero__actions">
                <TelegramButton variant="white" size="lg">
                  Start on Telegram
                </TelegramButton>
                <a className="btn btn--ghost" href="#how">
                  See how it works
                </a>
              </div>
              <p className="hero__note">No web booking flow — everything starts in our Telegram bot.</p>
            </div>
          </div>
        </section>

        <section id="how" className="section section--muted" aria-labelledby="how-title">
          <div className="container">
            <div className="section__header">
              <h2 id="how-title" className="section__title">
                How it works
              </h2>
              <p className="section__subtitle">
                Four simple steps from chat to handoff — built for busy travel days.
              </p>
            </div>
            <div className="steps">
              {steps.map((s, i) => (
                <article key={s.title} className="step-card">
                  <span className="step-card__num">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="locations" className="section" aria-labelledby="loc-title">
          <div className="container">
            <div className="section__header">
              <h2 id="loc-title" className="section__title">
                Where we operate
              </h2>
              <p className="section__subtitle">
                Coverage is expanding — confirm your exact pickup in Telegram for the latest service map.
              </p>
            </div>
            <div className="locations__grid">
              {LOCATIONS_MAP ? (
                <figure className="locations-map">
                  <img
                    src={LOCATIONS_MAP}
                    alt="Map showing CSM hub cities and service corridors"
                    className="locations-map__img"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ) : (
                <div className="map-placeholder" role="img" aria-label="Service area map placeholder">
                  Map: hub cities &amp; corridors (placeholder)
                </div>
              )}
              <div className="location-list">
                <h3>Example service zones</h3>
                <ul>
                  <li>International airport terminals &amp; adjoining hotels</li>
                  <li>Central train stations &amp; selected districts</li>
                  <li>Major conference &amp; event venues (on request)</li>
                  <li>Curated hotel partners for seamless drop-off</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="section section--muted" aria-labelledby="price-title">
          <div className="container">
            <div className="section__header">
              <h2 id="price-title" className="section__title">
                Pricing
              </h2>
              <p className="section__subtitle">
                Indicative rates to set expectations — your bot conversation confirms the quote.
              </p>
            </div>
            <div className="pricing">
              {pricingPlans.map((plan) => (
                <article
                  key={plan.name}
                  className={`price-card${plan.featured ? ' price-card--featured' : ''}`}
                >
                  {plan.featured && <span className="price-card__badge">Popular</span>}
                  <h3>{plan.name}</h3>
                  <p className="price-card__price">
                    {plan.price} <span>{plan.period}</span>
                  </p>
                  <ul>
                    {plan.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <TelegramButton variant={plan.featured ? 'primary' : 'ghost'}>
                    Get quote
                  </TelegramButton>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="trust-title">
          <div className="container">
            <div className="section__header">
              <h2 id="trust-title" className="section__title">
                Why travellers trust CSM
              </h2>
              <p className="section__subtitle">
                Straightforward logistics with a service mindset — security, clarity, and speed.
              </p>
            </div>
            <div className="trust-grid">
              {trustPoints.map((t) => (
                <div key={t.title} className="trust-item">
                  <strong>{t.title}</strong>
                  <p>{t.text}</p>
                </div>
              ))}
            </div>
            <div className="testimonials">
              <blockquote className="quote">
                <p>
                  “We dropped our bags after checkout and had a full day without worrying about
                  lockers. Handoff at the station was punctual.”
                </p>
                <footer>— Marina &amp; Leo, city break</footer>
              </blockquote>
              <blockquote className="quote">
                <p>
                  “The Telegram thread had everything: pickup window, photo of the tagged bags, and a
                  single price. Exactly the low-friction experience we wanted.”
                </p>
                <footer>— Jonas, tour organiser</footer>
              </blockquote>
            </div>
          </div>
        </section>

        <section id="faq" className="section section--muted" aria-labelledby="faq-title">
          <div className="container">
            <div className="section__header">
              <h2 id="faq-title" className="section__title">
                FAQ
              </h2>
              <p className="section__subtitle">
                Quick answers on safety, process, and what happens in Telegram.
              </p>
            </div>
            <div className="faq-list">
              {faqItems.map((item) => (
                <details key={item.q} className="faq-item">
                  <summary>{item.q}</summary>
                  <p className="faq-answer">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-final" aria-labelledby="cta-final-title">
          <div className="cta-final__media" aria-hidden="true">
            <img
              src={CTA_BG}
              alt=""
              className="cta-final__img"
              decoding="async"
            />
          </div>
          <div className="cta-final__scrim" aria-hidden="true" />
          <div className="container cta-final__inner">
            <h2 id="cta-final-title">Ready to travel lighter?</h2>
            <p>Open Telegram, share your itinerary, and we’ll handle the heavy lifting.</p>
            <TelegramButton variant="white" size="lg">
              Start on Telegram
            </TelegramButton>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>
            © {new Date().getFullYear()} CSM — Luggage &amp; tourist logistics.{' '}
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
              Telegram
            </a>
          </p>
        </div>
      </footer>
    </>
  )
}
