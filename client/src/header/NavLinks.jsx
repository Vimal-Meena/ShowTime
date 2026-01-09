import { Link } from "react-router-dom";

export const NavLinks = () => {
  return (
    <nav className='flex items-center gap-8 text-sm font-medium'>
      <Link to='/' className='text-gray-900 hover:underline'>
        Home
      </Link>
      <Link to='#movies' className='text-gray-900 hover:underline'>
        Movies
      </Link>
      <Link to='#shows' className='text-gray-900 hover:underline'>
        TV Shows
      </Link>
    </nav>
  );
};
