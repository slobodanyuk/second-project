import { Component } from 'react'

class ProjectList extends Component {
  render() {
    const { projects } = this.props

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
}

export default ProjectList
