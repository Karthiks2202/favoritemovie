import API from "./axios";

// REGISTER USER
export const registerUser = async (userData) => {
  try {
    const response = await API.post("/register", userData);

    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Registration failed",
    };
  }
};

// LOGIN USER
export const loginUser = async (formData) => {
  try {
    // FastAPI OAuth2 expects form-urlencoded data
    const params = new URLSearchParams();

    params.append("username", formData.username);
    params.append("password", formData.password);

    const response = await API.post("/login", params, {
      headers: {
        "Content-Type":
          "application/x-www-form-urlencoded",
      },
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Login failed",
    };
  }
};

// GET FAVORITES
export const getFavorites = async () => {
  try {
    const response = await API.get("/favorites");

    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Failed to fetch favorites",
    };
  }
};

// ADD FAVORITE
export const addFavorite = async (movie) => {
  try {
    const response = await API.post("/favorites", {
      movie_id: movie.imdbID,
      title: movie.Title,
      poster: movie.Poster,
      year: movie.Year,
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Failed to add favorite",
    };
  }
};

// REMOVE FAVORITE
export const removeFavorite = async (movieId) => {
  try {
    const response = await API.delete(
      `/favorites/${movieId}`
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Failed to remove favorite",
    };
  }
};