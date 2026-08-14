function ProjectList({ projects }) {
  return (
    <ul className="project-list">
      {projects.map((project, index) => (
        <li key={`${project.img}-${index}`}>
          <img src={project.img} alt={project.category} />
        </li>
      ))}
    </ul>
  )
}

export default ProjectList
