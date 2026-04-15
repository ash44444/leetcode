import React, { useState } from "react";
import GenderCheck from "../components/GenderCheck";
import { Link } from "react-router-dom";
import UseSignUp from "../hooks/UseSignUp";

const Signup = () => {
  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
    gender: "",
  });

  const [error, setError] = useState(""); // ✅ for UI error

  const { loading, signup } = UseSignUp();

  // handle input change (clean way)
  const handleChange = (e) => {
    setInputs({
      ...inputs,
      [e.target.name]: e.target.value,
    });
  };

  // gender change
  const handleCheckboxChange = (gender) => {
    setInputs({ ...inputs, gender });
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // validation
    if (
      !inputs.username ||
      !inputs.email ||
      !inputs.password ||
      !inputs.gender
    ) {
      setError("All fields are required");
      return;
    }

    try {
      await signup(inputs);
    } catch (err) {
      setError("Signup failed. Try again.");
      console.log(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 to-purple-200">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-gray-700 mb-6">
          SIGNUP <span className="text-blue-600">TO CODE</span>
        </h1>

        {/* ❌ Error Message */}
        {error && (
          <p className="text-red-500 text-sm text-center mb-3">{error}</p>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Username
            </label>
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={inputs.username}
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={inputs.email}
              onChange={handleChange}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={inputs.password}
              onChange={handleChange}
            />
          </div>

          {/* Gender */}
          <GenderCheck
            onCheckboxChange={handleCheckboxChange}
            selectedGender={inputs.gender}
          />

          {/* Login link */}
          <Link
            to="/login"
            className="block text-sm text-blue-500 hover:underline"
          >
            Already have an account?
          </Link>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 mt-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition duration-200"
          >
            {loading ? "Loading..." : "SIGN UP"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
