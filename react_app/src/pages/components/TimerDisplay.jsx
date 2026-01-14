aW1wb3J0 React from 'react';

const TimerDisplay = ({ value, label }) => (
  <div className="flex flex-col items-center gap-1">
    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-white">
      <div className="flex flex-col items-center justify-center">
        <p className="text-black text-xl font-semibold leading-5">{value}</p>
        <p className="text-black text-xs font-normal leading-4">{label}</p>
      </div>
    </div>
  </div>
);

export default TimerDisplay;
