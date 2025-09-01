import { useEffect, useState } from "react";

const useGetCharacters = ({ page, search, status }) => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    fetch(`https://rickandmortyapi.com/api/character?page=${page}&name=${search}&status=${status}`)
      .then((res) => res.json())
      .then((res) => {
        setData(res);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [page, search, status]);

  return { data, loading };
};

export default useGetCharacters;
