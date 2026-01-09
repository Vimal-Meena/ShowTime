import { useState } from "react";

export const Search = () => {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState("All Categories");

  return (
    <div className='relative flex border border-gray-300 rounded-lg bg-white'>
      {/* CATEGORY DROPDOWN */}
      <div className='relative'>
        <button
          type='button'
          onClick={(e) => {
            e.stopPropagation();
            setOpen((prev) => !prev);
          }}
          className='w-36 px-4 py-2.5 text-sm font-medium bg-gray-100 hover:bg-gray-200 border-r flex items-center justify-between'
        >
          {category}
          <svg className='w-4 h-4' viewBox='0 0 24 24' fill='none'>
            <path
              d='m19 9-7 7-7-7'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
            />
          </svg>
        </button>

        {open && (
          <ul
            className='absolute left-0 top-full w-full bg-white rounded-md shadow-md z-50 text-sm'
            onClick={(e) => e.stopPropagation()}
          >
            {["Actor", "Movies", "TV Shows"].map((item) => (
              <li
                key={item}
                onClick={() => {
                  setCategory(item);
                  setOpen(false);
                }}
                className='px-4 py-2 hover:bg-gray-100 cursor-pointer'
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* SEARCH INPUT */}
      <input
        type='text'
        placeholder='Search...'
        className='flex-1 px-3 py-2.5 text-sm outline-none'
      />

      {/* SEARCH ICON BUTTON */}
      <button className='px-4 py-2.5 bg-blue-600 text-white hover:bg-blue-700 rounded-r-lg flex items-center justify-center'>
        <svg
          xmlns='http://www.w3.org/2000/svg'
          fill='none'
          viewBox='0 0 24 24'
          strokeWidth='2'
          stroke='currentColor'
          className='w-4 h-4'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='m21 21-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z'
          />
        </svg>
      </button>
    </div>
  );
};
