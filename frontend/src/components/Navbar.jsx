// src/components/Navbar.jsx
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-4 bg-white shadow-sm">
      {/* LEFT - Logo */}
      <Link to="/" className="text-xl font-bold text-slate-900">
        Real<span className="text-orange-500">Trust</span>
      </Link>

      {/* RIGHT - Sirf Admin button */}
      <Link
        to="/admin/projects"
        className="rounded-full border border-orange-500 px-4 py-1.5 text-xs font-semibold text-orange-500 hover:bg-orange-500 hover:text-white"
      >
        Admin Panel
      </Link>
    </nav>
  );
}
