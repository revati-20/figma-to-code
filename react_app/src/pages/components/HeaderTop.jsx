aW1wb3J0 React from 'react';
import DropdownIcon from './DropdownIcon';

const HeaderTop = () => {
  return (
    <div className="w-full bg-black text-white py-3 flex justify-center">
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row justify-center md:justify-end items-center gap-2 md:gap-40 px-4">
        <div className="flex items-center gap-2">
          <p className="text-sm font-normal">Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</p>
          <a href="#" className="text-sm font-semibold underline">ShopNow</a>
        </div>
        <div className="flex items-center gap-1">
          <p className="text-sm font-normal">English</p>
          <DropdownIcon color="white" />
        </div>
      </div>
    </div>
  );
};

export default HeaderTop;
