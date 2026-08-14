import { Component } from 'react'
// import './App.css'
import Toolbar from './Toolbar.jsx'
import ProjectList from './ProjectList.jsx'

class Portfolio extends Component {
  constructor(props) {
    super(props)

    this.state = {
      activeFilter: 'All',
    }

    this.handleSelectFilter = this.handleSelectFilter.bind(this)
  }

  handleSelectFilter(filter) {
    this.setState({ activeFilter: filter })
  }

  render() {
    const filters = ['All', 'Websites', 'Flayers', 'Business Cards']
    const projects = [
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/mon.jpg',
        category: 'Business Cards',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/200.jpg',
        category: 'Websites',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/emi_haze.jpg',
        category: 'Websites',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/codystretch.jpg',
        category: 'Websites',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_003.jpg',
        category: 'Business Cards',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290.png',
        category: 'Websites',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/200.jpg',
        category: 'Websites',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/transmission.jpg',
        category: 'Business Cards',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_1.png',
        category: 'Websites',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_2.png',
        category: 'Flayers',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/the_ninetys_brand.jpg',
        category: 'Websites',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/dia.jpg',
        category: 'Business Cards',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_350x197.jpg',
        category: 'Websites',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/emi_haze.jpg',
        category: 'Websites',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/transmission.jpg',
        category: 'Business Cards',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_350x197_1.jpg',
        category: 'Websites',
      },
      {
        img: 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_3.png',
        category: 'Flayers',
      },
    ]
    const { activeFilter } = this.state
    const filteredProjects =
      activeFilter === 'All' ? projects : projects.filter(project => project.category === activeFilter)

    return (
      <>
        <section id="center">
          <Toolbar filters={filters} selected={activeFilter} onSelectFilter={this.handleSelectFilter} />
          <ProjectList projects={filteredProjects} />
        </section>
      </>
    )
  }
}

export default Portfolio
