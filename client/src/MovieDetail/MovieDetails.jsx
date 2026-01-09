import { CastCardCarousel } from "./Carousel/CastCardCarousel";
import { CrewCardCarousel } from "./Carousel/CrewCardCarousel";
import { MovieDetailSection } from "./Section/MovieDetailSection";
const MovieDetails = () => {
  return (
    <main>
      {/* FULL WIDTH */}
      <MovieDetailSection />

      {/* HEADER WIDTH CONTENT */}
      <div className='max-w-screen-xl mx-auto px-6 space-y-10 py-10'>
        <CastCardCarousel />
        <CrewCardCarousel />
      </div>
    </main>
  );
};
export default MovieDetails;

