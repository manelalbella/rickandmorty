import { useParams } from "react-router-dom";
import useGetCharacter from "../hooks/use-get-character";
import "./character-detail.css";

const CharacterDetail = () => {
  const { id } = useParams();
  const { data, loading } = useGetCharacter({ id });

  if (loading) {
    <h1>Loading</h1>
  }

  if (!data) return null;

  return (
    <div className="character-detail">
      <h2>{data.name}</h2>
      <img src={data.image} alt={data.name} />
      <p>
        <strong>Gender:</strong>{" "}
        <span className={`gender ${data.gender.toLowerCase()}`}>
          {data.gender}
        </span>
      </p>
      <p>
        <strong>Created:</strong>{" "}
        {new Date(data.created).toLocaleDateString("en-EN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>
      <p>
        <strong>Specie:</strong> {data.species}
      </p>
      <p>
        <strong>Status:</strong> {data.status}
      </p>
    </div>
  );
};

export default CharacterDetail;
