aW1wb3J0 React from 'react';
import StarRating from './StarRating';

const ProductCard = ({ product }) => {
  const { discount, title, currentPrice, oldPrice, rating, reviews, showAddToCart, newBadge, colors } = product;

  return (
    <div className="flex flex-col gap-4 w-64">
      <div className="relative flex items-center justify-center h-60 bg-gray-50 rounded-md">
        {discount && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-3 py-1 rounded">
            {discount}
          </div>
        )}
        {newBadge && (
          <div className="absolute top-3 left-3 bg-green-500 text-white text-xs px-3 py-1 rounded">
            NEW
          </div>
        )}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button className="flex items-center justify-center w-8 h-8 rounded-full bg-white">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
          </button>
          <button className="flex items-center justify-center w-8 h-8 rounded-full bg-white">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
            </svg>
          </button>
        </div>
        <div className="flex items-center justify-center w-40 h-40 bg-gray-300 text-gray-700">Image</div>
        {showAddToCart && (
          <button className="absolute bottom-0 left-0 w-full py-2 bg-black text-white font-medium text-base rounded-b-md">
            Add To Cart
          </button>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-black text-base font-medium leading-6">{title}</h3>
        <div className="flex items-center gap-3">
          <p className="text-red-500 text-base font-medium leading-6">${currentPrice}</p>
          {oldPrice && (
            <p className="text-gray-500 text-base font-medium leading-6 line-through">${oldPrice}</p>
          )}
        </div>
        <StarRating rating={rating} reviews={reviews} />
        {colors && (
          <div className="flex gap-2 mt-2">
            {colors.map((color, index) => (
              <div key={index} className={`w-5 h-5 rounded-full ${color.bgColor} ${color.isActive ? 'border-2 border-gray-600' : ''}`}></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
