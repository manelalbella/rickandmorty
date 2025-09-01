import SearchBar from "./search-bar";
import StatusFilter from "./status-filter";
import './toolbar.css';

const Toolbar = ({ search, setSearch, status, setStatus }) => {
  return (
    <div className="toolbar">
      <SearchBar search={search} setSearch={setSearch} />
      <StatusFilter status={status} setStatus={setStatus} />
    </div>
  )
}

export default Toolbar;