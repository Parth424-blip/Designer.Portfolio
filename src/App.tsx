import { useEffect } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { MotionConfig, motion } from 'motion/react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { CaseStudy } from './components/CaseStudy'
import { ProjectCard } from './components/ProjectCard'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { projects } from './data/projects'

function RouteScroll() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

function HomePage() {
  return (
    <motion.main
      className="home-page"
      id="top"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <section className="home-hero page-width">
        <div className="home-hero-copy">
          <p className="eyebrow">HEY, I’M PARTH TIWARI.</p>
          <h1>A product designer who also codes.</h1>
          <p className="home-intro">
            I combine design thinking with technical understanding to create intuitive,
            accessible and thoughtfully crafted digital experiences.
          </p>
          <a className="text-link" href="#work">
            Explore my work <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
        <div className="home-hero-mark" aria-hidden="true">
          <span>PT</span>
          <small>DESIGN × CODE</small>
        </div>
      </section>
      <section className="selected-work page-width" id="work">
        <h2>Selected work</h2>
        <div className="project-list">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index + 1} />
          ))}
        </div>
      </section>
    </motion.main>
  )
}

function AboutPage() {
  return (
    <motion.main
      className="about-page"
      id="top"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <header className="about-intro">
        <p className="eyebrow">ABOUT</p>
        <h1>A little about me.</h1>
        <div className="about-lead">
          <p>
            I'm Parth, a product designer with a background in frontend development,
            based in Gurugram, India. I'm interested in the intersection of design,
            technology and human behaviour.
          </p>
          <p>
            I enjoy understanding how people interact with digital products,
            questioning existing experiences and designing solutions that feel
            intuitive and purposeful. My development background allows me to approach
            design with both a creative and a technical perspective.
          </p>
        </div>
      </header>
      <div className="about-sections">
        <div className="about-empty" aria-hidden="true">
          <span />
          <span />
        </div>
        <section>
          <h2>From code to design</h2>
          <p>
            I started by building websites and applications, but over time, I became
            more interested in the decisions behind the interface. Understanding why
            people struggle with certain interactions and what makes an experience
            feel intuitive drew me towards product design. Today, I bring both
            perspectives to the products I design.
          </p>
        </section>
        <section>
          <h2>Design philosophy</h2>
          <p>
            I believe good design should make complex things feel simple. My approach
            starts with understanding the problem, questioning assumptions and
            prioritising user needs. I value clarity over decoration, purposeful
            interactions over unnecessary complexity, and decisions backed by
            reasoning.
          </p>
        </section>
        <section>
          <h2>Design &amp; technical skills</h2>
          <div className="skill-list">
            <p>
              <strong>Design:</strong> UX research, competitor analysis, user flows,
              wireframing, interaction design, prototyping and design systems.
            </p>
            <p>
              <strong>Development:</strong> React, Next.js, TypeScript, JavaScript,
              React Native, HTML, CSS and Tailwind CSS.
            </p>
            <p>
              <strong>Tools:</strong> Figma, Framer, VS Code and Git.
            </p>
          </div>
        </section>
        <section>
          <h2>Beyond the screen</h2>
          <p>
            Outside of design and development, I enjoy strength training, reading and
            exploring topics in psychology and human behaviour.
          </p>
        </section>
      </div>
    </motion.main>
  )
}

function WorkPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return (
      <main className="not-found page-width" id="top">
        <p className="eyebrow">PROJECT NOT FOUND</p>
        <h1>This project isn’t available.</h1>
        <Link className="text-link" to="/#work">
          Back to selected work <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </main>
    )
  }

  return (
    <motion.div
      className="case-study-page"
      id="top"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <CaseStudy project={project} />
    </motion.div>
  )
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouteScroll />
      <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/work/:slug" element={<WorkPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <SiteFooter />
    </MotionConfig>
  )
}

export default App
