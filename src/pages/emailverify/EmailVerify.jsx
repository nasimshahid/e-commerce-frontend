import React, { useState } from "react";
import axios from "axios";

const VerifyEmail = () => {

  const query = new URLSearchParams(window.location.search);
  const email = query.get("email");

  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:5000/api/auth/verify-email", {
        email,
        otp
      });

      setMessage(res.data.message);
      alert("Email verified successfully!");
      window.location.href = "/login";

    } catch (error) {
      setMessage(error.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-indigo-100 to-indigo-200">

      <form
        onSubmit={handleVerify}
        className="sm:w-[350px] w-[90%] text-center border border-gray-300/60 rounded-2xl px-8 bg-white py-6 shadow-xl"
      >

        <h1 className="text-gray-900 text-3xl mt-6 font-medium">
          Verify Email
        </h1>

        <p className="text-gray-500 text-sm mt-2">
          OTP sent to <span className="font-medium">{email}</span>
        </p>

        <div className="flex items-center mt-6 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          🔐
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="border-none outline-none w-full text-sm"
            required
          />
        </div>

        {message && (
          <p className="text-red-500 text-sm mt-3">{message}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-5 w-full h-11 rounded-full text-white bg-indigo-500 hover:bg-indigo-600 transition"
        >
          {loading ? "Verifying..." : "Verify"}
        </button>

        <p className="text-gray-500 text-sm mt-5">
          Didn't get OTP?
          <span className="text-indigo-500 ml-1 cursor-pointer hover:underline">
            Resend
          </span>
        </p>

      </form>
    </div>
  );
};

export default VerifyEmail;
