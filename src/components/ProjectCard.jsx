import './ProjectsSection.css'

function ProjectCard({ number, title, image, imageAlt, description, href, alignment }) {
  return (
    <a
      className={`project-card project-card--${alignment}`}
      id={`project-${number}`}
      href={href}
    >
      <div className="project-card__image-wrap">
        {image ? (
          <img className="project-card__image" src={image} alt={imageAlt} />
        ) : (
          <span className="project-card__placeholder">project image placeholder</span>
        )}
      </div>
      <h3 className="project-card__title">{title}</h3>
      <p className="project-card__description">{description}</p>
    </a>
  )
}

export default ProjectCard
