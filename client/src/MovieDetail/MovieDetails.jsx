import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { CastCardCarousel } from "./Carousel/CastCardCarousel";
import { CrewCardCarousel } from "./Carousel/CrewCardCarousel";
import { MovieDetailSection } from "./Section/MovieDetailSection";

import { useMovies } from "../hooks/useMovies";

const MovieDetails = () => {
  const { id } = useParams();
  const { selectedMovie, fetchMovieById, loading } = useMovies();

useEffect(() => {
  if (id) {
    fetchMovieById(id);
  }
}, [id]);


  if (loading || !selectedMovie) {
    return <p className='text-center py-10'>Loading movie...</p>;
  }

  return (
    <main>
      {/* FULL WIDTH */}
      <MovieDetailSection movie={selectedMovie} />

      {/* HEADER WIDTH CONTENT */}
      <div className='max-w-screen-xl mx-auto px-6 space-y-10 py-10'>
        <CastCardCarousel cast={selectedMovie.cast} />
        <CrewCardCarousel crew={selectedMovie.crew} />
      </div>
    </main>
  );
};

export default MovieDetails;
