// src/admin/AdminLayout.jsx
import { Link, Routes, Route } from "react-router-dom";
import ProjectsAdmin from "./ProjectsAdmin.jsx";
import ClientsAdmin from "./ClientsAdmin.jsx";
import ContactsAdmin from "./ContactsAdmin.jsx";
import SubscribersAdmin from "./SubscribersAdmin.jsx";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* LEFT SIDEBAR */}
      <aside className="flex w-64 flex-col bg-slate-900 text-slate-50">
        <div className="px-6 py-5 border-b border-slate-700">
          <h2 className="text-xl font-semibold">RealTrust Admin</h2>
          <p className="mt-1 text-xs text-slate-300">
            Manage projects, clients & leads
          </p>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-4 py-6 text-sm space-y-1">
          <Link
            to="/admin/projects"
            className="block rounded-md px-3 py-2 hover:bg-slate-700/80"
          >
            Projects
          </Link>

          <Link
            to="/admin/clients"
            className="block rounded-md px-3 py-2 hover:bg-slate-700/80"
          >
            Clients
          </Link>

          <Link
            to="/admin/contacts"
            className="block rounded-md px-3 py-2 hover:bg-slate-700/80"
          >
            Contact Forms
          </Link>

          <Link
            to="/admin/subscribers"
            className="block rounded-md px-3 py-2 hover:bg-slate-700/80"
          >
            Newsletter Subscribers
          </Link>
        </nav>

        {/* FOOTER */}
        <div className="px-6 py-4 border-t border-slate-700 text-xs text-slate-400">
          © {new Date().getFullYear()} RealTrust
        </div>
      </aside>

      {/* RIGHT CONTENT AREA */}
      <main className="flex-1 p-8">
        <Routes>
          <Route path="projects" element={<ProjectsAdmin />} />
          <Route path="clients" element={<ClientsAdmin />} />
          <Route path="contacts" element={<ContactsAdmin />} />
          <Route path="subscribers" element={<SubscribersAdmin />} />
        </Routes>
      </main>
    </div>
  );
}
