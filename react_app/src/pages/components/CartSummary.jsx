aW1wb3J0 React from 'react';

const CartSummary = ({ subtotal, shipping, total, isCheckout = false }) => (
  <div className={`border-2 border-black rounded-md p-6 flex flex-col gap-4 ${isCheckout ? 'w-full lg:w-96' : 'w-full md:w-fit'}`}>
    <h2 className="text-xl font-medium text-black">Cart Total</h2>
    <div className="flex justify-between items-center pb-2 border-b border-gray-400">
      <p className="text-base font-normal text-black">Subtotal:</p>
      <p className="text-base font-normal text-black">${subtotal}</p>
    </div>
    <div className="flex justify-between items-center pb-2 border-b border-gray-400">
      <p className="text-base font-normal text-black">Shipping:</p>
      <p className="text-base font-normal text-black">{shipping}</p>
    </div>
    <div className="flex justify-between items-center">
      <p className="text-base font-normal text-black">Total:</p>
      <p className="text-base font-normal text-black">${total}</p>
    </div>
    {!isCheckout && (
      <button className="bg-red-500 text-white px-12 py-4 rounded-md text-base font-medium w-fit self-center mt-4">
        Procees to checkout
      </button>
    )}
  </div>
);

export default CartSummary;
