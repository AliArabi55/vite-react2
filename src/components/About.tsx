import type { CSSProperties } from 'react'
import { GraduationCap } from 'lucide-react'
import { about, skills } from '../data/site'
import { Photo, SectionHead, stagger } from './ui'

export function About() {
  const maxYears = Math.max(...about.expertise.map((e) => e.years), 1)
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead
          label="About · Personal information"
          title={
            <>
              Building tech that <span className="marker">helps people</span>.
            </>
          }
        />

        <div className="about__grid">
          <div className="sticky pop-yellow about__vision reveal">
            <span className="label">Vision</span>
            <blockquote>{about.vision}</blockquote>
          </div>

          <Photo src={about.photo} alt={about.photoAlt} className="about__photo reveal" />

          <div className="card about__panel about__panel--exp reveal" style={stagger(1)}>
            <span className="label">Expertise</span>
            <div className="bars">
              {about.expertise.map((e) => (
                <div key={e.title}>
                  <div className="bar__top">
                    <span>{e.title}</span>
                    <span className="label">
                      {e.years} {e.years === 1 ? 'yr' : 'yrs'}
                    </span>
                  </div>
                  <div className="bar__track">
                    <div className="bar__fill" style={{ '--w': `${(e.years / maxYears) * 100}%` } as CSSProperties} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card about__panel about__panel--edu reveal" style={stagger(2)}>
            <span className="label">Education</span>
            <div className="edu">
              <GraduationCap size={28} aria-hidden="true" />
              <strong>{about.education.degree}</strong>
              <span>{about.education.school}</span>
            </div>
          </div>

          <div className="card about__panel about__panel--lead reveal" style={stagger(3)}>
            <span className="label">Roles &amp; Leadership</span>
            <ul className="list">
              {about.leadership.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="values">
          {about.values.map((v, i) => (
            <div key={v.title} className={`sticky pop-${v.pop} reveal`} style={stagger(i)}>
              <span className="label">Core value</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHead
          label="Skills & Learning"
          title={
            <>
              A toolbox for <span className="marker">people</span> and machines.
            </>
          }
        />

        <div className="skills__grid">
          <div className="card skills__soft reveal">
            <span className="label">Soft skills</span>
            <div className="chips">
              {skills.soft.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="tech">
            {skills.technical.map((t, i) => (
              <div key={t.group} className="card card--hover tech__card reveal" style={stagger(i % 4)}>
                <h3>{t.group}</h3>
                <div className="chips">
                  {t.items.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="card learning reveal">
            <span className="label">
              <span className="live-dot" aria-hidden="true" /> Learning now
            </span>
            <div className="learning__rows">
              {skills.learning.map((l) => (
                <div key={l.group} className="learning__row">
                  <strong>{l.group}</strong>
                  <div className="chips">
                    {l.items.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
