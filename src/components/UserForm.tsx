"use client";

import { useState } from "react";
import { UsersService } from "../lib/services/users.service";
import { User, Mail, Calendar } from "lucide-react";

export default function UserForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    dob: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      await UsersService.create(form);
      alert("✅ User created successfully!");
      setForm({ name: "", email: "", dob: "" });
    } catch (err: any) {
      console.log("Error →", err);
      alert(err?.response?.data?.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-full w-full bg-[#F9FAFB]">
      <form
        onSubmit={onSubmit}
        className="
          w-full max-w-md 
          bg-white/90 backdrop-blur 
          rounded-2xl shadow-xl 
          p-8 flex flex-col gap-5 
          border border-gray-100
        "
      >
        <div className="text-center mb-2">
          <h2 className="text-2xl font-bold text-gray-900">
            Add New User
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Enter details to register a new user
          </p>
        </div>

        {/* Name */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Full Name</label>
          <div className="flex items-center border rounded-lg px-3 bg-white focus-within:ring-2 ring-indigo-500">
            <User size={18} className="text-gray-400" />
            <input
              name="name"
              placeholder="Enter full name"
              value={form.name}
              onChange={handleChange}
              className="p-3 w-full text-gray-800 outline-none"
              required
            />
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <div className="flex items-center border rounded-lg px-3 bg-white focus-within:ring-2 ring-indigo-500">
            <Mail size={18} className="text-gray-400" />
            <input
              name="email"
              type="email"
              placeholder="Enter email"
              value={form.email}
              onChange={handleChange}
              className="p-3 w-full text-gray-800 outline-none"
              required
            />
          </div>
        </div>

        {/* DOB */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            Date of Birth
          </label>
          <div className="flex items-center border rounded-lg px-3 bg-white focus-within:ring-2 ring-indigo-500">
            <Calendar size={18} className="text-gray-400" />
            <input
              name="dob"
              type="date"
              value={form.dob}
              onChange={handleChange}
              className="p-3 w-full text-gray-800 outline-none"
              required
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="
            bg-indigo-600 hover:bg-indigo-700
            transition text-white w-full 
            p-3 rounded-lg font-medium 
            shadow disabled:bg-indigo-400
          "
        >
          {loading ? "Saving..." : "Save User"}
        </button>
      </form>
    </div>
  );
}
