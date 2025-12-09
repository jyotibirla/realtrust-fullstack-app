import { useState } from "react";
import api from "../api.js";

export default function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    city: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/contacts", form);
      alert("Form submitted!");
      setForm({ fullName: "", email: "", mobile: "", city: "" });
    } catch (err) {
      console.error(err);
      alert("Error submitting form");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        name="fullName"
        placeholder="Full Name"
        value={form.fullName}
        onChange={handleChange}
        required
        className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
      />
      <input
        name="email"
        type="email"
        placeholder="Email Address"
        value={form.email}
        onChange={handleChange}
        required
        className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
      />
      <input
        name="mobile"
        placeholder="Mobile Number"
        value={form.mobile}
        onChange={handleChange}
        required
        className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
      />
      <input
        name="city"
        placeholder="City"
        value={form.city}
        onChange={handleChange}
        required
        className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
      />
      <button
        type="submit"
        className="mt-1 rounded-md bg-yellow-400 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-yellow-300"
      >
        Get Quick Quote
      </button>
    </form>
  );
}
