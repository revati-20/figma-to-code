aW1wb3J0 React from 'react';
import HeaderTop from './components/HeaderTop';
import HeaderMain from './components/HeaderMain';
import Footer from './components/Footer';
import Roadmap from './components/Roadmap';
import ServiceCard from './components/ServiceCard';
import ArrowButton from './components/ArrowButton';

const About = () => {
  const teamMembers = [
    { name: 'Tom Cruise', role: 'Founder & Chairman', image: 'image 46' },
    { name: 'Emma Watson', role: 'Managing Director', image: 'image 51' },
    { name: 'Will Smith', role: 'Product Designer', image: 'image 47' },
  ];

  const stats = [
    { count: '10.5k', label: 'Sallers active our site' },
    { count: '33k', label: 'Mopnthly Produduct Sale', isRed: true },
    { count: '45.5k', label: 'Customer active in our site' },
    { count: '25k', label: 'Anual gross sale in our site' },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center bg-white text-black">
      <HeaderTop />
      <HeaderMain />
      <div className="w-full max-w-6xl mx-auto px-4 md:px-0 my-10">
        <Roadmap path={['Home', 'About']} />
        <div className="flex flex-col lg:flex-row gap-20 items-center mt-20">
          <div className="flex flex-col gap-10 lg:w-1/2">
            <h1 className="text-6xl font-semibold leading-tight">Our Story</h1>
            <p className="text-base leading-relaxed">
              Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region.
            </p>
            <p className="text-base leading-relaxed">
              Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging from consumer.
            </p>
          </div>
          <div className="relative w-full lg:w-1/2 h-96 bg-pink-300 flex items-end justify-center overflow-hidden rounded-md">
            <div className="w-full h-full flex items-center justify-center bg-gray-300 text-gray-700">Image</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-40">
          {stats.map((stat, index) => (
            <div key={index} className={`flex flex-col items-center justify-center p-6 border border-gray-300 rounded-md shadow-sm ${stat.isRed ? 'bg-red-500 text-white shadow-md' : 'bg-white text-black'}`}>
              <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-gray-800">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-black">
                  <div className="w-10 h-10 bg-gray-300 text-xs flex items-center justify-center text-gray-700">Icon</div>
                </div>
              </div>
              <h2 className={`text-4xl font-bold mt-4 ${stat.isRed ? 'text-white' : 'text-black'}`}>{stat.count}</h2>
              <p className={`text-base mt-2 ${stat.isRed ? 'text-white' : 'text-black'}`}>{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-40">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="flex flex-col gap-8">
                <div className="relative w-full h-96 bg-gray-50 rounded-md flex items-end justify-center overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center bg-gray-300 text-gray-700">Image</div>
                </div>
                <div className="flex flex-col gap-4">
                  <h2 className="text-4xl font-medium">{member.name}</h2>
                  <p className="text-base font-normal">{member.role}</p>
                  <div className="flex gap-4">
                    <a href="#" className="text-black hover:text-gray-600">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.064 7.64L12.5 12l2.564 2.36a1 1 0 01-1.33 1.54L11.5 13.5l-2.734 2.5a1 1 0 01-1.33-1.54L9.5 12 6.936 9.64a1 1 0 011.33-1.54L11.5 10.5l2.734-2.5a1 1 0 011.33 1.54z"></path>
                      </svg>
                    </a>
                    <a href="#" className="text-black hover:text-gray-600">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12s4.477 10 10 10 10-4.477 10-10zM14.545 8.93c-.482-.162-1.206-.217-2.029-.217-1.341 0-2.31.258-3.033.774-.724.516-1.085 1.408-1.085 2.678 0 .807.195 1.488.586 2.043.391.554.914.908 1.564 1.06.65.152 1.341.17 2.05.05.709-.12 1.306-.402 1.791-.845.485-.443.791-1.037.919-1.782.02-.134.03-.27.03-.406 0-.258-.02-.455-.06-.59a.747.747 0 00-.06-.11l-.01-.01c-.134-.02-.3-.03-.497-.03-.23 0-.46.03-.687.085-.226.056-.44.137-.64.24-.2.103-.38.23-.538.384a.972.972 0 00-.285.505c-.06.2-.09.4-.09.61 0 .22.03.414.09.585.06.17.152.308.277.41.124.102.285.18.483.232.198.05.405.075.62.075.24 0 .467-.02.68-.06.213-.04.4-.09.56-.16.16-.07.288-.13.38-.19.09-.06.15-.1.17-.11.02-.01.03-.02.03-.02z"></path>
                      </svg>
                    </a>
                    <a href="#" className="text-black hover:text-gray-600">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12s4.477 10 10 10 10-4.477 10-10zM17.485 12c0-.5-.403-.903-.903-.903h-2.181v1.806h2.181c.5 0 .903-.403.903-.903zm-7.234 3.608v-7.215h1.806c.5 0 .903.403.903.903v5.409c0 .5-.403.903-.903.903h-1.806z"></path>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <div className="flex gap-3">
              <div className="w-3 h-3 rounded-full bg-black"></div>
              <div className="w-3 h-3 rounded-full bg-black"></div>
              <div className="relative w-4 h-4 rounded-full border-2 border-black flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
              </div>
              <div className="w-3 h-3 rounded-full bg-black"></div>
              <div className="w-3 h-3 rounded-full bg-black"></div>
            </div>
          </div>
        </div>

        <div className="mt-40 mb-32">
          <HomeServices />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
