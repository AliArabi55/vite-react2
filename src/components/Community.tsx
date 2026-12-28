import { ArrowUpRight, Play } from 'lucide-react'
import { achievements, community } from '../data/site'
import { Photo, SectionHead, Tilt, stagger } from './ui'

export function Community() {
  return (
    <section id="community" className="section">
      <div className="container">
        <SectionHead
          label="Community"
          title={
            <>
              Growing students, <span className="marker">together</span>.
            </>
          }
          text={community.intro}
        />

        <div className="community__grid">
          <div className="card community__panel reveal">
            <span className="label">Where I contribute</span>
            <ul className="list">
              {community.memberships.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <a href={community.clubLink} target="_blank" rel="noreferrer" className="btn" style={{ alignSelf: 'flex-start' }}>
              Microsoft Student Club <ArrowUpRight size={18} className="arrow" />
            </a>
          </div>

          <div className="community__photos reveal" style={stagger(1)}>
            {community.photos.map((p) => (
              <Photo key={p.src} src={p.src} alt={p.alt} />
            ))}
          </div>
        </div>

        <div className="talks">
          {community.talks.map((t, i) => {
            const body = (
              <>
                <Photo src={t.image} alt="" />
                <div className="talk__body">
                  <span className="talk__tag">{t.tag}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </>
            )
            return (
              <Tilt key={t.title} max={6} className="reveal" style={stagger(i)}>
                {t.link ? (
                  <a href={t.link} target="_blank" rel="noreferrer" className="card card--hover talk" data-cursor="Watch">
                    {body}
                    <span className="sr-only">(opens in a new tab)</span>
                    <Play
                      size={22}
                      aria-hidden="true"
                      style={{ position: 'absolute', top: 14, right: 14, color: 'var(--live)', fill: 'var(--live)' }}
                    />
                  </a>
                ) : (
                  <div className="card card--hover talk">{body}</div>
                )}
              </Tilt>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <SectionHead
          label="Achievements · Student activities"
          title={
            <>
              Recognized for <span className="marker">showing up</span>.
            </>
          }
        />
        <div className="ach">
          {achievements.items.map((a, i) => (
            <article
              key={a.title}
              className={`sticky ach__card pop-${a.pop} reveal`}
              style={{ ...stagger(i), ['--rot' as string]: `${i % 2 ? 1.5 : -1.5}deg` }}
            >
              <Photo src={a.image} alt="" />
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </article>
          ))}
        </div>
        <div className="ach__more reveal">
          <a href={achievements.link} target="_blank" rel="noreferrer" className="btn btn--primary">
            Read the story on LinkedIn <ArrowUpRight size={18} className="arrow" />
          </a>
        </div>
      </div>
    </section>
  )
}
