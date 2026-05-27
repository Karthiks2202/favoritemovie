import { useState } from "react";
import API from "../api/axios";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

const Home = () => {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchMovies = async () => {
    if (!search) {
      toast.error("Please enter movie name");
      return;
    }

    try {
      setLoading(true);

      // Backend API call
      const response = await API.get(
        `/movies?title=${search}`
      );

      if (response.data.Search) {
        setMovies(response.data.Search);
      } else {
        setMovies([]);
        toast.error("Movie not found");
      }
    } catch (error) {
      toast.error("Failed to fetch movies");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="home-container">
        <h1>Movie Recommendation App</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <button onClick={searchMovies}>
            Search
          </button>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;