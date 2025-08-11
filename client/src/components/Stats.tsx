export default function Stats() {
  const stats = [
    {
      number: "50+",
      title: "Projects Completed",
      subtitle: "Successfully Delivered"
    },
    {
      number: "100+",
      title: "Satisfied Clients",
      subtitle: "Building Relationships"
    },
    {
      number: "5+",
      title: "Years Experience",
      subtitle: "Professional Growth"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="bg-light-grey p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="text-4xl font-bold text-electric-blue mb-2">{stat.number}</div>
              <div className="text-lg font-semibold text-charcoal mb-1">{stat.title}</div>
              <div className="text-sm text-text-grey">{stat.subtitle}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
