
const StatusFilter = ({ status, setStatus }) => {
  return (
    <div className="search-bar">
      <select
        name="status"
        value={status}
        onChange={(e) => {
          setStatus(e.target.value);
        }}
      >
        <option value="">Choose an status</option>
        <option value="alive">Alive</option>
        <option value="dead">Dead</option>
        <option value="unknown">Unknown</option>
      </select>
    </div>
  )
}

export default StatusFilter;