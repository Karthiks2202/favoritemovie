import { useEffect, useState } from "react";
import {
  getFavorites,
  removeFavorite,
} from "../api/authApi";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import toast from "react-hot-toast";

const Favorites = () => {
  const [favorites, setFavorites] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const data = await getFavorites();

      setFavorites(data);
    } catch (error) {
      toast.error(
        error.message ||
          "Failed to fetch favorites"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (
    movieId
  ) => {
    try {
      await removeFavorite(movieId);

      setFavorites(
        favorites.filter(
          (movie) =>
            movie.movie_id !== movieId
        )
      );

      toast.success(
        "Removed from favorites"
      );
    } catch (error) {
      toast.error(
        error.message ||
          "Failed to remove"
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="favorites-container">
        <h1>My Favorites</h1>

        {loading ? (
          <Loader />
        ) : favorites.length === 0 ? (
          <h2>No favorite movies added</h2>
        ) : (
          <div className="movie-grid">
            {favorites.map((movie) => (
              <div
                className="movie-card"
                key={movie.movie_id}
              >
                <img
                  src={movie.poster}
                  alt={movie.title}
                />

                <div className="movie-info">
                  <h3>{movie.title}</h3>

                  <button
                    onClick={() =>
                      handleRemove(
                        movie.movie_id
                      )
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Favorites;