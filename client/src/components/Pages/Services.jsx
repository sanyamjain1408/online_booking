import React from 'react'
import com from '../../assets/com.png'

const Services = () => {
  const services = [
    { name: "Hair Cutting", desc: "Professional haircut with latest styles." },
    { name: "Beard Styling", desc: "Perfect beard trim and styling services." },
    { name: "Facial Care", desc: "Glowing facial treatments for all skin types." },
    { name: "Hair Coloring", desc: "Trendy hair coloring by professionals." },
    { name: "Massage Therapy", desc: "Relaxing head and shoulder massage." },
    { name: "Waxing", desc: "Smooth and clean waxing services." },
    { name: "Hair Spa", desc: "Deep nourishment for your hair." },
    { name: "Manicure", desc: "Hand care for both men and women." },
    { name: "Pedicure", desc: "Foot care to keep you refreshed." },
  ];
  return (
   <div className="text-center py-10 bg-[#11120F] min-h-screen">
         {/* Heading */}
         <h2 className="text-3xl font-bold mb-2 text-gray-200">Popular Services</h2>
   
         {/* Paragraph */}
         <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
           We are an end-to-end provider of salon and unisex grooming services in India which is why
            our range of salon services is quite comprehensive!.
         </p>
   
         {/* 3x3 Grid */}
         <div className=" grid grid-cols-1   sm:grid-cols-2 lg:grid-cols-3 gap-8 px-8">
           {services.map((service, index) => (
             <div
               key={index}
               className="bg-[#20201f] p-5 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center"
             >
               <img
                 src={com}
                 alt={service.name}
                 className="   w-20 h-20 object-contain rounded-lg mb-4"
               />
               <h3 className="text-lg font-semibold text-gray-200">
                 {service.name}
               </h3>
               <p className="text-gray-300 text-sm mt-1">{service.desc}</p>
             </div>
           ))}
         </div>
       </div>
  )
}

export default Services
