import { useRef, useState, useEffect } from "react";

export const Carousel = ({ children }) => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;

    const scrollAmount = el.clientWidth * 0.8;

    el.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    updateScrollState();
    const el = scrollRef.current;
    if (!el) return;

    el.addEventListener("scroll", updateScrollState);
    window.addEventListener("resize", updateScrollState);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <div className='relative group max-w-6xl'>
      {/* LEFT ARROW */}
      {canScrollLeft && (
        <button
          onClick={() => scroll("left")}
          className='absolute left-2 top-1/2 z-20 -translate-y-1/2
                     hidden group-hover:flex items-center justify-center
                     h-10 w-10 rounded-full bg-white/80 shadow
                     hover:bg-white hover:cursor-pointer'
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            className='h-5 w-5 text-gray-800'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
            strokeWidth={2}
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M15 19l-7-7 7-7'
            />
          </svg>
        </button>
      )}

      {/* SCROLL CONTAINER */}
      <div
        ref={scrollRef}
        className='
          flex gap-6 overflow-x-auto scroll-smooth
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
          py-4
        '
      >
        {children}
      </div>

      {/* RIGHT ARROW */}
      {canScrollRight && (
        <button
          onClick={() => scroll("right")}
          className='absolute right-2 top-1/2 z-20 -translate-y-1/2
                     hidden group-hover:flex items-center justify-center
                     h-10 w-10 rounded-full bg-white/80 shadow
                     hover:bg-white hover:cursor-pointer'
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            className='h-5 w-5 text-gray-800'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
            strokeWidth={2}
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M9 5l7 7-7 7'
            />
          </svg>
        </button>
      )}

      {/* GRADIENTS */}
      {canScrollLeft && (
        <div className='pointer-events-none absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-white to-transparent' />
      )}
      {canScrollRight && (
        <div className='pointer-events-none absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-white to-transparent' />
      )}
    </div>
  );
};
