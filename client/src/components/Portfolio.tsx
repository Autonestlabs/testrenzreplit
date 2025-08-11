import { ArrowRight } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      category: "STRATEGIC CONSULTING",
      title: "Business Transformation",
      description: "Comprehensive strategic overhaul resulting in 40% efficiency improvement and streamlined operations.",
      year: "2024",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
    },
    {
      category: "DIGITAL INNOVATION",
      title: "Technology Integration",
      description: "Led digital transformation initiative that modernized workflows and enhanced user experience across platforms.",
      year: "2023",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
    },
    {
      category: "TEAM LEADERSHIP",
      title: "Organizational Growth",
      description: "Built and led cross-functional teams that delivered exceptional results while fostering innovation culture.",
      year: "2023",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
    },
    {
      category: "MARKET ANALYSIS",
      title: "Strategic Insights",
      description: "Comprehensive market research and analysis that informed critical business decisions and growth strategies.",
      year: "2022",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
    },
    {
      category: "PROCESS OPTIMIZATION",
      title: "Efficiency Enhancement",
      description: "Redesigned key operational processes resulting in significant cost savings and improved performance metrics.",
      year: "2022",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
    },
    {
      category: "INNOVATION STRATEGY",
      title: "Future-Ready Solutions",
      description: "Developed innovative approaches that positioned organizations for sustainable growth and competitive advantage.",
      year: "2021",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-electric-blue font-semibold text-sm uppercase tracking-wider">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mt-4 mb-6">
            Featured Work
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Explore a selection of my most impactful projects, showcasing innovation, strategic thinking, and exceptional results across various industries and challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group bg-light-grey rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300" 
                />
                <div className="absolute inset-0 bg-electric-blue/0 group-hover:bg-electric-blue/20 transition-colors duration-300"></div>
              </div>
              <div className="p-6">
                <div className="text-electric-blue text-sm font-semibold mb-2">{project.category}</div>
                <h3 className="text-xl font-bold text-charcoal mb-3">{project.title}</h3>
                <p className="text-gray-700 mb-4">{project.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{project.year}</span>
                  <button className="text-electric-blue hover:text-blue-700 font-medium transition-colors duration-200 flex items-center">
                    View Project <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-electric-blue hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}
