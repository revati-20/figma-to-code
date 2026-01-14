aW1wb3J0 React from 'react';
import UnderlineText from './UnderlineText';

const NewArrivalCard = ({ title, description, shopNowLink }) => (
  <div className="flex flex-col gap-4 text-white text-left z-10 w-full">
    <h3 className="text-2xl font-semibold leading-6">{title}</h3>
    <p className="text-sm font-normal leading-tight">{description}</p>
    <div className="mt-2">
      <UnderlineText color="white">Shop Now</UnderlineText>
    </div>
  </div>
);

const HomeNewArrival = () => (
  <div className="mt-20">
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <div className="w-5 h-10 bg-red-500 rounded-md"></div>
        <h2 className="text-base font-semibold text-red-500">Featured</h2>
      </div>
      <h1 className="text-4xl font-semibold">New Arrival</h1>
    </div>

    <div className="flex flex-col lg:flex-row gap-8 mt-16">
      <div className="relative w-full lg:w-1/2 h-full min-h-96 bg-black rounded-md flex items-end p-8 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-80">
          <div className="w-full h-full bg-gray-300 text-gray-700 flex items-center justify-center">Image</div>
        </div>
        <NewArrivalCard
          title="PlayStation 5"
          description="Black and White version of the PS5 coming out on sale."
        />
      </div>
      <div className="flex flex-col gap-8 w-full lg:w-1/2">
        <div className="relative w-full h-full min-h-48 bg-gray-900 rounded-md flex items-end p-8 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center opacity-80">
            <div className="w-full h-full bg-gray-300 text-gray-700 flex items-center justify-center">Image</div>
          </div>
          <NewArrivalCard
            title="Women’s Collections"
            description="Featured woman collections that give you another vibe."
          />
        </div>
        <div className="flex flex-col md:flex-row gap-8 w-full">
          <div className="relative w-full md:w-1/2 h-full min-h-48 bg-black rounded-md flex items-end p-8 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center opacity-80">
              <div className="w-full h-full bg-gray-300 text-gray-700 flex items-center justify-center">Image</div>
            </div>
            <NewArrivalCard
              title="Speakers"
              description="Amazon wireless speakers"
            />
          </div>
          <div className="relative w-full md:w-1/2 h-full min-h-48 bg-black rounded-md flex items-end p-8 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center opacity-80">
              <div className="w-full h-full bg-gray-300 text-gray-700 flex items-center justify-center">Image</div>
            </div>
            <NewArrivalCard
              title="Perfume"
              description="GUCCI INTENSE OUD EDP"
            />
          </div>
        </div>
      </div>
    </div>
);

export default HomeNewArrival;
