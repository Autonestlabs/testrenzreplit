import { Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      text: "Renzo's strategic approach and attention to detail transformed our entire operational framework. The results exceeded our expectations and delivered lasting value.",
      name: "Sarah Johnson",
      title: "CEO, Innovation Corp",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
    },
    {
      text: "Working with Renzo was exceptional. His expertise and collaborative approach helped us achieve milestones we didn't think were possible.",
      name: "Michael Chen",
      title: "Director, Strategic Solutions",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
    },
    {
      text: "Renzo brings a unique combination of analytical thinking and creative problem-solving. His contributions were invaluable to our success.",
      name: "Emma Rodriguez",
      title: "VP Operations, TechFlow",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
    }
  ];

  return (
    <section className="py-20 bg-light-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-electric-blue font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mt-4 mb-6">
            What Clients Say
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Discover how professional excellence and innovative solutions have made a meaningful impact on organizations and teams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="text-electric-blue text-5xl mb-4">
                <Quote className="w-12 h-12" />
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="flex items-center">
                <img 
                  src={testimonial.image} 
                  alt={`${testimonial.name} testimonial`} 
                  className="w-12 h-12 rounded-full object-cover mr-4" 
                />
                <div>
                  <div className="font-semibold text-charcoal">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
