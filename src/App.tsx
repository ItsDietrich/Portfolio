import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { contacts, projects, SLOTS, stack, type Project } from './data'
import { Hero } from './Hero'

type Pin = { label: string; group: string }

// True once the element has scrolled into view (fires once).
function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -15% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, inView] as const
}

// Id of the section currently crossing the middle of the viewport.
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}

const SECTIONS = ['work', 'stack', 'about', 'contact']

function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    document.documentElement.dataset.theme
      ? document.documentElement.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches,
  )
  const toggle = () => {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {}
    setDark(!dark)
  }
  return (
    <button className="theme" onClick={toggle} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>
      {dark ? 'Light' : 'Dark'}
    </button>
  )
}

function Row({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  const [ref, inView] = useInView<HTMLElement>()
  return (
    <section id={id} ref={ref} className={`row reveal${inView ? ' in' : ''}`}>
      <h2 className="row-label">{label}</h2>
      <div className="row-body">{children}</div>
    </section>
  )
}

function Chip() {
  const [active, setActive] = useState<string | null>(null)
  const [ref, inView] = useInView<HTMLDivElement>()
  const side =(s: 'L' | 'R'): Pin[] =>
    stack.filter((g) => g.side === s).flatMap((g) => g.items.map((label) => ({ label, group: g.name })))
  const left = side('L')
  const right = [...side('R'), { label: 'GND', group: '' }]
  const rows = Math.max(left.length, right.length)

  const pin = (p: Pin | undefined, r: number, col: 1 | 3) =>
    p && (
      <div
        key={`${col}-${r}`}
        className={`pin pin-${col === 1 ? 'l' : 'r'}${active === null ? '' : active === p.group ? ' on' : ' off'}`}
        style={{ gridRow: r + 1, gridColumn: col, '--i': r } as CSSProperties}
        onMouseEnter={() => p.group && setActive(p.group)}
        onMouseLeave={() => setActive(null)}
      >
        <span className="pin-label">{p.label}</span>
        <span className="lead" />
      </div>
    )

  return (
    <>
      <div className="legend">
        {stack.map((g) => (
          <button
            key={g.name}
            className={active === g.name ? 'on' : ''}
            onMouseEnter={() => setActive(g.name)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(g.name)}
            onBlur={() => setActive(null)}
          >
            {g.name}
          </button>
        ))}
      </div>

      <div ref={ref} className={`chip${inView ? ' in' : ''}`} style={{ gridTemplateRows: `repeat(${rows}, minmax(30px, auto))` }} aria-hidden>
        <div className="body" style={{ gridRow: `1 / span ${rows}` }}>
          <span className="notch" />
        </div>
        {Array.from({ length: rows }, (_, r) => (
          <div key={r} className="nums" style={{ gridRow: r + 1 }}>
            <span>{left[r] ? r + 1 : ''}</span>
            <span>{right[r] ? rows * 2 - r : ''}</span>
          </div>
        ))}
        {Array.from({ length: rows }, (_, r) => [pin(left[r], r, 1), pin(right[r], r, 3)])}
      </div>

      {/* Plain list for screen readers; the chip above is visual only. */}
      <ul className="sr-only">
        {stack.map((g) => (
          <li key={g.name}>
            {g.name}: {g.items.join(', ')}
          </li>
        ))}
      </ul>
    </>
  )
}

function Card({ p, n }: { p?: Project; n: number }) {
  const num = String(n).padStart(2, '0')
  return (
    <article className="card">
      <div className={`frame${p?.image ? '' : ' empty'}`}>
        {p?.image ? <img src={p.image} alt="" loading="lazy" /> : <span className="frame-note">Image</span>}
      </div>
      <div className="card-meta">
        <h3>{p ? p.title : 'Project title'}</h3>
        <span className="card-num">{num}</span>
      </div>
      <p className="card-text">{p ? p.summary : 'Coming soon.'}</p>
      {p && (
        <div className="card-foot">
          <span className="card-tags">{p.tags.join(' · ')}</span>
          <span className="card-links">
            {p.live && <a href={p.live} target="_blank" rel="noopener">Live ↗</a>}
            {p.source && <a href={p.source} target="_blank" rel="noopener">Source ↗</a>}
          </span>
        </div>
      )}
    </article>
  )
}

export default function App() {
  const slots = Array.from({ length: Math.max(SLOTS, projects.length) }, (_, k) => projects[k])
  const current = useActiveSection(SECTIONS)

  return (
    <div className="page">
      <nav className="nav">
        <a href="#top" className="nav-name">Dietrich Dait</a>
        <ul>
          {SECTIONS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={current === id ? 'active' : ''}
                aria-current={current === id ? 'location' : undefined}
              >
                {id[0].toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </nav>

      <main>
        <Hero />

        <Row id="work" label="Work">
          <div className="cards">
            {slots.map((p, k) => (
              <Card key={k} p={p} n={k + 1} />
            ))}
          </div>
        </Row>

        <Row id="stack" label="Stack">
          <Chip />
        </Row>

        <Row id="about" label="About">
          <div className="prose">
            <p className="lead-in">Sensors, firmware, and the software that puts them to use.</p>
            <p>
              Most of my projects start on a breadboard: an ESP32 or STM32, a few sensors, and something that has to
              move or react. From there I write the firmware, add a vision model when the problem needs one, and build
              the dashboard or API that people end up using.
            </p>
            <p>
              I'm also a college instructor. I teach the same systems I build, so what I teach comes from real
              projects, and teaching keeps me sharp on the fundamentals.
            </p>
          </div>
        </Row>

        <Row id="contact" label="Contact">
          <ul className="links">
            {contacts.map((c) => (
              <li key={c.label}>
                <span className="links-label">{c.label}</span>
                {c.href ? (
                  <a href={c.href} target="_blank" rel="noopener">
                    {c.value} <span aria-hidden>↗</span>
                  </a>
                ) : (
                  <span className="muted">Coming soon</span>
                )}
              </li>
            ))}
          </ul>
        </Row>
      </main>

      <footer className="foot">
        <span>© 2026 Dietrich Dait</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  )
}
