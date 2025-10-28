import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-10 px-6 md:px-16 shadow-inner w-full">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 items-start">

        {/* 1️⃣ Column: Logo or Image */}
        <div className="flex flex-col items-center md:items-start">
          <img
            src="/logo.png"
            alt="MyApp Logo"
            className="w-24 h-24 object-contain mb-3"
          />
          <h2 className="text-xl font-semibold text-gray-800">MyApp</h2>
          <p className="text-sm text-gray-500 mt-1">Building modern web solutions</p>
        </div>

        {/* 2️⃣ Column: Address & Details */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Contact Us</h3>
          <p>📍 Parul University, Vadodara, Gujarat</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ contact@myapp.com</p>
           </div>

        {/* 3️⃣ Column: Timing */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Timming</h3>
          <p>Monday - Saturday :</p>
          <p>08:00 AM - 10:00 PM</p>
          <p>Sunday : 08:00 AM - 05:00 PM</p>
        </div>

        {/* 4️⃣ Column: Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-600">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-blue-600">Careers</a></li>
            <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-sm text-gray-500 mt-8 border-t pt-4">
        © {new Date().getFullYear()} MyApp. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
