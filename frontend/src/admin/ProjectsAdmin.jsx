// src/admin/ProjectsAdmin.jsx
import { useEffect, useState } from "react";
import api from "../api.js";

export default function ProjectsAdmin() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    imageUrl: "",
    name: "",
    description: "",
  });

  const fetchProjects = () => {
    api
      .get("/projects")
      .then((res) => setProjects(res.data))
      .catch(() => setProjects([])); // backend off ho to bhi UI chale
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/projects", form);
      setForm({ imageUrl: "", name: "", description: "" });
      fetchProjects();
      alert("Project added");
    } catch (err) {
      console.error(err);
      alert("Error adding project");
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-slate-900">
        Projects Management
      </h1>

      {/* ADD PROJECT CARD */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-medium text-slate-900">
          Add New Project
        </h2>
        <p className="text-xs text-slate-500 mb-4">
          Add project image, title and short description.
        </p>

        <form
          onSubmit={handleSubmit}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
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
            placeholder="Project Title"
            value={form.name}
            onChange={handleChange}
            required
            className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-900"
          />
          <input
            name="description"
            placeholder="Short Description"
            value={form.description}
            onChange={handleChange}
            required
            className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-900"
          />

          <div className="md:col-span-2 lg:col-span-3 flex justify-end">
            <button
              type="submit"
              className="rounded-md bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Save Project
            </button>
          </div>
        </form>
      </div>

      {/* PROJECTS TABLE CARD */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-medium text-slate-900 mb-4">
          Existing Projects
        </h2>

        {!projects.length ? (
          <p className="text-sm text-slate-500">
            No projects yet. Add your first project using the form above.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border-b px-4 py-2 text-left">Image</th>
                  <th className="border-b px-4 py-2 text-left">Title</th>
                  <th className="border-b px-4 py-2 text-left">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p._id} className="hover:bg-slate-50">
                    <td className="border-t px-4 py-2">
                      <img
                        src={p.imageUrl}
                        alt={p.name}
                        className="h-10 w-16 rounded object-cover"
                      />
                    </td>
                    <td className="border-t px-4 py-2">{p.name}</td>
                    <td className="border-t px-4 py-2">
                      <span className="line-clamp-2">{p.description}</span>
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
