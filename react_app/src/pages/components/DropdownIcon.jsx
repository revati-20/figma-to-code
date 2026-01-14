aW1wb3J0 React from 'react';

const DropdownIcon = ({ color = 'black' }) => (
  <div className="flex items-center justify-center w-6 h-6">
    <svg className={`w-3 h-3 text-${color === 'white' ? 'white' : 'black'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
    </svg>
  </div>
);

export default DropdownIcon;
