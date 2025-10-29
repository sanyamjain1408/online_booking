import React, { useState } from "react";
import axios from "axios";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    number: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/contact", form);
      alert("Message sent successfully!");
      setForm({ name: "", email: "", number: "", message: "" }); // clear form
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-[#11120F] flex items-center justify-center py-10 px-5">
      <div className="bg-[#393938] shadow-lg rounded-2xl p-8 w-full max-w-lg">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-[#FBB034] mb-6">
          Get in Touch
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-gray-200 font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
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
              name="number"
              value={form.number}
              onChange={handleChange}
              placeholder="Enter your number"
              className="w-full border border-gray-200 rounded-lg p-2 focus:outline-none bg-[#11120F] text-white"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-200 font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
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
              name="message"
              value={form.message}
              onChange={handleChange}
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
