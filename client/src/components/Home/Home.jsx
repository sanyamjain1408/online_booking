import React from 'react'
import barber from '../../assets/barber.png'
import about from '../../assets/about.png'
import com from '../../assets/com.png'
import { Link } from 'react-router-dom'

const Home = () => {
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
    // first section
    <div className='w-full min-h-screen bg-[#11120F] text-white'>
    <div className='flex  flex-col space-y-5 md:space-y-0 md:flex-row items-end
  lg:items-center justify-between w-full h-screen pt-5 bg-[#11120F]'>
      <div className='w-full md:w-1/2 flex flex-col px-5 space-y-6 py-5 ml-20'>
      <p className='text-[#95d514] text-lg font-normal font-be-jost-pro
       w-full text-center lg:text-left'>
        Welcome to the BarBer Salon
        </p> 
       <h1 className='font-poppins text-5xl font-bold text-white text-center lg:text-left '>
        Professional Unisex Salon Services At our Store 
        </h1>    
        <p className='font-poppins text-xl font-light text-[#9A9A9A] w-full lg:w-1/2 '>
        "Need Haircut , Shaving , Waxing , Facial , Haircare or any other salon services at our Store . Book an appointment now!"
        </p>   
        <Link to="/login" className='bg-[#FBB034] w-full lg:w-96  py-5 rounded-md font-bold text-center  '>
        <button >Book An Appointment</button></Link>
      </div>
      <div className='w-full md:w-[45%] flex justify-end'>
        <img src={barber} alt="fffff" className='m-0' />
      </div>
    </div>
 
    {/* second section */}
   <div className="flex flex-col md:flex-row justify-evenly items-center p-8 gap-10 bg-[#272924]">
  {/* Left Column - Image */}
  <div className="md:w-1/3 flex justify-center">
    <img
      src={about}
      alt="Example"
      className="rounded-2xl shadow-lg "
    />
  </div>

  {/* Right Column - Paragraph */}
  <div className="md:w-1/2 text-gray-100 text-sm leading-relaxed">
  <h2 className='text-orange-400 text-2xl pb-2'>About :</h2>
    <p className='text-justify text-xl'>
     Welcome to Barbera, a prominent name in India's unisex home salon services sector.<br />
     Our commitment to quality ensures impeccable salon services delivered to your doorstep at affordable rates.<br />
     Established in August 2020, Barbera presently offers home salon services exclusively in Jaipur, Rajasthan.<br />
     To enhance your convenience, we provide an intuitive iOS and Android app, available on all app stores.<br />
     Since inception, we have proudly served over 25,000 satisfied patrons in Jaipur.<br />
     Join us for a delightful salon experience within the comfort of your home.
    </p>
   <div className='flex justify-start  mt-6'>
    <Link 
    to="/about">
      <button className='bg-[#FBB034] text-black font-bold text-lg  px-16 py-3 rounded-lg'>
        Learn More
      </button>
    </Link>
   </div>
  </div>
</div>


{/* third section */}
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

     
     
    </div>
    
  )
}

export default Home
