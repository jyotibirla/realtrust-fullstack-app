// src/components/HappyClientsSection.jsx

const clients = [
  {
    id: 1,
    name: "Sarah Johnson",
    designation: "Real Estate Investor",
    feedback:
      "They understood our requirements clearly and delivered the project on time with great quality.",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
  },
  {
    id: 2,
    name: "Michael Brown",
    designation: "Property Developer",
    feedback:
      "Professional, responsive and creative. Our marketing results improved a lot after working with them.",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
  },
  {
    id: 3,
    name: "Emily Davis",
    designation: "Home Owner",
    feedback:
      "From consultation to final design, the whole experience was smooth and stress-free.",
    image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg",
  },
];

export default function HappyClientsSection() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {clients.map((c) => (
        <div
          key={c.id}
          className="rounded-2xl bg-white p-5 shadow-md transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="flex items-center gap-3">
            <img
              src={c.image}
              alt={c.name}
              className="h-14 w-14 rounded-full object-cover"
            />
            <div>
              <h4 className="text-sm font-semibold">{c.name}</h4>
              <span className="text-xs text-gray-500">{c.designation}</span>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">
            “{c.feedback}”
          </p>
        </div>
      ))}
    </div>
  );
}
