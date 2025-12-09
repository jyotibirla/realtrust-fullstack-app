// src/admin/ContactsAdmin.jsx
import { useEffect, useState } from "react";
import api from "../api.js";

export default function ContactsAdmin() {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = () => {
    api
      .get("/contacts")
      .then((res) => setContacts(res.data))
      .catch(() => setContacts([]));
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-slate-900">
        Contact Form Submissions
      </h1>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-medium text-slate-900 mb-4">
          Latest Enquiries
        </h2>

        {!contacts.length ? (
          <p className="text-sm text-slate-500">
            No enquiries yet. When users submit the homepage form, they will
            appear here.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border-b px-4 py-2 text-left">Full Name</th>
                  <th className="border-b px-4 py-2 text-left">Email</th>
                  <th className="border-b px-4 py-2 text-left">Mobile</th>
                  <th className="border-b px-4 py-2 text-left">City</th>
                  <th className="border-b px-4 py-2 text-left">Submitted At</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((c) => (
                  <tr key={c._id} className="hover:bg-slate-50">
                    <td className="border-t px-4 py-2">{c.fullName}</td>
                    <td className="border-t px-4 py-2">{c.email}</td>
                    <td className="border-t px-4 py-2">{c.mobile}</td>
                    <td className="border-t px-4 py-2">{c.city}</td>
                    <td className="border-t px-4 py-2">
                      {new Date(c.createdAt).toLocaleString()}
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
