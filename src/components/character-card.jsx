import { Link } from "react-router-dom";
import './character-grid.css';

const CharacterCard = ({ character }) => {
  const { id, name, gender, image, created, origin, species, status } = character;

  const genderClass = gender.toLowerCase();

  return (
    <Link to={"/character/" + id}>
      <div className="character-card">
        <img src={image} alt={name} />
        <div className="item">
          <h2>{name}</h2>
          <span className={`gender ${genderClass}`}>{gender}</span>
        </div>

        <div className="item">
          <strong>Created</strong>
          <span>{new Date(created).toLocaleDateString("en-EN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}</span>
        </div>

        <div className="item">
          <strong>Origin</strong>
          <span>{origin.name}</span>
        </div>

        <div className="item">
          <strong>Species</strong>
          <span>{species}</span>
        </div>

        <div className="item">
          <strong>Status</strong>
          <span>{status}</span>
        </div>
      </div>
    </Link>
  );
};

export default CharacterCard;

