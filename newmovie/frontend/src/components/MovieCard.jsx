import { addFavorite } from "../api/authApi";
import toast from "react-hot-toast";

const MovieCard = ({ movie }) => {
  const handleFavorite = async () => {
    try {
      await addFavorite(movie);

      toast.success("Added to Favorites");
    } catch (error) {
      toast.error(
        error.message || "Failed to add"
      );
    }
  };

  return (
    <div className="movie-card">
      <img
        src={movie.Poster}
        alt={movie.Title}
      />

      <div className="movie-info">
        <h3>{movie.Title}</h3>

        <p>{movie.Year}</p>

        <button onClick={handleFavorite}>
          Add to Favorites
        </button>
      </div>
    </div>
  );
};

export default MovieCard;