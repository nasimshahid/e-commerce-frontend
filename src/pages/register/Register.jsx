import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    address: "",
  });
  const [loading, setLoading] = useState(false); // ✅ loader state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
 setLoading(true); // ✅ start loader
  try {
    const res = await axios.post(
      "http://localhost:4000/signup",
      formData
    );

    if (res.status === 201) {
      toast.success(res.data.message);
      navigate("/email-verify");
    }

  } catch (error) {
    // Axios error handling
    if (error.response) {
      // Backend responded with error (400, 401, etc.)
      toast.error(error.response.data.message);
      navigate("/")
      console.log("Error response:", error.response);
    } else {
      // Network / server down
      toast.error("Server not reachable");
      console.log("Error:", error);
    }
  }finally {
      setLoading(false); // ✅ stop loader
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

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="mt-6 w-full h-12 rounded-full border px-6 text-sm outline-none"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          className="mt-4 w-full h-12 rounded-full border px-6 text-sm outline-none"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="mt-4 w-full h-12 rounded-full border px-6 text-sm outline-none"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="mobile"
          placeholder="Mobile"
          className="mt-4 w-full h-12 rounded-full border px-6 text-sm outline-none"
          value={formData.mobile}
          onChange={handleChange}
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          className="mt-4 w-full h-12 rounded-full border px-6 text-sm outline-none"
          value={formData.address}
          onChange={handleChange}
        />

        <button
          type="submit"
          className={`mt-5 w-full h-11 rounded-full text-white flex items-center justify-center gap-2 transition
            ${loading
              ? "bg-indigo-400 cursor-not-allowed"
              : "bg-indigo-500 hover:bg-indigo-600"}
          `}
        >
       {loading ? (
            <>
              <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              Registering...
            </>
          ) : (
            "Register"
          )}
        </button>

        <p
          className="text-gray-500 text-sm mt-5 cursor-pointer"
          onClick={() => navigate("/")}
        >
          Already have an account?
          <span className="text-indigo-500 ml-1 hover:underline">
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default Register;
