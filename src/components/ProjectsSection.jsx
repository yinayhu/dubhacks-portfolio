import ProjectCard from './ProjectCard'
import './ProjectsSection.css'

const projects = [
  {
    number: '1',
    title: "google maps tailored to students' needs",
    description: 'ever went to work at a new cafe and discovered there were no outlets? this app eliminates the need to "guess" whether your study needs will be met.',
    image: '/assets/projects/projects_studyhopper.webp',
    hoverImage: '/assets/projects/projects_studyhopper_animated.webp',
    imageAlt: 'StudyHopper project',
    href: '#studyhopper',
    alignment: 'center',
  },
  {
    number: '2',
    title: 'how + why i built this website',
    description: 'the intention behind mahjong, the hours of hand-drawn illustrations, where AI played a role (and didn’t)--how i expressed myself through visual and interaction design.',
    image: '/assets/projects/projects_website.webp',
    hoverImage: '/assets/projects/projects_website_animated.webp',
    imageAlt: 'Personal website project',
    href: '#website',
    alignment: 'center',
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
