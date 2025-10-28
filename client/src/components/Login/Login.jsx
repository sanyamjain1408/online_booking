import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import bg from "../../assets/bg.jpeg";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email: data.email,
        password: data.password,
      });

      console.log("Login Success:", res.data);

      localStorage.setItem("token", res.data.token);

      toast.success("Login successful!");
      setTimeout(() => navigate("/clienthome"), 1000);

      reset();
    } catch (error) {
      console.error(" Login Error:", error.response?.data || error.message);

      const message = error.response?.data?.message;

      if (message === "User not found") {
        toast.error("Your account is not present, please signup first.");
        setTimeout(() => navigate("/signup"), 1500);
      } else if (message === "Invalid password") {
        toast.error("Invalid password. Please try again.");
      } else {
        toast.error("Login failed. Try again later.");
      }
    }
  };

  return (
    <div
      className="h-screen w-full flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <Toaster position="top-center" reverseOrder={false} />

      <div className="absolute inset-0 bg-black/60"></div>

      <div
        className="relative bg-cover bg-center bg-no-repeat p-8 rounded-2xl shadow-2xl w-full max-w-md z-10 border border-white/30"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className="absolute inset-0 bg-white/40 backdrop-blur-lg rounded-2xl"></div>

        <div className="relative z-10">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Login
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Email
              </label>
              <input
                type="email"
                {...register("email", { required: "Email is required" })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Password
              </label>
              <input
                type="password"
                {...register("password", { required: "Password is required" })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="Enter your password"
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-orange-400 text-white font-semibold py-2 rounded-lg hover:bg-orange-500 transition-all duration-300"
            >
              Login
            </button>
          </form>

          <p className="text-center text-gray-700 text-sm mt-4">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-orange-500 font-semibold hover:underline"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
