import { Linkedin, Twitter, Instagram, Github } from "lucide-react";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden hero-bg">
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span>RENZO</span> <span>DELZO</span>
        </h1>
        <p className="text-xl md:text-2xl mb-4 font-light">Professional Excellence</p>
        <p className="text-lg md:text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
          Delivering innovative solutions and exceptional results through strategic thinking and creative problem-solving.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={() => scrollToSection("portfolio")}
            className="bg-electric-blue hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            View My Work
          </button>
          <button 
            onClick={() => scrollToSection("contact")}
            className="border-2 border-white text-white hover:bg-white hover:text-charcoal px-8 py-3 rounded-lg font-semibold transition-all duration-200"
          >
            Get In Touch
          </button>
        </div>

        <div className="flex justify-center space-x-6 mt-12">
          <a 
            href="https://linkedin.com/in/renzodelzo" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group text-white hover:text-electric-blue transition-all duration-300 transform hover:scale-110"
            aria-label="Connect on LinkedIn"
          >
            <Linkedin className="w-8 h-8 group-hover:drop-shadow-lg" />
          </a>
          <a 
            href="https://twitter.com/renzodelzo" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group text-white hover:text-electric-blue transition-all duration-300 transform hover:scale-110"
            aria-label="Follow on Twitter"
          >
            <Twitter className="w-8 h-8 group-hover:drop-shadow-lg" />
          </a>
          <a 
            href="https://instagram.com/renzodelzo" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group text-white hover:text-electric-blue transition-all duration-300 transform hover:scale-110"
            aria-label="Follow on Instagram"
          >
            <Instagram className="w-8 h-8 group-hover:drop-shadow-lg" />
          </a>
          <a 
            href="https://github.com/renzodelzo" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group text-white hover:text-electric-blue transition-all duration-300 transform hover:scale-110"
            aria-label="View GitHub Profile"
          >
            <Github className="w-8 h-8 group-hover:drop-shadow-lg" />
          </a>
        </div>
      </div>
    </section>
  );
}
