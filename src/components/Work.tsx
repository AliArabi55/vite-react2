import { Award } from 'lucide-react'
import { events, projects, research } from '../data/site'
import { Photo, SectionHead, Tilt, stagger } from './ui'

export function Research() {
  return (
    <section id="research" className="section research">
      <div className="container">
        <SectionHead
          label="Research · Great achievement"
          title={<span className="research__title">{research.title}</span>}
          text={research.subtitle}
        />

        <div className="research__grid">
          <div className="research__col">
            <p className="research__goal reveal">{research.goal}</p>
            <ul className="awards">
              {research.awards.map((a, i) => (
                <li key={a} className="award reveal" style={stagger(i)}>
                  <span className="award__icon" aria-hidden="true">
                    <Award size={18} />
                  </span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            <p className="research__meta reveal">{research.context}</p>
            <p className="research__meta reveal">{research.story}</p>
          </div>

          <div className="research__col">
            <div className="research__photos reveal" style={stagger(1)}>
              {research.photos.map((p) => (
                <Photo key={p.src} src={p.src} alt={p.alt} />
              ))}
            </div>
            <blockquote className="sticky pop-yellow research__quote reveal" style={{ margin: '1.5rem 0 0' }}>
              &ldquo;{research.quote}&rdquo;
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead
          label="Projects & Teams"
          title={
            <>
              Things I&apos;ve <span className="marker">led</span> and built.
            </>
          }
        />
        <div className="projects">
          {projects.map((p, i) => (
            <Tilt key={p.title} max={6} className="reveal" style={stagger(i % 3)}>
              <article className="card card--hover project" style={{ height: '100%' }}>
                <Photo src={p.image} alt="" />
                <div className="project__body">
                  <div className="project__tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <div className="project__role">
                    <span className="label">My role</span>
                    {p.role}
                  </div>
                </div>
              </article>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Events() {
  return (
    <section id="events" className="section">
      <div className="container">
        <SectionHead
          label="Important events"
          title={
            <>
              Rooms worth <span className="marker">being in</span>.
            </>
          }
          text="Hover a photo to read the story behind it."
        />
        <div className="gallery">
          {events.map((e, i) => (
            <figure key={e.title} className="reveal" style={stagger(i % 3)} tabIndex={0} data-cursor="Look">
              <Photo src={e.image} alt={e.title} />
              <figcaption>
                <strong>{e.title}</strong>
                <span>{e.text}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
