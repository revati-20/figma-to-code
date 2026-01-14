aW1wb3J0 React from 'react';
import TimerDisplay from './TimerDisplay';

const HomeMusicPromo = () => {
  const timer = {
    days: '05',
    hours: '23',
    minutes: '59',
    seconds: '35'
  };

  return (
    <div className="relative w-full h-auto py-16 bg-black rounded-md flex flex-col lg:flex-row items-center justify-between px-16 overflow-hidden">
      <div className="flex flex-col gap-8 text-white text-left max-w-md z-10">
        <div className="flex items-center gap-4">
          <div className="w-5 h-10 bg-green-500 rounded-md"></div>
          <h2 className="text-base font-semibold text-green-500">Categories</h2>
        </div>
        <h1 className="text-5xl font-semibold leading-tight">Enhance Your Music Experience</h1>
        <div className="flex gap-6 items-center">
          <TimerDisplay value={timer.days} label="Days" />
          <span className="text-white text-xl font-bold">:</span>
          <TimerDisplay value={timer.hours} label="Hours" />
          <span className="text-white text-xl font-bold">:</span>
          <TimerDisplay value={timer.minutes} label="Minutes" />
          <span className="text-white text-xl font-bold">:</span>
          <TimerDisplay value={timer.seconds} label="Seconds" />
        </div>
        <button className="bg-green-500 text-white px-12 py-4 rounded-md text-base font-medium w-fit mt-4">Buy Now!</button>
      </div>
      <div className="absolute right-0 top-0 bottom-0 w-2/3 flex items-center justify-center opacity-80 z-0">
        <div className="w-full h-full rounded-full bg-gray-300 text-gray-700 flex items-center justify-center">Image</div>
      </div>
    </div>
  );
};

export default HomeMusicPromo;
