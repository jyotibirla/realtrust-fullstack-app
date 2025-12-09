// src/admin/ClientsAdmin.jsx
import { useEffect, useState } from "react";
import api from "../api.js";

export default function ClientsAdmin() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({
    imageUrl: "",
    name: "",
    description: "",
    designation: "",
  });

  const fetchClients = () => {
    api
      .get("/clients")
      .then((res) => setClients(res.data))
      .catch(() => setClients([]));
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/clients", form);
      setForm({ imageUrl: "", name: "", description: "", designation: "" });
      fetchClients();
      alert("Client added");
    } catch (err) {
      console.error(err);
      alert("Error adding client");
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-slate-900">
        Clients Management
      </h1>

      {/* ADD CLIENT CARD */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-medium text-slate-900">
          Add New Client Testimonial
        </h2>
        <p className="text-xs text-slate-500 mb-4">
          Add client photo, name, designation and feedback.
        </p>

        <form
          onSubmit={handleSubmit}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          <input
            name="imageUrl"
            placeholder="Image URL"
            value={form.imageUrl}
            onChange={handleChange}
            required
            className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-900"
          />
          <input
            name="name"
            placeholder="Client Name"
            value={form.name}
            onChange={handleChange}
            required
            className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-900"
          />
          <input
            name="designation"
            placeholder="Designation"
            value={form.designation}
            onChange={handleChange}
            required
            className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-900"
          />
          <input
            name="description"
            placeholder="Feedback / Review"
            value={form.description}
            onChange={handleChange}
            required
            className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-900"
          />

          <div className="md:col-span-2 lg:col-span-4 flex justify-end">
            <button
              type="submit"
              className="rounded-md bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Save Client
            </button>
          </div>
        </form>
      </div>

      {/* CLIENTS TABLE CARD */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-medium text-slate-900 mb-4">
          Existing Clients
        </h2>

        {!clients.length ? (
          <p className="text-sm text-slate-500">
            No clients yet. Add testimonials using the form above.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border-b px-4 py-2 text-left">Image</th>
                  <th className="border-b px-4 py-2 text-left">Name</th>
                  <th className="border-b px-4 py-2 text-left">Designation</th>
                  <th className="border-b px-4 py-2 text-left">Feedback</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((c) => (
                  <tr key={c._id} className="hover:bg-slate-50">
                    <td className="border-t px-4 py-2">
                      <img
                        src={c.imageUrl}
                        alt={c.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    </td>
                    <td className="border-t px-4 py-2">{c.name}</td>
                    <td className="border-t px-4 py-2">{c.designation}</td>
                    <td className="border-t px-4 py-2">
                      <span className="line-clamp-2">{c.description}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
