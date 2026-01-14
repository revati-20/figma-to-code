aW1wb3J0 React from 'react';
import ProductCard from './ProductCard';

const HomeBestSelling = () => {
  const products = [
    { id: 1, title: 'The north coat', currentPrice: 260, oldPrice: 360, rating: 5, reviews: 65, showAddToCart: false },
    { id: 2, title: 'Gucci duffle bag', currentPrice: 960, oldPrice: 1160, rating: 4.5, reviews: 65, showAddToCart: true },
    { id: 3, title: 'RGB liquid CPU Cooler', currentPrice: 160, oldPrice: 170, rating: 4.5, reviews: 65, showAddToCart: false },
    { id: 4, title: 'Small BookSelf', currentPrice: 360, oldPrice: null, rating: 5, reviews: 65, showAddToCart: false }
  ];

  return (
    <div className="mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="w-5 h-10 bg-red-500 rounded-md"></div>
            <h2 className="text-base font-semibold text-red-500">This Month</h2>
          </div>
          <h1 className="text-4xl font-semibold">Best Selling Products</h1>
        </div>
        <button className="bg-red-500 text-white px-12 py-4 rounded-md text-base font-medium">View All</button>
      </div>

      <div className="flex overflow-x-auto gap-8 mt-16 pb-4">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default HomeBestSelling;
