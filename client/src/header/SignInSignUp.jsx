import { SignIn, SignUp } from "./SignInSignUpModal";
import useAuth from "../hooks/useAuth";
import { useEffect, useRef, useState } from "react";

export const SignInSignup = () => {
  const {
    isAuthenticated,
    user,
    signOut,
    openSignInModal,
    showSignInModal,
    showSignUpModal,
  } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  const handleSignOut = ()=>{
    signOut();
    setShowDropdown(!showDropdown);
  }

  return (
    <div className='flex items-center gap-4'>
      {!isAuthenticated ? (
          <button
            className='text-sm font-semibold px-4 py-2 rounded-md text-gray-800 border border-gray-300 shadow-outer hover:text-blue-600 transition cursor-pointer'
            onClick={openSignInModal}
          >
            Sign In
          </button>
      ) : (
        <div ref={dropdownRef} className='relative'>
          <button
            type='button'
            onClick={() => setShowDropdown(!showDropdown)}
            className='flex items-center gap-2 text-sm font-medium text-heading hover:text-fg-brand hover:cursor-pointer'
          >
            <img
              className='w-7 h-7 rounded-full border border-gray-300'
              src='https://static.vecteezy.com/system/resources/thumbnails/069/293/709/small_2x/simple-avatar-design-concept-for-profile-icon-person-silhouette-on-isolated-transparent-ambience-png.png'
              alt='user photo'
            />
          </button>
          {showDropdown && (
            <div className='absolute left-1/2 -translate-x-1/2 mt-2 w-40 rounded-md bg-white shadow-lg border z-50 text-sm'>
              <div className='px-4 py-2 hover:bg-gray-100 cursor-pointer'>
                {user.firstName}
              </div>
              <button
                className='px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-600'
                onClick={handleSignOut}
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      )}
      {showSignInModal && <SignIn />}
      {showSignUpModal && <SignUp />}
    </div>
  );
};
