import React, { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axiosInstance from "../../utils/axiosInstance";
import axios from "axios";
import { FaCircleNotch, FaEye, FaEyeSlash } from "react-icons/fa";

export default function Register() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "user",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // ✅ prevent refresh
    setLoading(true);
    try {
      const res = await axiosInstance.post("/auth/register", formData);
      console.log("Response:", res);

      toast.success("User registered successfully!");

      setFormData({ username: "", password: "", role: "user" }); // reset form
    } catch (err) {
      console.log(err);

      toast.error(err.response?.data?.detail || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => setShowPassword((prev) => !prev);

  return (
    <div className="flex items-center justify-center min-h-screen ">
      <div className="w-full ">
        <h2 className="text-3xl font-bold text-cente text-gray-900">
          Add User
        </h2>

        <p className="text-sm text-cente text-gray-600 mt-2  mb-4">
          Already have an account ?{" "}
          <a href="/signup" className="underline">
            Log in
          </a>
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label>Username *</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
              required
            />
          </div>

          <div className="relative ">
            <label className="block mb-1">Password *</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            <div
              onClick={togglePassword}
              className="absolute  top-10  right-3 !text-[#494949]"
            >
              {showPassword ? <FaEyeSlash size={21} /> : <FaEye size={21} />}
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full mt-4 ${
                loading
                  ? "!bg-gray-900 !hover:bg-black cursor-pointer"
                  : "!bg-gray-900 cursor-not-allowed"
              } text-white font-semibold py-3 rounded-full transition-all`}
            >
              {loading ? (
                <div className="flex items-center">
                  <FaCircleNotch className="animate-spin h-4 w-4" />
                  Submitting...
                </div>
              ) : (
                "Submit"
              )}
            </button>
          </div>
        </form>
      </div>
      {/* <div className="w-full   max-w-96">
        <h2 className="text-2xl font-bold  mb-6">Add User</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full !bg-slate-800 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div> */}
    </div>
  );
}

// e.preventDefault();
