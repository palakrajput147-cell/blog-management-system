
import React, { useState } from "react";
import axios from "axios";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/api/login", form);

      if (res.data.success) {
        setMessage("Login successful! Redirecting...");
        setForm({ email: "", password: "" });

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("username", res.data.user.name);

        setTimeout(() => {
          window.location.href = "/home";
        }, 1500);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center relative">
      <video
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/3125448-uhd_3840_2160_25fps.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="bg-transparent p-8 rounded shadow-md w-full max-w-sm backdrop-blur-md relative z-10">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">Login</h2>

        {message && <p className="text-red-500 mb-4">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500 bg-white/80"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500 bg-white/80"
          />

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-center text-white">
          Don't have an account?{" "}
          <a href="/" className="text-green-500 hover:underline">
            Signup
          </a>
        </p>
      </div>
    </div>
  );
}
