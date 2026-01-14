aW1wb3J0 React from 'react';
import DropdownIcon from './DropdownIcon';

const SidebarItem = ({ text, hasDropdown = false }) => (
  <div className="flex justify-between items-center w-full">
    <p className="text-base font-normal leading-6 text-black">{text}</p>
    {hasDropdown && <DropdownIcon />}
  </div>
);

const HomeSidebar = () => {
  return (
    <div className="flex flex-col gap-4 pr-10 border-r border-gray-200">
      <SidebarItem text="Woman’s Fashion" hasDropdown />
      <SidebarItem text="Men’s Fashion" hasDropdown />
      <SidebarItem text="Electronics" />
      <SidebarItem text="Home & Lifestyle" />
      <SidebarItem text="Medicine" />
      <SidebarItem text="Sports & Outdoor" />
      <SidebarItem text="Baby’s & Toys" />
      <SidebarItem text="Groceries & Pets" />
      <SidebarItem text="Health & Beauty" />
    </div>
  );
};

export default HomeSidebar;
