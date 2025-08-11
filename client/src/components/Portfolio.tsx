import { ArrowRight, Search, Filter, Calendar, Tag, ExternalLink } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [yearFilter, setYearFilter] = useState("ALL");

  const projects = [
    {
      id: 1,
      category: "STRATEGIC CONSULTING",
      title: "Enterprise Business Transformation",
      description: "Comprehensive strategic overhaul resulting in 40% efficiency improvement and streamlined operations across 5 departments.",
      year: "2024",
      duration: "8 months",
      impact: "40% efficiency increase",
      technologies: ["Strategy Design", "Process Mapping", "Change Management"],
      tags: ["Strategy", "Transformation", "Operations"],
      client: "Fortune 500 Company",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      featured: true
    },
    {
      id: 2,
      category: "DIGITAL INNOVATION",
      title: "AI-Powered Analytics Platform",
      description: "Led digital transformation initiative that modernized workflows and enhanced user experience across platforms with AI integration.",
      year: "2024",
      duration: "6 months",
      impact: "60% faster insights",
      technologies: ["Machine Learning", "Data Analytics", "Cloud Architecture"],
      tags: ["AI", "Analytics", "Innovation"],
      client: "Tech Startup",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      featured: true
    },
    {
      id: 3,
      category: "TEAM LEADERSHIP",
      title: "Cross-Functional Team Optimization",
      description: "Built and led cross-functional teams that delivered exceptional results while fostering innovation culture and remote collaboration.",
      year: "2023",
      duration: "12 months",
      impact: "35% productivity boost",
      technologies: ["Leadership Frameworks", "Agile Methodologies", "Team Analytics"],
      tags: ["Leadership", "Teams", "Culture"],
      client: "Global Corporation",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      featured: false
    },
    {
      id: 4,
      category: "MARKET ANALYSIS",
      title: "Strategic Market Intelligence",
      description: "Comprehensive market research and competitive analysis that informed critical business decisions and expansion strategies.",
      year: "2023",
      duration: "4 months",
      impact: "New market entry",
      technologies: ["Market Research", "Competitive Intelligence", "Data Mining"],
      tags: ["Research", "Strategy", "Analysis"],
      client: "Investment Firm",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      featured: false
    },
    {
      id: 5,
      category: "PROCESS OPTIMIZATION",
      title: "Lean Operations Framework",
      description: "Redesigned key operational processes resulting in significant cost savings and improved performance metrics across supply chain.",
      year: "2022",
      duration: "5 months",
      impact: "$2M cost savings",
      technologies: ["Lean Six Sigma", "Process Engineering", "Automation"],
      tags: ["Optimization", "Efficiency", "Cost Reduction"],
      client: "Manufacturing Company",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      featured: true
    },
    {
      id: 6,
      category: "INNOVATION STRATEGY",
      title: "Future-Ready Digital Solutions",
      description: "Developed innovative approaches that positioned organizations for sustainable growth and competitive advantage in emerging markets.",
      year: "2022",
      duration: "7 months",
      impact: "3 new revenue streams",
      technologies: ["Innovation Framework", "Digital Strategy", "Emerging Tech"],
      tags: ["Innovation", "Future Planning", "Growth"],
      client: "Healthcare Network",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      featured: false
    },
    {
      id: 7,
      category: "DIGITAL INNOVATION",
      title: "Customer Experience Platform",
      description: "End-to-end customer experience redesign with omnichannel integration and personalization engine implementation.",
      year: "2021",
      duration: "9 months",
      impact: "85% satisfaction score",
      technologies: ["UX Design", "CRM Integration", "Personalization"],
      tags: ["Customer Experience", "Digital", "Personalization"],
      client: "Retail Chain",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      featured: false
    },
    {
      id: 8,
      category: "STRATEGIC CONSULTING",
      title: "M&A Integration Strategy",
      description: "Led post-merger integration strategy for two major acquisitions, ensuring smooth cultural and operational alignment.",
      year: "2021",
      duration: "10 months",
      impact: "Seamless integration",
      technologies: ["M&A Strategy", "Cultural Integration", "Change Management"],
      tags: ["M&A", "Integration", "Strategy"],
      client: "Private Equity Firm",
      image: "https://images.unsplash.com/photo-1554774853-719586f82d77?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      featured: true
    }
  ];

  const categories = ["ALL", ...Array.from(new Set(projects.map(p => p.category)))];
  const years = ["ALL", ...Array.from(new Set(projects.map(p => p.year))).sort().reverse()];

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesCategory = activeFilter === "ALL" || project.category === activeFilter;
      const matchesYear = yearFilter === "ALL" || project.year === yearFilter;
      const matchesSearch = searchTerm === "" || 
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      return matchesCategory && matchesYear && matchesSearch;
    });
  }, [activeFilter, yearFilter, searchTerm]);

  const featuredProjects = filteredProjects.filter(p => p.featured);
  const regularProjects = filteredProjects.filter(p => !p.featured);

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

        {/* Search and Filter Controls */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search projects, technologies, or impacts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 w-full border-gray-200 focus:border-electric-blue focus:ring-electric-blue"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap justify-center gap-4">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <Button
                  key={category}
                  variant={activeFilter === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveFilter(category)}
                  className={`${
                    activeFilter === category 
                      ? 'bg-electric-blue hover:bg-blue-700 text-white' 
                      : 'border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white'
                  } transition-all duration-200`}
                >
                  <Filter className="w-4 h-4 mr-1" />
                  {category.replace('_', ' ')}
                </Button>
              ))}
            </div>

            {/* Year Filter */}
            <div className="flex gap-2">
              {years.map(year => (
                <Button
                  key={year}
                  variant={yearFilter === year ? "default" : "outline"}
                  size="sm"
                  onClick={() => setYearFilter(year)}
                  className={`${
                    yearFilter === year 
                      ? 'bg-electric-blue hover:bg-blue-700 text-white' 
                      : 'border-gray-300 text-gray-600 hover:bg-gray-100'
                  } transition-all duration-200`}
                >
                  <Calendar className="w-4 h-4 mr-1" />
                  {year}
                </Button>
              ))}
            </div>
          </div>

          {/* Results Counter */}
          <div className="text-center text-gray-600">
            Showing {filteredProjects.length} of {projects.length} projects
            {(activeFilter !== "ALL" || yearFilter !== "ALL" || searchTerm) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setActiveFilter("ALL");
                  setYearFilter("ALL");
                  setSearchTerm("");
                }}
                className="ml-4 text-electric-blue hover:text-blue-700"
              >
                Clear filters
              </Button>
            )}
          </div>
        </div>

        {/* Featured Projects */}
        {featuredProjects.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-charcoal mb-8 text-center">Featured Projects</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredProjects.map((project) => (
                <div key={project.id} className="group bg-light-grey rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2">
                  <div className="relative overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300" 
                    />
                    <div className="absolute inset-0 bg-electric-blue/0 group-hover:bg-electric-blue/20 transition-colors duration-300"></div>
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-electric-blue text-white">
                        Featured
                      </Badge>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-electric-blue text-sm font-semibold">{project.category}</div>
                      <div className="text-sm text-gray-500">{project.year}</div>
                    </div>
                    <h3 className="text-2xl font-bold text-charcoal mb-4">{project.title}</h3>
                    <p className="text-gray-700 mb-6 leading-relaxed">{project.description}</p>
                    
                    {/* Project Details */}
                    <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                      <div>
                        <span className="text-gray-500">Duration:</span>
                        <div className="font-medium text-charcoal">{project.duration}</div>
                      </div>
                      <div>
                        <span className="text-gray-500">Impact:</span>
                        <div className="font-medium text-electric-blue">{project.impact}</div>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          <Tag className="w-3 h-3 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600">
                        Client: {project.client}
                      </div>
                      <Button variant="ghost" className="text-electric-blue hover:text-blue-700 font-medium">
                        View Details <ExternalLink className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Regular Projects Grid */}
        {regularProjects.length > 0 && (
          <div>
            {featuredProjects.length > 0 && (
              <h3 className="text-2xl font-bold text-charcoal mb-8 text-center">More Projects</h3>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularProjects.map((project) => (
                <div key={project.id} className="group bg-light-grey rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2">
                  <div className="relative overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300" 
                    />
                    <div className="absolute inset-0 bg-electric-blue/0 group-hover:bg-electric-blue/20 transition-colors duration-300"></div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-electric-blue text-sm font-semibold">{project.category}</div>
                      <div className="text-sm text-gray-500">{project.year}</div>
                    </div>
                    <h3 className="text-xl font-bold text-charcoal mb-3">{project.title}</h3>
                    <p className="text-gray-700 mb-4 text-sm leading-relaxed">{project.description}</p>
                    
                    {/* Impact Badge */}
                    <div className="mb-4">
                      <Badge variant="outline" className="text-electric-blue border-electric-blue">
                        {project.impact}
                      </Badge>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {project.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{project.tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{project.duration}</span>
                      <Button variant="ghost" size="sm" className="text-electric-blue hover:text-blue-700 font-medium">
                        View Project <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Results State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No projects found</h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            <Button
              onClick={() => {
                setActiveFilter("ALL");
                setYearFilter("ALL");
                setSearchTerm("");
              }}
              className="bg-electric-blue hover:bg-blue-700 text-white"
            >
              Clear all filters
            </Button>
          </div>
        )}

        {/* View All CTA */}
        {filteredProjects.length > 0 && (
          <div className="text-center mt-12">
            <div className="bg-light-grey rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-charcoal mb-4">Interested in working together?</h3>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                These projects represent just a sample of my work. I'd love to discuss how I can help bring similar results to your organization.
              </p>
              <div className="flex gap-4 justify-center">
                <Button className="bg-electric-blue hover:bg-blue-700 text-white px-8 py-3">
                  Get In Touch
                </Button>
                <Button variant="outline" className="border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white px-8 py-3">
                  View Full Portfolio
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
