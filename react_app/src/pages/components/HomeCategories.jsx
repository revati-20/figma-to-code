aW1wb3J0 React from 'react';
import CategoryCard from './CategoryCard';
import ArrowButton from './ArrowButton';

const HomeCategories = () => {
  const categories = [
    { id: 1, title: 'Phones', isActive: false },
    { id: 2, title: 'Computers', isActive: false },
    { id: 3, title: 'SmartWatch', isActive: false },
    { id: 4, title: 'Camera', isActive: true },
    { id: 5, title: 'HeadPhones', isActive: false },
    { id: 6, title: 'Gaming', isActive: false },
  ];

  return (
    <div className="mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="w-5 h-10 bg-red-500 rounded-md"></div>
            <h2 className="text-base font-semibold text-red-500">Categories</h2>
          </div>
          <h1 className="text-4xl font-semibold">Browse By Category</h1>
        </div>
        <div className="flex gap-2">
          <ArrowButton direction="left" />
          <ArrowButton direction="right" />
        </div>
      </div>

      <div className="flex overflow-x-auto gap-8 mt-16 pb-4">
        {categories.map(category => (
          <CategoryCard key={category.id} title={category.title} isActive={category.isActive} />
        ))}
      </div>
    </div>
  );
};

export default HomeCategories;
