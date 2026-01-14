aW1wb3J0 React from 'react';

const FormInput = ({ label, placeholder = '', required = false }) => (
  <div className="flex flex-col gap-2 w-full">
    <label htmlFor={label.toLowerCase().replace(/\W/g, '')} className="text-base font-normal text-black">
      {label}{required && '*'}
    </label>
    <input
      type="text"
      id={label.toLowerCase().replace(/\W/g, '')}
      placeholder={placeholder}
      className="bg-gray-100 rounded-md py-3 px-4 outline-none focus:ring-2 focus:ring-gray-300 text-base font-normal"
      required={required}
    />
  </div>
);

const CheckoutForm = () => (
  <form className="flex flex-col gap-8 w-full lg:w-1/2">
    <FormInput label="First Name" required />
    <FormInput label="Company Name" />
    <FormInput label="Street Address" required />
    <FormInput label="Apartment, floor, etc. (optional)" />
    <FormInput label="Town/City" required />
    <FormInput label="Phone Number" required />
    <FormInput label="Email Address" required />
    <div className="flex items-center gap-4 mt-4">
      <input type="checkbox" id="saveInfo" className="w-6 h-6 rounded-md bg-red-500" />
      <label htmlFor="saveInfo" className="text-base font-normal text-black">Save this information for faster check-out next time</label>
    </div>
  </form>
);

export default CheckoutForm;
