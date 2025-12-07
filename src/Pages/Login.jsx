import React from "react";

const Login = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-200 via-purple-300 to-purple-400">
      {/* Logo at the top */}
      <div className="absolute top-8">
        <img
          src="/amc-logo.png"
          alt="AMC Engineering College Logo"
          className="h-20 w-auto drop-shadow-lg"
        />
      </div>

      {/* Login Card */}
      <div className="bg-white/20 backdrop-blur-md shadow-lg rounded-2xl p-10 w-80 text-center border border-white/30 mt-16">
        <h2 className="text-2xl font-semibold text-purple-900 mb-6">
          Student Login
        </h2>

        <input
          type="text"
          placeholder="USN"
          className="w-full p-3 mb-3 rounded-lg bg-white/70 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-5 rounded-lg bg-white/70 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg">
          Login
        </button>

        <div className="flex justify-between mt-4 text-sm text-purple-800">
          <a href="/" className="hover:underline">
            ← Back to Home
          </a>
          <a href="/forgot-password" className="hover:underline">
            Forgot Password?
          </a>
        </div>

        <p className="mt-5 text-sm text-purple-900">
          New user?{" "}
          <a href="/register" className="text-purple-700 font-semibold hover:underline">
            Register here
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
