import { Component } from 'react'

class Toolbar extends Component {
  render() {
    const { filters, selected, onSelectFilter } = this.props

    return (
      <>
        <ul className="toolbar">
          {filters.map((filter, index) => (
            <li key={index} className={filter === selected ? 'active' : ''} onClick={() => onSelectFilter(filter)}>
              {filter}
            </li>
          ))}
        </ul>
      </>
    )
  }
}

export default Toolbar
