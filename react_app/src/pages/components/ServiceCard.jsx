aW1wb3J0 React from 'react';

const ServiceCard = ({ iconName, title, description }) => (
  <div className="flex flex-col items-center gap-6 w-64 text-center">
    <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-gray-800">
      <div className="flex items-center justify-center w-14 h-14 rounded-full bg-black">
        <div className="flex items-center justify-center w-10 h-10 bg-gray-300 text-xs text-gray-700">
          {iconName}
        </div>
      </div>
    </div>
    <div className="flex flex-col gap-2">
      <h3 className="text-2xl font-semibold leading-7 text-black">{title}</h3>
      <p className="text-sm font-normal leading-5 text-black">{description}</p>
    </div>
  </div>
);

export default ServiceCard;
