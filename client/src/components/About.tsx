import { Lightbulb, Users } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-light-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="mb-4">
              <span className="text-electric-blue font-semibold text-sm uppercase tracking-wider">About Me</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-6">
              Meet Renzo Delzo
            </h2>
            <h3 className="text-xl text-electric-blue font-semibold mb-6">
              Professional Excellence & Innovation
            </h3>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              With over 5 years of experience in delivering exceptional results, I specialize in strategic planning, creative problem-solving, and building lasting professional relationships. My approach combines analytical thinking with creative innovation to achieve outstanding outcomes.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              I believe in the power of collaboration and continuous learning. Whether working with startups or established organizations, I bring dedication, expertise, and a commitment to excellence that sets new standards in every project.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-electric-blue text-2xl mb-3">
                  <Lightbulb className="w-8 h-8" />
                </div>
                <h4 className="font-semibold text-charcoal mb-2">Strategic Thinking</h4>
                <p className="text-sm text-gray-600">Innovative solutions for complex challenges</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-electric-blue text-2xl mb-3">
                  <Users className="w-8 h-8" />
                </div>
                <h4 className="font-semibold text-charcoal mb-2">Team Leadership</h4>
                <p className="text-sm text-gray-600">Building and inspiring high-performance teams</p>
              </div>
            </div>

            <button className="bg-electric-blue hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg">
              Learn More About My Experience
            </button>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800" 
                alt="Professional headshot of Renzo Delzo" 
                className="rounded-2xl shadow-2xl w-full h-auto" 
              />
              <div className="absolute -bottom-6 -right-6 bg-electric-blue text-white p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">5+</div>
                <div className="text-sm">Years</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
