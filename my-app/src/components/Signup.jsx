
import React, { useState } from "react";
import axios from "axios";

export default function Signup() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    bio: "",
    gender: "",
    dateOfBirth: "",
    dp: null, 
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // For file input (dp)
  const handleFileChange = (e) => {
    setForm({ ...form, dp: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      for (let key in form) {
        formData.append(key, form[key]);
      }

      const res = await axios.post("http://localhost:3000/api/signup", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        setMessage("Signup successful! Redirecting to login...");
        setForm({
          username: "",
          email: "",
          password: "",
          bio: "",
          gender: "",
          dateOfBirth: "",
          dp: null,
        });
        setTimeout(() => {
          window.location.href = "/login";
        }, 1500);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center relative ">
      <video
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/3125448-uhd_3840_2160_25fps.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="bg-transparent p-8 rounded shadow-md w-full max-w-sm backdrop-blur-md relative z-10 mt-10">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">Signup</h2>

        {message && <p className="text-red-500 mb-4">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500 bg-white/80"
          />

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

          <input
            type="text"
            name="bio"
            placeholder="Bio"
            value={form.bio}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500 bg-white/80"
          />

          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500 bg-white/80"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="date"
            name="dateOfBirth"
            value={form.dateOfBirth}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500 bg-white/80"
          />

          {/* Profile Picture Upload */}

          <div className="flex flex-col items-center space-y-3">
            {form.dp ? (
              <>
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-green-400 shadow-lg hover:scale-105 transition-transform duration-300">
                  <img
                    src={URL.createObjectURL(form.dp)}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, dp: null })}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-full text-sm shadow-md transition-all"
                >
                  Remove
                </button>
              </>
            ) : (
              <>
                <label
                  htmlFor="dp"
                  className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-full cursor-pointer text-sm shadow-md transition-all"
                >
                  Upload Image
                </label>
                <input
                  id="dp"
                  type="file"
                  name="dp"
                  accept="uploads/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
          >
            Signup
          </button>
        </form>

        <p className="mt-4 text-center text-white">
          Already have an account?{" "}
          <a href="/login" className="text-green-500 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
