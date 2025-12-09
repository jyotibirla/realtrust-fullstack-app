// src/admin/SubscribersAdmin.jsx
import { useEffect, useState } from "react";
import api from "../api.js";

export default function SubscribersAdmin() {
  const [subscribers, setSubscribers] = useState([]);

  const fetchSubscribers = () => {
    api
      .get("/subscribers")
      .then((res) => setSubscribers(res.data))
      .catch(() => setSubscribers([]));
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-slate-900">
        Newsletter Subscribers
      </h1>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-medium text-slate-900 mb-4">
          Subscriber List
        </h2>

        {!subscribers.length ? (
          <p className="text-sm text-slate-500">
            No subscribers yet. When users subscribe from homepage, they will
            appear here.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border-b px-4 py-2 text-left">Email</th>
                  <th className="border-b px-4 py-2 text-left">
                    Subscribed At
                  </th>
                </tr>
              </thead>
              <tbody>
                {subscribers.map((s) => (
                  <tr key={s._id} className="hover:bg-slate-50">
                    <td className="border-t px-4 py-2">{s.email}</td>
                    <td className="border-t px-4 py-2">
                      {new Date(s.createdAt).toLocaleString()}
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
