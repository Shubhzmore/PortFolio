import './App.css'
import profilePhoto from './assets/Profile.jpg.jpeg'

const experience = [
  {
    role: 'Software Engineer',
    company: 'PharmIT Services',
    location: 'Bengaluru',
    period: 'Jul 2025 — Dec 2025',
    bullets: [
      'Developed and maintained high-performance Flutter Android applications.',
      'Partnered with cross-functional teams to design and deliver new feature rollouts.',
      'Debugged and resolved reliability issues to keep app stability high.',
      'Implemented API integrations, maps, and authentication flows.'
    ]
  },
  {
    role: 'Web Developer Intern',
    company: 'Crystal Web',
    location: 'Pune',
    period: 'Jan 2024 — Jul 2024',
    bullets: [
      'Built responsive landing pages and dynamic UI components.',
      'Supported website maintenance, debugging, and UX improvements.'
    ]
  },
  {
    role: 'Software Developer Trainee',
    company: 'Numetry Technologies',
    location: 'Pune',
    period: 'Jul 2023 — Nov 2023',
    bullets: [
      'Developed and tested software modules in a team-oriented setup.',
      'Worked on backend logic, API integrations, and database management.'
    ]
  }
]

const education = [
  {
    program: 'PG Diploma in Advanced Computing (PG-DAC)',
    school: 'CDAC Mumbai',
    location: 'Mumbai',
    period: '03/2022 — 01/2023',
    score: '72%'
  },
  {
    program: 'B.E. Mechanical Engineering',
    school: 'AMGOI Shivaji University',
    location: 'Kolhapur',
    period: '07/2016 — 08/2020',
    score: '72.31%'
  },
  {
    program: 'Diploma in Mechanical Engineering',
    school: 'AMPV MSBTE',
    location: 'Kolhapur',
    period: '07/2013 — 07/2016',
    score: '67.41%'
  },
  {
    program: 'SSC',
    school: 'Indira Gandhi Madhyamik Vidyalay',
    location: 'Peth Vadgaon, Kolhapur',
    period: '07/2012 — 07/2013',
    score: '73%'
  }
]

const languages = [
  { name: 'Marathi', level: 'Native / Bilingual' },
  { name: 'Hindi', level: 'Native / Bilingual' },
  { name: 'English', level: 'Professional Working Proficiency' }
]

const skills = [
  'Java',
  'Spring Boot',
  'MySQL',
  'ReactJS',
  'HTML/CSS',
  '.NET',
  'C#',
  'Flutter',
  'SQL',
  'API Development',
  'Database Management',
  'Responsive Web Design',
  'Troubleshooting & Debugging',
  'Version Control'
]

const links = [
  {
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/shubham-more-985035204'
  }
]

const stats = [
  { label: 'Experience', value: '2+ Years' },
  { label: 'Apps Delivered', value: '10+' },
  { label: 'Specialties', value: 'Flutter Apps' }
]

const skillGroups = [
  {
    title: 'Languages & Frameworks',
    items: ['Java', '.NET C#', 'Flutter', 'ReactJS', 'Spring Boot', 'HTML/CSS']
  },
  {
    title: 'Data & Backend',
    items: ['MySQL', 'Firebase', 'Isar']
  }
]

function App() {
  return (
    <>
      <div className="hero-bg" />
      <div className="page">
        <div className="orb orb-one" aria-hidden="true" />
        <div className="orb orb-two" aria-hidden="true" />

        <nav className="top-nav">
          <span className="logo-mark">SHUBHAM GAUTAM MORE</span>
          <div className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <header className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Software Engineer · Flutter </p>
            <h1>Shubham More</h1>
            <p className="summary">
              Enthusiastic and adaptable engineer focusing on crafting polished
              mobile and web experiences. I pair full-stack engineering with
              strong troubleshooting habits to ship reliable, user-centered
              products.
            </p>
            <div className="actions">
              <a className="btn primary" href="mailto:shubhammore830@gmail.com">
                Let&apos;s Collaborate
              </a>
              <a className="btn ghost" href="tel:+918329107229">
                Call Me
              </a>
            </div>
            <div className="stats">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <span>{stat.value}</span>
                  <small>{stat.label}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-card" id="contact">
            <div className="contact-info">
              <p>Kolhapur, India</p>
              <p>+91 8329107229</p>
              <p>shubhammore830@gmail.com</p>
              <ul className="links hero-links">
                {links.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noreferrer">
                      {link.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="profile-frame" aria-hidden="true">
              <div className="profile-glow" />
              <img src={profilePhoto} alt="Shubham More" />
            </div>
          </div>
        </header>

        <section id="experience" className="panel panel-blue">
          <div className="section-heading">
            <h2>Experience</h2>
            <p>Impactful roles across fintech, agency, and product teams.</p>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article key={item.role} className="timeline-item">
                <div className="timeline-head">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="muted">
                      {item.company} · {item.location}
                    </p>
                  </div>
                  <span className="period">{item.period}</span>
                </div>
                <ul>
                  {item.bullets.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="panel panel-sand">
          <div className="section-heading">
            <h2>Education</h2>
            <p>Formal training that anchors my engineering discipline.</p>
          </div>
          <div className="grid education">
            {education.map((item) => (
              <article key={item.program} className="card compact">
                <h3>{item.program}</h3>
                <p className="muted">
                  {item.school} · {item.location}
                </p>
                <div className="edu-meta">
                  <span>{item.period}</span>
                  <span>Score: {item.score}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="skills-section panel panel-slate">
          <div className="section-heading">
            <h2>Skills & Tools</h2>
            <p>What I reach for to solve product and platform challenges.</p>
          </div>
          <div className="grid skill-grid">
            {skillGroups.map((group) => (
              <article key={group.title} className="card compact">
                <h3>{group.title}</h3>
                <ul className="pill-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="language-card">
            <h3>Languages</h3>
            <ul className="tag-list">
              {languages.map((lang) => (
                <li key={lang.name}>
                  <strong>{lang.name}</strong>
                  <span>{lang.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <footer className="footer">
          <p>Designed by · Shubham More · {new Date().getFullYear()}</p>
        </footer>
      </div>
    </>
  )
}

export default App
