import { Link } from "react-router-dom";

const MovieCard = () => {
  return (
    <Link to="/movie" className='group w-[220px] sm:w-[280px] shrink-0'>
      {/* Poster */}
      <div className='relative rounded-xl overflow-hidden bg-gray-200'>
        <img
          src='https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/avengers-end-game-et00090482-07-12-2018-06-50-21.jpg'
          alt='Avengers Endgame'
          className='w-full h-[420px] object-cover transition-transform duration-300 group-hover:scale-105'
        />
        <span className='absolute top-100 left-18 bg-pink-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded'>
          Released Date: 16 Jan 2019
        </span>
      </div>

      {/* Movie info */}
      <div className='mt-3'>
        <h3 className='text-sm font-semibold text-gray-900 leading-tight line-clamp-2'>
          Avengers Endgame
        </h3>

        <p className='text-xs text-gray-500 mt-1'>PG-13</p>

        <p className='text-xs text-gray-500 line-clamp-1'>English</p>
      </div>
    </Link>
  );
};

export default MovieCard;
