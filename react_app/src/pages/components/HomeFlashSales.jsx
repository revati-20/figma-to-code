aW1wb3J0 React from 'react';
import ProductCard from './ProductCard';
import ArrowButton from './ArrowButton';

const HomeFlashSales = () => {
  const products = [
    { id: 1, discount: '-40%', title: 'HAVIT HV-G92 Gamepad', currentPrice: 120, oldPrice: 160, rating: 5, reviews: 88, showAddToCart: false },
    { id: 2, discount: '-35%', title: 'AK-900 Wired Keyboard', currentPrice: 960, oldPrice: 1160, rating: 4, reviews: 75, showAddToCart: true },
    { id: 3, discount: '-30%', title: 'IPS LCD Gaming Monitor', currentPrice: 370, oldPrice: 400, rating: 5, reviews: 99, showAddToCart: false },
    { id: 4, discount: '-25%', title: 'S-Series Comfort Chair', currentPrice: 375, oldPrice: 400, rating: 4.5, reviews: 99, showAddToCart: false },
    { id: 5, discount: '-25%', title: 'S-Series Comfort Chair', currentPrice: 375, oldPrice: 400, rating: 4.5, reviews: 99, showAddToCart: false }
  ];

  const timer = {
    days: '03',
    hours: '23',
    minutes: '19',
    seconds: '56'
  };

  return (
    <div className="mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="w-5 h-10 bg-red-500 rounded-md"></div>
            <h2 className="text-base font-semibold text-red-500">Today’s</h2>
          </div>
          <h1 className="text-4xl font-semibold">Flash Sales</h1>
        </div>
        <div className="flex items-end gap-4">
          <div className="flex items-end gap-2">
            <div className="flex flex-col items-center">
              <span className="text-xs font-medium">Days</span>
              <span className="text-3xl font-bold">{timer.days}</span>
            </div>
            <span className="text-red-500 text-xl font-bold">:</span>
            <div className="flex flex-col items-center">
              <span className="text-xs font-medium">Hours</span>
              <span className="text-3xl font-bold">{timer.hours}</span>
            </div>
            <span className="text-red-500 text-xl font-bold">:</span>
            <div className="flex flex-col items-center">
              <span className="text-xs font-medium">Minutes</span>
              <span className="text-3xl font-bold">{timer.minutes}</span>
            </div>
            <span className="text-red-500 text-xl font-bold">:</span>
            <div className="flex flex-col items-center">
              <span className="text-xs font-medium">Seconds</span>
              <span className="text-3xl font-bold">{timer.seconds}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <ArrowButton direction="left" />
            <ArrowButton direction="right" />
          </div>
        </div>
      </div>

      <div className="flex overflow-x-auto gap-8 mt-16 pb-4">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex justify-center mt-16">
        <button className="bg-red-500 text-white px-12 py-4 rounded-md text-base font-medium">View All Products</button>
      </div>
    </div>
  );
};

export default HomeFlashSales;
