import { ArrowRight } from 'lucide-react'
import { highlights, profile } from '../data/site'
import { Photo, Tilt, stagger } from './ui'

export function Hero() {
  const words = profile.name.split(' ')
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__copy">
            <div className="hero__kicker reveal">
              <span className="live-dot" aria-hidden="true" />
              <span className="label">{profile.kicker}</span>
            </div>

            <h1 className="hero__title">
              {words.map((w, i) => (
                <span key={w} className="word" style={stagger(i)}>
                  <span>{i === words.length - 1 ? <span className="marker is-in">{w}</span> : w}</span>
                  {i < words.length - 1 && ' '}
                </span>
              ))}
            </h1>

            <p className="hero__tagline reveal" style={stagger(2)}>
              {profile.tagline}
            </p>

            <ul className="hero__roles reveal" style={{ ...stagger(3), listStyle: 'none', padding: 0, margin: 0 }}>
              {profile.roles.map((r) => (
                <li key={r} className="chip">
                  {r}
                </li>
              ))}
            </ul>

            <div className="hero__ctas reveal" style={stagger(4)}>
              <a href="#projects" className="btn btn--primary" data-cursor="Go">
                See my work <ArrowRight size={18} className="arrow" />
              </a>
              <a href={profile.primaryLink} target="_blank" rel="noreferrer" className="btn">
                All my links
              </a>
            </div>
          </div>

          <div className="hero__visual reveal" style={stagger(2)}>
            <span className="stamp hero__stamp">{profile.stamp}</span>
            <span className="sticker sticker--a pop-pink">{profile.stickers[0]}</span>
            <span className="sticker sticker--b pop-blue">{profile.stickers[1]}</span>
            <Tilt max={10}>
              <figure className="polaroid" style={{ margin: 0 }} data-cursor="Hi!">
                <span className="tape" aria-hidden="true" />
                <Photo src={profile.portrait} alt={profile.portraitAlt} eager />
                <figcaption className="polaroid__caption">
                  <span className="label">{profile.name}</span>
                  <span className="label">EG · 2026</span>
                </figcaption>
              </figure>
            </Tilt>
          </div>
        </div>

        <div className="highlights" style={{ marginTop: '4rem' }}>
          {highlights.map((h, i) => (
            <div key={h.label} className="card card--hover highlight reveal" style={stagger(i)}>
              <strong>{h.value}</strong>
              <span>{h.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Marquee() {
  const items = [...profile.roles, ...profile.roles]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {items.map((r, i) => (
          <span key={i} className="marquee__item">
            {r}
          </span>
        ))}
      </div>
    </div>
  )
}
