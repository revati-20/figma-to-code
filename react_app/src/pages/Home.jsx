aW1wb3J0 React from 'react';
import HeaderTop from './components/HeaderTop';
import HeaderMain from './components/HeaderMain';
import Footer from './components/Footer';
import HomeSidebar from './components/HomeSidebar';
import HomeHero from './components/HomeHero';
import HomeFlashSales from './components/HomeFlashSales';
import HomeCategories from './components/HomeCategories';
import HomeBestSelling from './components/HomeBestSelling';
import HomeMusicPromo from './components/HomeMusicPromo';
import HomeNewArrival from './components/HomeNewArrival';
import HomeServices from './components/HomeServices';
import ArrowButton from './components/ArrowButton';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center bg-white text-black">
      <HeaderTop />
      <HeaderMain />
      <div className="w-full max-w-6xl mx-auto px-4 md:px-0">
        <div className="flex flex-col md:flex-row gap-8 md:gap-16 pt-8 pb-16 border-b border-gray-200">
          <div className="md:w-1/4">
            <HomeSidebar />
          </div>
          <div className="md:w-3/4 flex justify-center">
            <HomeHero />
          </div>
        </div>
        <HomeFlashSales />
        <div className="border-b border-gray-200 mt-20"></div>
        <HomeCategories />
        <div className="border-b border-gray-200 mt-20"></div>
        <HomeBestSelling />
        <div className="mt-20">
          <HomeMusicPromo />
        </div>
        <HomeNewArrival />
        <div className="mt-20 mb-32">
          <HomeServices />
        </div>
      </div>
      <Footer />
      <div className="fixed bottom-8 right-8">
        <ArrowButton direction="up" bgColor="gray-50" arrowColor="black" />
      </div>
    </div>
  );
};

export default Home;
