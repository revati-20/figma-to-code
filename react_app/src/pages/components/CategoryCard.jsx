aW1wb3J0 React from 'react';

const CategoryCard = ({ title, isActive }) => (
  <div className={`flex flex-col items-center justify-center w-40 h-36 border border-gray-300 rounded-md gap-4 p-4 ${isActive ? 'bg-red-500 text-white shadow-md' : 'bg-white text-black hover:bg-gray-100 transition-colors'}`}>
    <div className={`flex items-center justify-center w-14 h-14 bg-gray-300 text-gray-700 rounded-full ${isActive ? 'text-white' : 'text-black'}`}>
      Icon
    </div>
    <p className={`text-base font-normal leading-6 ${isActive ? 'text-white' : 'text-black'}`}>{title}</p>
  </div>
);

export default CategoryCard;
