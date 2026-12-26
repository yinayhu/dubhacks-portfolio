import ProjectCard from './ProjectCard'
import './ProjectsSection.css'

const projects = [
  {
    number: '1',
    title: "google maps tailored to students' needs",
    description: 'over went to work at a new cafe and discovered there were no outlets? this app eliminates the need to "guess" whether your study needs will be met.',
    image: null,
    imageAlt: '',
    href: '#project-1',
    alignment: 'left',
  },
  {
    number: '2',
    title: 'how + why i built this website',
    description: 'the meaning behind mahjong, the intention behind hand-drawn illustrations, where AI played a role (and didn’t)—expressing myself through visual and interaction design.',
    image: null,
    imageAlt: '',
    href: '#project-2',
    alignment: 'center',
  },
  {
    number: '3',
    title: 'making club information easy + accessible',
    description: 'designing a website to centralize confusing club information into an easy-to-follow handbook tailored to new members and parents.',
    image: null,
    imageAlt: '',
    href: '#project-3',
    alignment: 'right',
  },
]

function ProjectsSection() {
  return (
    <section className="projects-section" id="projects">
      <header className="projects-section__header">
        <h2 className="projects-section__title">
          <span lang="zh">项目</span>
          <span>projects</span>
        </h2>
        <p className="projects-section__subtitle">
          where whimsy meets intentional design
        </p>
      </header>

      <div className="projects-section__grid">
        {projects.map((project) => (
          <ProjectCard key={project.number} {...project} />
        ))}
      </div>
    </section>
  )
}

export default ProjectsSection
