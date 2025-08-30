import React, { useState, useEffect } from "react";
import { FaCircleNotch } from "react-icons/fa";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // install react-icons if not already
import { showErrorToast, showSuccessToast } from "../../utils/toastUtils";
import axiosInstance from "../../utils/axiosInstance";

export default function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => setShowPassword((prev) => !prev);

  console.log(formData);

  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value.trimStart(),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const params = new URLSearchParams();
      params.append("username", formData.username);
      params.append("password", formData.password);

      const res = await axiosInstance.post("/auth/login", params, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      const { access_token, token_type } = res.data;

      // Save token for future requests
      localStorage.setItem("authToken", access_token);
      sessionStorage.setItem("authToken", access_token);

      showSuccessToast("Login successful!");
      setTimeout(() => {
        window.location.href = "/";
      }, 1000);
    } catch (err) {
      const errorData = err?.response?.data;
      showErrorToast(errorData?.detail || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full  flex flex-col md:flex-row">
      <div className=" w-full p-6 flex items-center justify-center">
        <div className="w-full ">
          <h2 className="text-3xl font-bold text-cente text-gray-900">
            Log In
          </h2>

          <p className="text-sm text-cente text-gray-600 mt-2  mb-4">
            Create a new account ?{" "}
            <a href="/signup" className="underline">
              Sign up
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

            {/* Hidden Inputs for Client ID & Secret */}
            <input type="hidden" name="client_id" value={formData.client_id} />
            <input
              type="hidden"
              name="client_secret"
              value={formData.client_secret}
            />

            <div className="space-y-4 mt-4">
              <div className="!flex !items-center space-x-3 cursor-pointer">
                <div>
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={() => setAgreed(!agreed)}
                    required
                    className="!w-5 !h-5 accent-black mt-1"
                  />
                </div>
                <span className="!text-[13px] text-gray-700 font-medium">
                  Agree to our{" "}
                  <a href="#" className="underline">
                    Terms of use
                  </a>{" "}
                  and{" "}
                  <a href="#" className="underline">
                    Privacy Policy
                  </a>
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={!agreed || loading}
                className={`w-full mt-4 ${
                  agreed || loading
                    ? "!bg-gray-900 !hover:bg-black cursor-pointer"
                    : "!bg-gray-900 cursor-not-allowed"
                } text-white font-semibold py-3 rounded-full transition-all`}
              >
                {loading ? (
                  <div className="flex items-center gap-4">
                    <FaCircleNotch className="animate-spin h-4 w-4" />
                    Saving...
                  </div>
                ) : (
                  "Login"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}
