import { useState } from "react";
import { MovieContext } from "../context/MovieContext";
import { movieAPI } from "../services/movieApi";

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchAllMovies = async () => {
    setLoading(true);
    try {
      const data = await movieAPI.getAllMovies();
      setMovies(data);
    } catch (err) {
      console.error("Fetch movies failed", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMovieById = async (id) => {
    setLoading(true);
    try {
      const data = await movieAPI.getMovieById(id);
      setSelectedMovie(data);
    } catch (err) {
      console.error("Fetch movie failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MovieContext.Provider
      value={{
        movies,
        selectedMovie,
        fetchAllMovies,
        fetchMovieById,
        loading,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};
