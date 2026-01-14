aW1wb3J0 React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white py-20 flex flex-col items-center justify-center mt-20">
      <div className="w-full max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold">Exclusive</h2>
          <h3 className="text-xl font-medium">Subscribe</h3>
          <p className="text-base font-normal">Get 10% off your first order</p>
          <div className="relative flex items-center border border-gray-500 rounded-md py-3 px-4">
            <input type="email" placeholder="Enter your email" className="bg-transparent text-white placeholder-gray-400 outline-none w-full" />
            <button className="absolute right-4">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 5l7 7-7 7M5 12h14"></path>
              </svg>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-medium">Support</h3>
          <address className="not-italic flex flex-col gap-2">
            <p className="text-base">111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
            <p className="text-base">exclusive@gmail.com</p>
            <p className="text-base">+88015-88888-9999</p>
          </address>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-medium">Account</h3>
          <ul className="flex flex-col gap-2">
            <li><a href="#" className="text-base hover:underline">My Account</a></li>
            <li><a href="/login" className="text-base hover:underline">Login / Register</a></li>
            <li><a href="/cart" className="text-base hover:underline">Cart</a></li>
            <li><a href="#" className="text-base hover:underline">Wishlist</a></li>
            <li><a href="#" className="text-base hover:underline">Shop</a></li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-medium">Quick Link</h3>
          <ul className="flex flex-col gap-2">
            <li><a href="#" className="text-base hover:underline">Privacy Policy</a></li>
            <li><a href="#" className="text-base hover:underline">Terms Of Use</a></li>
            <li><a href="#" className="text-base hover:underline">FAQ</a></li>
            <li><a href="#" className="text-base hover:underline">Contact</a></li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-medium">Download App</h3>
          <p className="text-xs font-medium">Save $3 with App New User Only</p>
          <div className="flex items-center gap-2">
            <div className="w-20 h-20 bg-gray-300 text-gray-700 flex items-center justify-center">QR Code</div>
            <div className="flex flex-col gap-1">
              <div className="w-28 h-10 bg-gray-300 text-gray-700 flex items-center justify-center">Google Play</div>
              <div className="w-28 h-10 bg-gray-300 text-gray-700 flex items-center justify-center">App Store</div>
            </div>
          </div>
          <div className="flex gap-4">
            <a href="#"><div className="w-6 h-6 bg-gray-300 text-gray-700 flex items-center justify-center">F</div></a>
            <a href="#"><div className="w-6 h-6 bg-gray-300 text-gray-700 flex items-center justify-center">T</div></a>
            <a href="#"><div className="w-6 h-6 bg-gray-300 text-gray-700 flex items-center justify-center">I</div></a>
            <a href="#"><div className="w-6 h-6 bg-gray-300 text-gray-700 flex items-center justify-center">L</div></a>
          </div>
        </div>
      </div>
      <div className="w-full border-t border-gray-600 mt-16 pt-4 text-center text-gray-500 text-base">
        <p>Copyright Rimel 2022. All right reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
