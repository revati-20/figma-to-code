aW1wb3J0 React from 'react';
import HeaderTop from './components/HeaderTop';
import HeaderMain from './components/HeaderMain';
import Footer from './components/Footer';
import Roadmap from './components/Roadmap';
import CheckoutForm from './components/CheckoutForm';
import CartSummary from './components/CartSummary';

const Checkout = () => {
  return (
    <div className="min-h-screen flex flex-col items-center bg-white text-black">
      <HeaderTop />
      <HeaderMain />
      <div className="w-full max-w-6xl mx-auto px-4 md:px-0 my-10">
        <Roadmap path={['Account', 'My Account', 'Product', 'View Cart', 'CheckOut']} />
        <h1 className="text-4xl font-medium mt-20">Billing Details</h1>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-40 mt-12">
          <CheckoutForm />
          <div className="flex flex-col gap-8 w-full lg:w-auto">
            <CartSummary subtotal={1750} shipping="Free" total={1750} isCheckout />
            <div className="flex flex-col gap-6 w-full lg:w-auto">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <input type="radio" name="payment" id="bank" className="w-6 h-6" defaultChecked />
                  <label htmlFor="bank" className="text-base font-normal">Bank</label>
                </div>
                <div className="flex gap-2">
                  <div className="w-10 h-7 bg-gray-300 text-xs flex items-center justify-center">Bkash</div>
                  <div className="w-10 h-7 bg-gray-300 text-xs flex items-center justify-center">Visa</div>
                  <div className="w-10 h-7 bg-gray-300 text-xs flex items-center justify-center">Mastercard</div>
                  <div className="w-10 h-7 bg-gray-300 text-xs flex items-center justify-center">Nagad</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <input type="radio" name="payment" id="cod" className="w-6 h-6" />
                <label htmlFor="cod" className="text-base font-normal">Cash on delivery</label>
              </div>
              <div className="flex items-center gap-4">
                <input type="text" placeholder="Coupon Code" className="border border-black rounded-md px-6 py-4 text-base font-normal outline-none focus:ring-2 focus:ring-black w-full" />
                <button className="bg-red-500 text-white px-12 py-4 rounded-md text-base font-medium">Apply Coupon</button>
              </div>
              <button className="bg-red-500 text-white px-12 py-4 rounded-md text-base font-medium w-fit">Place Order</button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Checkout;
