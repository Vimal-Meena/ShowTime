import { Link } from "react-router-dom";

export const MovieCard = ({ movie }) => {
  return (
    <Link
      to={`/movie/${movie._id}`}
      className='group w-[220px] sm:w-[280px] shrink-0'
    >
      {/* Poster */}
      <div className='relative rounded-xl overflow-hidden bg-gray-200'>
        <img
          src={movie.imageUrl}
          alt='Avengers Endgame'
          className='w-full h-[420px] object-cover transition-transform duration-300 group-hover:scale-105'
        />
        <span className='absolute top-100 left-18 bg-pink-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded'>
          Released Date: {movie.releaseDate}
        </span>
      </div>

      {/* Movie info */}
      <div className='mt-3'>
        <h3 className='text-sm font-semibold text-gray-900 leading-tight line-clamp-2'>
          {movie.title}
        </h3>

        <p className='text-xs text-gray-500 mt-1'>{movie.genre}</p>

        <p className='text-xs text-gray-500 line-clamp-1'>{movie.language}</p>
      </div>
    </Link>
  );
};
