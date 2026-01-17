import React, { useState } from "react";
import axios from "axios";

const Register = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    address: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
console.log(formData);
    try {
      setLoading(true);

      const res = await axios.post("http://localhost:4000/signup",  formData)
console.log(res);
      setMessage(res.data.message);
      window.location.href = `/verify-email?email=${formData.email}`;

    } catch (error) {
      setMessage(error.response?.data?.message || "Register failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-indigo-100 to-indigo-200">

      <form
        onSubmit={handleSubmit}
        className="sm:w-[350px] w-[90%] text-center border border-gray-300/60 rounded-2xl px-8 bg-white py-6 shadow-xl"
      >

        <h1 className="text-gray-900 text-3xl mt-6 font-medium">
          Create Account
        </h1>

        <p className="text-gray-500 text-sm mt-2">
          Please register to continue
        </p>

        {/* Name */}
        <div className="flex items-center mt-6 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="5" />
            <path d="M20 21a8 8 0 0 0-16 0" />
          </svg>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="border-none outline-none w-full text-sm"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Email */}
        <div className="flex items-center w-full mt-4 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
            <rect x="2" y="4" width="20" height="16" rx="2" />
          </svg>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="border-none outline-none w-full text-sm"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Password */}
        <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="11" x="3" y="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="border-none outline-none w-full text-sm"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* Mobile */}
        <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          📞
          <input
            type="text"
            name="mobile"
            placeholder="Mobile"
            className="border-none outline-none w-full text-sm"
            value={formData.mobile}
            onChange={handleChange}
          />
        </div>

        {/* Address */}
        <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          📍
          <input
            type="text"
            name="address"
            placeholder="Address"
            className="border-none outline-none w-full text-sm"
            value={formData.address}
            onChange={handleChange}
          />
        </div>

        {message && <p className="text-red-500 text-sm mt-3">{message}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-5 w-full h-11 rounded-full text-white bg-indigo-500 hover:bg-indigo-600 transition"
        >
          {loading ? "Please wait..." : "Register"}
        </button>

        <p className="text-gray-500 text-sm mt-5">
          Already have an account?
          <a href="/login" className="text-indigo-500 ml-1 hover:underline">
            Login
          </a>
        </p>

      </form>
    </div>
  );
};

export default Register;
