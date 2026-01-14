aW1wb3J0 React from 'react';

const ArrowButton = ({ direction, bgColor = 'gray-50', arrowColor = 'black', onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center justify-center w-12 h-12 rounded-full bg-${bgColor} hover:bg-gray-200 transition-colors`}
  >
    <svg className={`w-4 h-4 text-${arrowColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      {direction === 'left' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>}
      {direction === 'right' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>}
      {direction === 'up' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path>}
    </svg>
  </button>
);

export default ArrowButton;
