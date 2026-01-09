import { useState } from "react";
import useAuth from "../../hooks/useAuth";

export const SignUp = () => {
  const {
    showSignUpModal,
    closeModals,
    signUp,
    openSignInModal,
    error,
    isLoading,
    clearError,
  } = useAuth();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [validateError, setValidateError] = useState("");
  if (!showSignUpModal) return null;

  const handleChange = (e) => {
    clearError();
    setValidateError("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setValidateError("Passwords do not match");
      return;
    }
    if (formData.password.length < 6) {
      setValidateError("Password must be at least 6 characters long");
      return;
    }
    // Excluding confirmPassword before sending it to backend
    const { confirmPassword, ...signUpData } = formData;
    await signUp(signUpData);
    closeModals();
  };
  const switchToSignIn = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    openSignInModal();
  };
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
      <div className='w-full max-w-md p-8 bg-white rounded-2xl shadow-lg dark:bg-gray-800'>
        {/* Close Button */}
        <div className='flex justify-end'>
          <button onClick={closeModals} className='hover:cursor-pointer'>
            ✕
          </button>
        </div>

        <h2 className='text-2xl font-bold mb-2'>Create an Account</h2>
        <p className='text-sm text-gray-500 mb-6'>Register-Sign Up</p>

        {(error || validateError) && (
          <div className='mb-4 text-sm text-red-600 dark:text-red-400'>
            {validateError || error}
          </div>
        )}
        <form className='space-y-5' onSubmit={handleSubmit}>
          {/* NAME */}
          <div className='grid grid-cols-2 gap-4'>
            <input
              type='text'
              id='firstName'
              name='firstName'
              value={formData.firstName}
              onChange={handleChange}
              placeholder='First Name'
              required
              className='p-3 border rounded-lg'
            />
            <input
              type='text'
              id='lastName'
              name='lastName'
              value={formData.lastName}
              onChange={handleChange}
              placeholder='Last Name'
              required
              className='p-3 border rounded-lg'
            />
          </div>

          {/* EMAIL */}
          <input
            type='email'
            id='email'
            name='email'
            value={formData.email}
            onChange={handleChange}
            placeholder='Email'
            required
            className='w-full p-3 border rounded-lg'
          />

          {/* PASSWORD */}
          <input
            type='password'
            id='password'
            name='password'
            value={formData.password}
            onChange={handleChange}
            placeholder='Password'
            required
            className='w-full p-3 border rounded-lg'
          />

          {/* CONFIRM PASSWORD */}
          <input
            type='password'
            id='confirmPassword'
            name='confirmPassword'
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder='Confirm Password'
            required
            className='w-full p-3 border rounded-lg'
          />
          {/* SUBMIT */}
          <button
            type='submit'
            className='w-full py-3 bg-blue-600 text-white rounded-lg'
            disabled={isLoading}
          >
            {isLoading ? "Signing Up..." : "Sign Up"}
          </button>

          {/* FOOTER */}
          <p className='text-sm text-center text-gray-500'>
            Already have an account?{" "}
            <button
              type='button'
              className='font-medium text-blue-600 hover:underline hover:cursor-pointer'
              onClick={switchToSignIn}
            >
              Sign In
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};
