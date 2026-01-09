import { useState } from "react";
import useAuth from "../../hooks/useAuth";

export const SignIn = () => {
  const {
    showSignInModal,
    closeModals,
    signIn,
    openSignUpModal,
    error,
    isLoading,
    clearError,
  } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  if (!showSignInModal) return null;

  const handleChange = (e) => {
    clearError();
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signIn(formData);
      // closeModals();
    } catch (err) {
      console.error("Sign in failed:", err);
    }
  };
  const switchToSignUp = () => {
    setFormData
    openSignUpModal();
  }

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
      <div
        className='w-full max-w-md p-8 bg-white rounded-2xl shadow-lg dark:bg-gray-800'
        onClick={(e) => e.stopPropagation()}
      >
        <div className='flex justify-end'>
          <button onClick={closeModals} className='hover:cursor-pointer'>
            ✕
          </button>
        </div>
        {/* Header */}
        <h2 className='text-2xl font-bold text-gray-900 dark:text-white mb-2'>
          Welcome Back
        </h2>
        <p className='text-sm text-gray-500 dark:text-gray-400 mb-6'>
          Please Sign In to your account
        </p>
        {error && (
          <div className='mb-4 text-sm text-red-600 dark:text-red-400'>
            {error}
          </div>
        )}

        {/* Form */}
        <form className='space-y-5' onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <label
              htmlFor='email'
              className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
            >
              Email address
            </label>
            <input
              type='email'
              id='email'
              name='email'
              value={formData.email}
              onChange={handleChange}
              placeholder='you@example.com'
              required
              className='w-full p-3 text-sm rounded-lg border border-gray-300 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400'
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor='password'
              className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
            >
              Password
            </label>
            <input
              type='password'
              id='password'
              name='password'
              value={formData.password}
              onChange={handleChange}
              required
              className='w-full p-3 text-sm rounded-lg border border-gray-300 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400'
            />
          </div>

          {/* Remember Me */}
          <div className='flex items-center justify-between'>
            <label className='flex items-center text-sm text-gray-600 dark:text-gray-400'>
              <input
                type='checkbox'
                className='w-4 h-4 mr-2 border-gray-300 rounded accent-blue-600'
              />
              Remember me
            </label>
            <button className='text-sm text-blue-600 hover:underline dark:text-blue-400'>
              Forgot password?
            </button>
          </div>

          {/* Button */}
          <button
            type='submit'
            className='w-full py-3 text-white bg-blue-600 rounded-lg font-medium text-sm hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 transition duration-200 dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus:ring-blue-700'
            disabled={isLoading}
          >
            {isLoading ? "Signing In..." : "Sign In"}
          </button>

          {/* Footer */}
          <p className='text-sm text-center text-gray-500 dark:text-gray-400'>
            Don’t have an account?{" "}
            <button
              className='font-medium text-blue-600 hover:underline hover:cursor-pointer dark:text-blue-400'
              onClick={switchToSignUp}
            >
              Sign Up
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};
