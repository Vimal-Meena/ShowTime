import { apiRequest } from "./api";

export const movieAPI = {
  getAllMovies: () => apiRequest("/movies"),
  getMovieById: (id) => apiRequest(`/movies/${id}`),
};
