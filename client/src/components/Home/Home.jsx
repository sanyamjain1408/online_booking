import React from 'react'
import barber from '../../assets/barber.png'
import about from '../../assets/about.png'
import com from '../../assets/com.png'
import { Link, useNavigate } from 'react-router-dom'   // ✅ added useNavigate

const Home = () => {
  const navigate = useNavigate();   // ✅ initialize navigate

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

  // ✅ Function for Book An Appointment button
  const handleBook = () => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/clienthome"); // if logged in
    } else {
      navigate("/login"); // if not logged in
    }
  };

  return (
    <div className='w-full min-h-screen bg-[#11120F] text-white'>
      {/* first section */}
      <div className='flex flex-col space-y-5 md:space-y-0 md:flex-row items-end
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
            "Need Haircut, Shaving, Waxing, Facial, Haircare or any other salon services at our Store. Book an appointment now!"
          </p>   
          <button 
            onClick={handleBook}
            className='bg-[#FBB034] w-full lg:w-96 py-5 rounded-md font-bold text-center'>
            Book An Appointment
          </button>
        </div>

        <div className='w-full md:w-[45%] flex justify-end'>
          <img src={barber} alt="barber" className='m-0' />
        </div>
      </div>

      {/* Rest of your sections (About, Services etc.) remain same */}
    </div>
  )
}

export default Home
