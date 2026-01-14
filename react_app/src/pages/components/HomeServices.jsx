aW1wb3J0 React from 'react';
import ServiceCard from './ServiceCard';

const HomeServices = () => {
  const services = [
    { id: 1, iconName: 'Delivery', title: 'FREE AND FAST DELIVERY', description: 'Free delivery for all orders over $140' },
    { id: 2, iconName: 'Customer Service', title: '24/7 CUSTOMER SERVICE', description: 'Friendly 24/7 customer support' },
    { id: 3, iconName: 'Secure', title: 'MONEY BACK GUARANTEE', description: 'We return money within 30 days' }
  ];

  return (
    <div className="flex flex-col md:flex-row justify-center gap-20 mt-20">
      {services.map(service => (
        <ServiceCard
          key={service.id}
          iconName={service.iconName}
          title={service.title}
          description={service.description}
        />
      ))}
    </div>
  );
};

export default HomeServices;
