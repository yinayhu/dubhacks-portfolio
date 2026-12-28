import { useState } from 'react'
import './ProjectsSection.css'

function ProjectCard({ number, title, image, hoverImage, imageAlt, description, href, alignment }) {
  const [isHovering, setIsHovering] = useState(false)

  return (
    <a
      className={`project-card project-card--${alignment}`}
      id={`project-${number}`}
      href={href}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onFocus={() => setIsHovering(true)}
      onBlur={() => setIsHovering(false)}
    >
      <div className="project-card__image-wrap">
        {image ? (
          <img className="project-card__image" src={image} alt={imageAlt} />
        ) : (
          <span className="project-card__placeholder">project image placeholder</span>
        )}
        {hoverImage && isHovering && (
          <img
            className="project-card__hover-image"
            src={hoverImage}
            alt=""
            aria-hidden="true"
          />
        )}
      </div>
      <h3 className="project-card__title">{title}</h3>
      <p className="project-card__description">{description}</p>
    </a>
  )
}

export default ProjectCard
