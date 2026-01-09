import MovieCard from "./MovieCard/MovieCard";

const Home = () => {
  return (
    <main className='max-w-screen-xl mx-auto px-6 py-6'>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 place-items-center'>
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
      </div>
    </main>
  );
};
export default Home;
