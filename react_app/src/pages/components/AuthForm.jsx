aW1wb3J0 React from 'react';
import { Link } from 'react-router-dom';

const AuthInput = ({ label, type = 'text', placeholder = '' }) => (
  <div className="flex flex-col gap-2 w-full">
    <label htmlFor={label.toLowerCase()} className="text-base font-normal text-black">{label}</label>
    <input
      type={type}
      id={label.toLowerCase()}
      placeholder={placeholder}
      className="py-2 border-b border-gray-400 outline-none focus:border-black transition-colors bg-white"
    />
  </div>
);

const AuthForm = ({ title, subtitle, type }) => {
  const isSignup = type === 'signup';

  return (
    <div className="flex flex-col gap-12 w-full max-w-sm">
      <div className="flex flex-col gap-6">
        <h1 className="text-4xl font-medium text-black">{title}</h1>
        <p className="text-base font-normal text-black">{subtitle}</p>
      </div>
      <form className="flex flex-col gap-8">
        {isSignup && <AuthInput label="Name" placeholder="" />}
        <AuthInput label="Email or Phone Number" placeholder="" />
        <AuthInput label="Password" type="password" placeholder="" />

        <div className={`flex ${isSignup ? 'justify-center' : 'justify-between'} items-center mt-4`}>
          <button type="submit" className="bg-red-500 text-white px-12 py-4 rounded-md text-base font-medium w-full max-w-xs">
            {isSignup ? 'Create Account' : 'Log In'}
          </button>
          {!isSignup && (
            <Link to="#" className="text-red-500 text-base font-normal hover:underline">Forget Password?</Link>
          )}
        </div>

        {isSignup && (
          <div className="flex flex-col gap-6 mt-6">
            <button type="button" className="flex items-center justify-center gap-4 border border-gray-400 rounded-md py-4 px-8 w-full">
              <div className="w-6 h-6 bg-gray-300 text-gray-700 flex items-center justify-center">G</div>
              <p className="text-base font-normal text-black">Sign up with Google</p>
            </button>
            <div className="flex justify-center items-center gap-4">
              <p className="text-base font-normal text-black">Already have account?</p>
              <Link to="/login" className="relative group">
                <p className="text-base font-medium text-black">Log in</p>
                <span className="absolute left-0 bottom-0 w-full h-px bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </Link>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default AuthForm;
