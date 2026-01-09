export const MovieDetailSection = () => {
  return (
    <section className='relative w-full h-[480px] text-white'>
      {/* Background */}
      <div
        className='absolute inset-0 bg-cover bg-center'
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgb(26,26,26) 0%,
              rgb(26,26,26) 40%,
              rgba(26,26,26,0.2) 70%,
              rgba(26,26,26,0) 100%
            ),
            url(https://assets-in.bmscdn.com/iedb/movies/images/mobile/listing/xxlarge/avengers-end-game-et00090482-07-12-2018-06-50-21.jpg)
          `,
        }}
      />

      <div className='relative z-10 max-w-7xl mx-auto h-full px-8 flex items-center'>
        <div className='flex gap-10'>
          {/* Poster */}
          <div className='w-[260px] h-[420px] shrink-0'>
            <div className='h-full rounded-2xl overflow-hidden shadow-2xl'>
              <img
                src='https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/avengers-end-game-et00090482-07-12-2018-06-50-21.jpg'
                className='w-full h-full object-cover'
                alt='poster'
              />
            </div>
          </div>

          {/* Info */}
          <div className='max-w-[480px] flex flex-col justify-center space-y-5'>
            <h1 className='text-3xl font-bold'>Avengers: Endgame</h1>

            {/* Rating */}
            <div className='flex items-center gap-4'>
              <div className='flex items-center gap-3 bg-[#333]/90 px-4 py-2 rounded-lg'>
                <img
                  src='https://assets-in.bmscdn.com/iedb/icons/rnr-star.png'
                  className='w-5 h-5'
                  alt='star'
                />
                <span className='font-semibold'>8.9/10</span>
                <span className='text-gray-300 text-sm'>(342K+ Votes)</span>
              </div>

              <button className='border border-gray-400 px-4 py-2 rounded-lg text-sm bg-white text-black transition'>
                Rate now
              </button>
            </div>

            <p className='text-gray-300'>
              3h 2m • Action, Adventure, Fantasy • UA • 26 Apr, 2019
            </p>

            <div className='flex flex-wrap gap-2 text-sm'>
              {["2D", "MX4D", "4DX"].map((f) => (
                <span
                  key={f}
                  className='px-3 py-1 border border-gray-400 rounded-md'
                >
                  {f}
                </span>
              ))}
                {["English", "Tamil"].map((l) => (
                  <span
                    key={l}
                    className='px-3 py-1 border border-gray-400 rounded-md'
                  >
                    {l}
                  </span>
                ))}
            </div>

            <button className='mt-6 bg-red-600 hover:bg-red-700 px-10 py-3 rounded-lg font-semibold w-fit'>
              Watch online
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
