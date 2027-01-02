import './StudyHopperCaseStudy.css'
import { useEffect, useState } from 'react'

const menuItems = [
  { id: 'overview', label: 'overview' },
  { id: 'context', label: 'context' },
  { id: 'solution', label: 'the solution' },
  { id: 'features', label: 'features' },
  { id: 'process', label: 'process' },
  { id: 'challenges', label: 'challenges' },
  { id: 'takeaways', label: 'takeaways' },
]

function CaseStudySection({ routeSlug, id, label, title, children }) {
  return (
    <section className="case-study__section" id={`${routeSlug ?? 'studyhopper'}-${id}`}>
      <p className="case-study__section-label">{label}</p>
      <h2 className="case-study__section-title">{title}</h2>
      <div className="case-study__body">{children}</div>
      <div className="case-study__section-break" aria-hidden="true" />
    </section>
  )
}

function StudyHopperCaseStudy({
  onAllProjects,
  routeSlug = 'studyhopper',
  title = 'studyhopper',
  subtitle = 'google maps for your study spots',
  description = 'Ever went to work at a new cafe and discovered there were no outlets? StudyHopper eliminates the need to guess whether a place will meet your study needs.',
  projectImage = '/assets/projects/projects_studyhopper.webp',
  projectImageAlt = 'StudyHopper project',
  details,
}) {
  const [activeSection, setActiveSection] = useState('overview')
  const defaultDetails = [
    { label: 'team', value: 'natalie ju, esther carl, alexis ma' },
    { label: 'timeline', value: 'two days' },
    { label: 'tools', value: 'figma, python, cursor, supabase' },
    { label: 'skills', value: 'frontend, product designer' },
  ]
  const projectDetails = details ?? defaultDetails

  const handleAllProjects = (event) => {
    event.preventDefault()
    if (onAllProjects) {
      onAllProjects()
    }
  }

  const navigateToSection = (event, id) => {
    event.preventDefault()
    const target = document.getElementById(`${routeSlug}-${id}`)
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', `#${routeSlug}-${id}`)
  }

  useEffect(() => {
    const sectionIds = menuItems.map((item) => item.id)

    const updateActiveSection = () => {
      const marker = 160
      let current = 'overview'

      for (const id of sectionIds) {
        const element = document.getElementById(`${routeSlug}-${id}`)
        if (element && element.getBoundingClientRect().top <= marker) {
          current = id
        }
      }

      setActiveSection(current)
    }

    updateActiveSection()

    let scrollFrame = null
    const handleScroll = () => {
      if (scrollFrame !== null) return
      scrollFrame = window.requestAnimationFrame(() => {
        updateActiveSection()
        scrollFrame = null
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', updateActiveSection)
      if (scrollFrame !== null) {
        window.cancelAnimationFrame(scrollFrame)
      }
    }
  }, [routeSlug])

  return (
    <main className="case-study">
      <aside className="case-study__menu" aria-label="Case study sections">
        <a
          className="case-study__all-projects"
          href="#projects"
          onClick={handleAllProjects}
        >
          &larr; all projects
        </a>
        <nav className="case-study__menu-links">
          {menuItems.map((item) => (
            <a
              key={item.id}
              className={activeSection === item.id ? 'case-study__menu-link--active' : ''}
              href={`#${routeSlug}-${item.id}`}
              aria-current={activeSection === item.id ? 'location' : undefined}
              onClick={(event) => navigateToSection(event, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </aside>

      <article className="case-study__content">
        <div className="case-study__hero" id={`${routeSlug}-overview`}>
          <div className="case-study__hero-visuals">
            <div
              className="case-study__demo-placeholder"
              role="img"
              aria-label={`${title} demo visual placeholder`}
            >
              demo visual
            </div>
            <div className="case-study__project-visual">
              <img
                src={projectImage}
                alt={projectImageAlt}
              />
            </div>
          </div>

          <header className="case-study__intro">
            <h1>{title}</h1>
            <p className="case-study__subtitle">{subtitle}</p>
            <p className="case-study__description">{description}</p>
          </header>

          <dl className="case-study__details">
            {projectDetails.map((detail) => (
              <div key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="case-study__section-break" aria-hidden="true" />

        <CaseStudySection
          routeSlug={routeSlug}
          id="context"
          label="context"
          title="finding study spots was inefficient and risky"
        >
          <p>
            As college students, we are always searching for new cafes and libraries
            to study in, yet time and time again, we noticed that existing study spots
            were always a gamble. Instead of Google Maps, people rarely have direct
            access to practical information about outlets, wifi strength, seating,
            and comfort. The result is a frustrating cycle of trial and error.
          </p>
        </CaseStudySection>

        <CaseStudySection
          routeSlug={routeSlug}
          id="solution"
          label="the solution"
          title="a map built around what students need"
        >
          <p>
            StudyHopper brings the details that determine whether a location will work
            into one focused, searchable experience. Add the most useful project
            details here, including the product&apos;s main flow and how it solves
            the problem.
          </p>
        </CaseStudySection>

        <CaseStudySection
          routeSlug={routeSlug}
          id="features"
          label="features"
          title="designed for fast, confident decisions"
        >
          <p>
            This section is ready for feature descriptions and visual assets.
            <strong> Important product decisions</strong> can be emphasized in bold.
          </p>
          <div className="case-study__visual-slot" aria-label="Optional feature visual">
            visual asset
          </div>
        </CaseStudySection>

        <CaseStudySection
          routeSlug={routeSlug}
          id="process"
          label="process"
          title="from shared frustration to a working prototype"
        >
          <p>
            Add the research, ideation, prototyping, and testing process here.
            Supporting images or a two-column visual layout can be added inside this
            section without changing the case-study structure.
          </p>
        </CaseStudySection>

        <CaseStudySection
          routeSlug={routeSlug}
          id="challenges"
          label="challenges"
          title="making more information feel less complicated"
        >
          <p>
            Describe the key constraints, tradeoffs, and implementation challenges.
            Pair this copy with screenshots or diagrams as needed.
          </p>
        </CaseStudySection>

        <CaseStudySection
          routeSlug={routeSlug}
          id="takeaways"
          label="takeaways"
          title="what I would carry into the next project"
        >
          <p>
            Summarize the outcomes, lessons, and next steps. This area can include
            reflections, metrics, or ideas for a future iteration.
          </p>
        </CaseStudySection>
      </article>
    </main>
  )
}

export default StudyHopperCaseStudy
