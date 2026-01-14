aW1wb3J0 React from 'react';
import ProductCard from './ProductCard';
import ArrowButton from './ArrowButton';

const HomeOurProducts = () => {
  const productsRow1 = [
    { id: 1, title: 'Breed Dry Dog Food', currentPrice: 100, oldPrice: null, rating: 3, reviews: 35, showAddToCart: false },
    { id: 2, title: 'CANON EOS DSLR Camera', currentPrice: 360, oldPrice: null, rating: 4, reviews: 95, showAddToCart: true },
    { id: 3, title: 'ASUS FHD Gaming Laptop', currentPrice: 700, oldPrice: null, rating: 5, reviews: 325, showAddToCart: false },
    { id: 4, title: 'Curology Product Set', currentPrice: 500, oldPrice: null, rating: 4, reviews: 145, showAddToCart: false }
  ];

  const productsRow2 = [
    { id: 5, newBadge: true, title: 'Kids Electric Car', currentPrice: 960, oldPrice: null, rating: 5, reviews: 65, colors: [{ bgColor: 'bg-red-600', isActive: true }, { bgColor: 'bg-gray-800', isActive: false }] },
    { id: 6, title: 'Jr. Zoom Soccer Cleats', currentPrice: 1160, oldPrice: null, rating: 5, reviews: 35, colors: [{ bgColor: 'bg-yellow-400', isActive: true }, { bgColor: 'bg-gray-800', isActive: false }] },
    { id: 7, newBadge: true, title: 'GP11 Shooter USB Gamepad', currentPrice: 660, oldPrice: null, rating: 4.5, reviews: 55, colors: [{ bgColor: 'bg-black', isActive: true }, { bgColor: 'bg-red-500', isActive: false }] },
    { id: 8, title: 'Quilted Satin Jacket', currentPrice: 660, oldPrice: null, rating: 4.5, reviews: 55, colors: [{ bgColor: 'bg-blue-800', isActive: true }, { bgColor: 'bg-red-500', isActive: false }] }
  ];

  return (
    <div className="mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="w-5 h-10 bg-red-500 rounded-md"></div>
            <h2 className="text-base font-semibold text-red-500">Our Products</h2>
          </div>
          <h1 className="text-4xl font-semibold">Explore Our Products</h1>
        </div>
        <div className="flex gap-2">
          <ArrowButton direction="left" />
          <ArrowButton direction="right" />
        </div>
      </div>

      <div className="flex flex-col gap-16 mt-16">
        <div className="flex overflow-x-auto gap-8 pb-4">
          {productsRow1.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="flex overflow-x-auto gap-8 pb-4">
          {productsRow2.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-16">
        <button className="bg-red-500 text-white px-12 py-4 rounded-md text-base font-medium">View All Products</button>
      </div>
    </div>
  );
};

export default HomeOurProducts;
