import { useEffect, useState } from 'react';
import Toolbar from './toolbar'; 
import TotalCharacters from './total-characters';
import CharacterCard from './character-card';
import FooterGrid from './footer-grid';
import useGetCharacters from '../hooks/use-get-characters';
import './character-grid.css';

const CharacterGrid = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const { data, loading } = useGetCharacters({ page, search, status });

  useEffect(() => {
    setPage(1);
  }, [search, status]);

  return (
    <div className="character-grid-container">
      <Toolbar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />

      {loading ? (
        <h1>Loading</h1>
      ) : (
        <>
          <TotalCharacters total={data.info.count} />

          <div className="character-grid">
            {data.results.map((character) => (
              <CharacterCard character={character} key={character.id} />
            ))}
          </div>

          <FooterGrid
            page={page}
            setPage={setPage}
            totalPages={data.info.pages}
          />
        </>
      )}
    </div>
  );
};

export default CharacterGrid;







