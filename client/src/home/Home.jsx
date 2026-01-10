import { useEffect } from "react";
import { useMovies } from "../hooks/useMovies";
import { MovieCard } from "./MovieCard";

const Home = () => {
  const { movies, fetchAllMovies, loading } = useMovies();

  useEffect(() => {
    fetchAllMovies();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <main className='max-w-screen-xl mx-auto px-6 py-6'>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 place-items-center'>
        {movies.map((movie) => (
          <MovieCard key={movie._id} movie={movie} />
        ))}
      </div>
    </main>
  );
};

export default Home;
