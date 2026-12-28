import { ArrowUpRight } from 'lucide-react'
import { contact, ctf, karate, profile } from '../data/site'
import { Photo, SectionHead, stagger } from './ui'

export function Beyond() {
  return (
    <section id="beyond" className="section">
      <div className="container">
        <SectionHead
          label="Competition & Sport"
          title={
            <>
              Beyond the <span className="marker">code</span>.
            </>
          }
        />
        <div className="beyond">
          <article className="card card--hover ctf reveal">
            <Photo src={ctf.image} alt="Ali with his team at the ZINAD IT CTF competition" />
            <div className="ctf__body">
              <span className="stamp">CTF · Mar 2024</span>
              <h3>{ctf.title}</h3>
              <p>{ctf.text}</p>
              <a href={ctf.link} target="_blank" rel="noreferrer" className="btn">
                ZINAD IT <ArrowUpRight size={18} className="arrow" />
              </a>
            </div>
          </article>

          <article className="card karate reveal" style={stagger(1)}>
            <span className="tape" aria-hidden="true" />
            <span className="label">Achievements</span>
            <h3>{karate.title}</h3>
            <ul className="results">
              {karate.results.map((r) => (
                <li key={r.text} className="result">
                  <span className="result__place">{r.place}</span>
                  <span className="result__text">
                    <strong>{r.text}</strong>
                    {r.year && <span>{r.year}</span>}
                  </span>
                </li>
              ))}
            </ul>
            <div className="karate__photos">
              {karate.photos.map((p) => (
                <Photo key={p.src} src={p.src} alt={p.alt} />
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="card contact reveal">
          <span className="label">Contact</span>
          <h2>{contact.headline}</h2>
          <p>{contact.text}</p>
          <div className="contact__links">
            {contact.socials.map((s, i) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className={`btn ${i === 0 ? 'btn--primary' : ''}`}
              >
                {s.label} <ArrowUpRight size={18} className="arrow" />
              </a>
            ))}
          </div>
        </div>

        <footer className="footer">
          <span className="label">
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#top" className="label" style={{ textDecoration: 'none' }}>
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  )
}
