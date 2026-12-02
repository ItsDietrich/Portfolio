import { Fragment, useEffect, useRef, type CSSProperties } from 'react'
import { photo } from './data'

// Hero = F (giant name + signal) + M (annotated photo) + P (centered, marquee behind).

const CALLOUTS = [
  { n: '01', t: 'Firmware', d: 'C/C++, FreeRTOS', side: 'l', y: 14 },
  { n: '02', t: 'Hardware', d: 'ESP32, STM32, Pi', side: 'l', y: 62 },
  { n: '03', t: 'Edge AI', d: 'OpenCV, PyTorch', side: 'r', y: 34 },
  { n: '04', t: 'Teaching', d: 'College instructor', side: 'r', y: 82 },
]

const MARQUEE = [
  'Embedded systems · IoT · Edge AI · Robotics · ',
  'Firmware · Computer vision · Sensors · Teaching · ',
]

// Wraps each word in a mask so it can slide up into place.
function Words({ text, start = 0 }: { text: string; start?: number }) {
  return text.split(' ').map((w, i) => (
    <Fragment key={i}>
      <span className="w">
        <span style={{ '--i': start + i } as CSSProperties}>{w}</span>
      </span>{' '}
    </Fragment>
  ))
}

// Oscilloscope-style trace: a carrier plus a travelling burst.
// ponytail: runs every frame even off-screen; pause with IntersectionObserver if it ever shows up in profiling.
function Wave() {
  const path = useRef<SVGPathElement>(null)
  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let id = 0
    const draw = (ms: number) => {
      const t = ms / 600
      let d = ''
      for (let x = 0; x <= 1000; x += 5) {
        const y = 100 + 54 * Math.sin(x / 38 + t) * Math.exp(-((x - 620) ** 2) / 90000) + 14 * Math.sin(x / 9 + t * 2)
        d += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1)
      }
      path.current?.setAttribute('d', d)
      if (!still) id = requestAnimationFrame(draw)
    }
    id = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(id)
  }, [])
  return (
    <svg className="wave" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden>
      <path ref={path} fill="none" stroke="var(--accent)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function Hero() {
  return (
    <header className="hero" id="top">
      <div className="marquee" aria-hidden>
        {MARQUEE.map((m) => (
          <div key={m}>
            <span>
              {m}
              {m}
            </span>
          </div>
        ))}
      </div>

      <div className="fig">
        <figure className={`ph${photo ? '' : ' empty'}`}>
          {photo ? <img src={photo} alt="Portrait of Dietrich Dait" /> : <span className="frame-note">Photo</span>}
        </figure>
        <ul className="callouts">
          {CALLOUTS.map((c, i) => (
            <li key={c.n} className={`co co-${c.side}`} style={{ top: `${c.y}%`, '--i': i } as CSSProperties}>
              <span className="co-text">
                <b>
                  {c.n} {c.t}
                </b>
                <em>{c.d}</em>
              </span>
              <span className="ln" aria-hidden />
            </li>
          ))}
        </ul>
        <div className="dim" aria-hidden>
          <span>Engineer · Instructor</span>
        </div>
      </div>

      <div className="name">
        <Wave />
        <h1>
          <Words text="Dietrich Dait" />
        </h1>
      </div>
      <p className="hero-sub">
        I build connected devices end to end: sensors, firmware, models at the edge, and the software that puts the data
        to use.
      </p>

      <div className="tb" aria-hidden>
        <span>DWG DD‑01</span>
        <span>Scale 1:1</span>
        <span>Rev A</span>
      </div>
    </header>
  )
}
