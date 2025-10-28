import React from 'react'
import about from '../../assets/about.png'

const About = () => {
  return (
   
  <div className="flex flex-col md:flex-row justify-evenly items-center p-8 gap-10 bg-[#272924] w-full h-screen">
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
    <p className='text-justify text-xl '>
    Welcome to Barbera, a visionary start-up founded by Sumit Kumawat, an accomplished B.tech graduate from IIT Patna. <br /> Since August 2020, we have been revolutionizing the personal grooming sector in India.<br />
At Barbera, we pride ourselves as a leading provider of exceptional salon services for both men and women, conveniently offered in the comfort of your home at affordable rates.<br />
Our unisex salon services are designed to cater to busy individuals, including working parents, professionals, the elderly, frequent travellers, entrepreneurs, and the youth.<br />
With our user-friendly app available on iOS and Android, booking your preferred services has never been easier.<br />
Currently serving in Jaipur, Rajasthan, we have ambitious plans to expand our reach to all tier 1, tier 2, and tier 3 cities across India.<br />
Having delighted over 25,000 patrons in Jaipur, we are committed to empowering salon workers and supporting talented individuals in the industry.<br />
Continuously evolving, we enhance our app features and grow our skilled workforce to provide expedited world-class services.<br />
Join us at Barbera as we redefine your grooming experience with utmost convenience and excellence.
    </p>
   
  </div>
</div>

  )
}

export default About
