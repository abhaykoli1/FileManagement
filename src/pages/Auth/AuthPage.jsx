import React from "react";
import { Outlet } from "react-router-dom";

const AuthPage = () => {
  return (
    <div className="bg-black max-h-screen min-h-screen flex items-center justify-center text-white">
      <div className="w-full max-h-screen min-h-screen bg-gray-900 flex flex-col md:flex-row">
        {/* Left Section */}
        <div className="w-full pl-10 md:pl-20 md:w-1/2 flex flex-col justify-center mb-10 md:mb-0">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Manage Your Files
          </h1>
          <p className="text-gray-300 mb-6">
            Securely store, organize, and collaborate on your documents
          </p>

          {/* File Icon Illustration */}
          <div className="flex items-center space-x-6 mt-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="60"
              height="60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <div className="text-white text-5xl">📂</div>
          </div>

          {/* Decorative Shapes */}
          <div className="text-white text-3xl mt-8">✦ ✧ ⚡</div>

          <svg
            className="mt-10"
            xmlns="http://www.w3.org/2000/svg"
            width="160"
            height="160"
            fill="none"
            viewBox="0 0 160 160"
          >
            <rect
              x="20"
              y="40"
              width="60"
              height="40"
              stroke="white"
              strokeWidth="2"
              rx="4"
            />
            <rect
              x="90"
              y="70"
              width="50"
              height="30"
              stroke="white"
              strokeWidth="2"
              rx="3"
            />
            <circle cx="45" cy="120" r="5" fill="white" />
            <circle cx="120" cy="40" r="4" stroke="white" strokeWidth="2" />
            <circle cx="100" cy="130" r="3" fill="white" />
          </svg>
        </div>

        {/* Right Section */}
        <div className="w-full overflow-y-scroll max-h-screen md:w-1/2 bg-white text-black p-6 md:p-10">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
