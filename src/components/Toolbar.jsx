function Toolbar({ filters, selected, onSelectFilter }) {
  // const [count, setCount] = useState(0)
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

export default Toolbar
