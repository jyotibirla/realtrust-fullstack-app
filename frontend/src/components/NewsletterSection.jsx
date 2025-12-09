import { useState } from "react";
import api from "../api.js";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/subscribers", { email });
      alert("Subscribed!");
      setEmail("");
    } catch (err) {
      console.error(err);
      alert("Error subscribing (maybe already subscribed)");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex max-w-md flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        required
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
      />
      <button
        type="submit"
        className="rounded-md bg-yellow-400 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-yellow-300"
      >
        Subscribe
      </button>
    </form>
  );
}
