import { NavLinks } from "./NavLinks";
import { Search } from "./Search";
import { ShowtimeNav } from "./ShowtimeNav";
import { SignInSignup } from "./SignInSignup";

export default function Header() {
  return (
    <header className='sticky top-0 z-50 w-full'>
      {/* TOP BAR */}
      <div className='bg-white'>
        <div className='max-w-screen-xl mx-auto flex items-center justify-between px-6 py-1'>
          <ShowtimeNav />
          <SignInSignup />
        </div>
      </div>

      {/* SECOND NAV */}
      <div className='bg-gray-50'>
        <div className='max-w-screen-xl mx-auto flex items-center justify-between px-6 py-1'>
          <NavLinks />
          <Search />
        </div>
      </div>
    </header>
  );
}
