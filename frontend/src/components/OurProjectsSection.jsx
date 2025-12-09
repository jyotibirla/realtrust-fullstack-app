

// src/components/OurProjectsSection.jsx

const projects = [
  {
    id: 1,
    title: "Consultation",
    subtitle: "Project Name, Location",
    image: "https://images.pexels.com/photos/829382/pexels-photo-829382.jpeg",
  },
  {
    id: 2,
    title: "Design",
    subtitle: "Project Name, Location",
    image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg",
  },
  {
    id: 3,
    title: "Marketing & Design",
    subtitle: "Project Name, Location",
    image: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg",
  },
  {
    id: 4,
    title: "Consultation & Marketing",
    subtitle: "Project Name, Location",
    image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
  },
];

export default function OurProjectsSection() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {projects.map((p) => (
        <div
          key={p.id}
          className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
        >
          <img
            src={p.image}
            alt={p.title}
            className="h-44 w-full object-cover"
          />
          <div className="flex flex-1 flex-col justify-between px-4 pb-4 pt-3">
            <div>
              <h3 className="text-sm font-semibold text-blue-600">
                {p.title}
              </h3>
              <p className="mt-1 text-xs text-gray-500">{p.subtitle}</p>
            </div>
            <button className="mt-4 w-full rounded-md bg-orange-500 px-3 py-2 text-xs font-semibold text-white hover:bg-orange-400">
              READ MORE
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
