aW1wb3J0 React from 'react';
import HeaderTop from './components/HeaderTop';
import HeaderMain from './components/HeaderMain';
import Footer from './components/Footer';
import AuthForm from './components/AuthForm';
import AuthImage from './components/AuthImage';

const Signup = () => {
  return (
    <div className="min-h-screen flex flex-col items-center bg-white text-black">
      <HeaderTop />
      <HeaderMain />
      <div className="w-full max-w-6xl mx-auto px-4 md:px-0 my-20 flex justify-center items-center">
        <div className="flex flex-col md:flex-row gap-16 md:gap-32 w-full justify-center items-center">
          <AuthImage src="dl.beatsnoop 1" alt="Side Image" />
          <AuthForm
            title="Create an account"
            subtitle="Enter your details below"
            type="signup"
          />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Signup;
