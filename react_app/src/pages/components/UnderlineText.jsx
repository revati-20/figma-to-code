aW1wb3J0 React from 'react';

const UnderlineText = ({ children, color = 'black' }) => (
  <div className="relative inline-block">
    <p className={`text-${color} font-medium text-base leading-6`}>{children}</p>
    <div className={`absolute bottom-0 left-0 w-full border-b border-${color}`}></div>
  </div>
);

export default UnderlineText;
