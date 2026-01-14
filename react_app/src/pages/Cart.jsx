aW1wb3J0 React from 'react';
import HeaderTop from './components/HeaderTop';
import HeaderMain from './components/HeaderMain';
import Footer from './components/Footer';
import Roadmap from './components/Roadmap';
import CartSummary from './components/CartSummary';

const Cart = () => {
  const cartItems = [
    { id: 1, image: 'g27cq4-500x500 1', title: 'LCD Monitor', price: 650, quantity: 1 },
    { id: 2, image: 'g92-2-500x500 1', title: 'H1 Gamepad', price: 550, quantity: 2 }
  ];

  return (
    <div className="min-h-screen flex flex-col items-center bg-white text-black">
      <HeaderTop />
      <HeaderMain />
      <div className="w-full max-w-6xl mx-auto px-4 md:px-0 my-10">
        <Roadmap path={['Home', 'Cart']} />
        <div className="flex flex-col gap-20 mt-20">
          <div className="flex flex-col gap-10">
            <div className="bg-white rounded-md shadow-md p-6 flex justify-between">
              <p className="text-base font-normal">Product</p>
              <p className="text-base font-normal">Price</p>
              <p className="text-base font-normal">Quantity</p>
              <p className="text-base font-normal">Subtotal</p>
            </div>
            {cartItems.map(item => (
              <div key={item.id} className="bg-white rounded-md shadow-md p-6 flex justify-between items-center">
                <div className="flex items-center gap-4 w-1/4">
                  <button className="flex items-center justify-center w-6 h-6 rounded-full bg-red-500 text-white font-bold text-xs">
                    X
                  </button>
                  <div className="flex items-center justify-center w-14 h-14 bg-gray-300 text-gray-700">Image</div>
                  <p className="text-base font-normal">{item.title}</p>
                </div>
                <p className="text-base font-normal">${item.price}</p>
                <div className="flex items-center border border-gray-400 rounded-md p-2">
                  <p className="text-base font-normal">{String(item.quantity).padStart(2, '0')}</p>
                  <div className="flex flex-col ml-4">
                    <button className="w-4 h-4 flex items-center justify-center">
                      <svg className="w-2 h-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd"></path>
                      </svg>
                    </button>
                    <button className="w-4 h-4 flex items-center justify-center">
                      <svg className="w-2 h-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
                      </svg>
                    </button>
                  </div>
                </div>
                <p className="text-base font-normal">${item.price * item.quantity}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-between">
            <button className="px-12 py-4 border border-black rounded-md text-base font-medium">Return To Shop</button>
            <button className="px-12 py-4 border border-black rounded-md text-base font-medium">Update Cart</button>
          </div>

          <div className="flex justify-end gap-16 mt-10">
            <div className="flex items-start gap-4">
              <input type="text" placeholder="Coupon Code" className="border border-black rounded-md px-6 py-4 text-base font-normal outline-none focus:ring-2 focus:ring-black" />
              <button className="bg-red-500 text-white px-12 py-4 rounded-md text-base font-medium">Apply Coupon</button>
            </div>
            <CartSummary subtotal={1750} shipping="Free" total={1750} />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
