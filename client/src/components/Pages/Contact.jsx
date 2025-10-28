import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#11120F] flex items-center justify-center py-10 px-5">
      <div className="bg-[#393938] shadow-lg rounded-2xl p-8 w-full max-w-lg">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-[#FBB034] mb-6">
          Get in Touch
        </h1>

        {/* Form */}
        <form className="space-y-4 ">
          {/* Name */}
          <div >
            <label className="block text-gray-200 font-medium mb-1">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border border-gray-200 rounded-lg p-2 focus:outline-none bg-[#11120F] text-white"
            />
          </div>

          {/* Number */}
          <div>
            <label className="block text-gray-200 font-medium mb-1">
              Mobile Number
            </label>
            <input
              type="tel"
              placeholder="Enter your number"
              className="w-full border border-gray-200 rounded-lg p-2 focus:outline-none bg-[#11120F] text-white"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-200 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-200 rounded-lg p-2 focus:outline-none bg-[#11120F] text-white"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-gray-200 font-medium mb-1">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Enter your message"
              className="w-full border border-gray-200 rounded-lg p-2 focus:outline-none bg-[#11120F] text-white"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#FBB034] text-white py-2 rounded-lg font-semibold hover:bg-[#fc9c02] transition-all"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
