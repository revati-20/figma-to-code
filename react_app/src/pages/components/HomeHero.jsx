aW1wb3J0 React from 'react';
import UnderlineText from './UnderlineText';

const HomeHero = () => (
  <div className="relative w-full h-96 bg-black rounded-md flex items-center px-16 overflow-hidden">
    <div className="flex flex-col gap-5 relative z-10">
      <div className="flex items-center gap-6">
        <div className="w-10 h-12 bg-gray-300 text-gray-700 flex items-center justify-center">Apple</div>
        <p className="text-white text-base font-normal leading-6">iPhone 14 Series</p>
      </div>
      <h1 className="text-white text-5xl font-semibold leading-tight">Up to 10% off Voucher</h1>
      <div className="flex items-center gap-2">
        <UnderlineText color="white">Shop Now</UnderlineText>
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 5l7 7-7 7M5 12h14"></path>
        </svg>
      </div>
    </div>
    <div className="absolute right-0 bottom-0 top-0 w-2/3 flex items-center justify-center opacity-80">
      <div className="w-full h-full bg-gray-300 text-gray-700 flex items-center justify-center">Image</div>
    </div>
    <div className="absolute bottom-8 right-8 flex gap-3">
      <div className="w-3 h-3 rounded-full bg-white"></div>
      <div className="w-3 h-3 rounded-full bg-white"></div>
      <div className="relative w-4 h-4 rounded-full border-2 border-white flex items-center justify-center">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
      </div>
      <div className="w-3 h-3 rounded-full bg-white"></div>
      <div className="w-3 h-3 rounded-full bg-white"></div>
    </div>
  </div>
);

export default HomeHero;
