import API from "../api/axios";

// GET FAVORITES
export const fetchFavorites = async () => {
  try {
    const response = await API.get(
      "/favorites"
    );

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message:
          "Failed to fetch favorites",
      }
    );
  }
};

// ADD FAVORITE
export const addToFavorites =
  async (movie) => {
    try {
      const response = await API.post(
        "/favorites",
        {
          movie_id: movie.imdbID,
          title: movie.Title,
          poster: movie.Poster,
          year: movie.Year,
        }
      );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          message:
            "Failed to add favorite",
        }
      );
    }
  };

// REMOVE FAVORITE
export const deleteFavorite =
  async (movieId) => {
    try {
      const response = await API.delete(
        `/favorites/${movieId}`
      );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data || {
          message:
            "Failed to remove favorite",
        }
      );
    }
  };