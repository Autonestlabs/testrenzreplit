import { Linkedin, Twitter, Instagram, Github, Mail, Phone, Globe, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-3xl font-bold mb-4 text-electric-blue">RENZO DELZO</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Professional excellence through innovation and strategic thinking. Connect with me across platforms for insights on business transformation and leadership.
            </p>
            
            {/* Professional Social Links */}
            <div className="space-y-3">
              <a 
                href="https://linkedin.com/in/renzodelzo" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-3 p-3 bg-gray-800 rounded-lg hover:bg-blue-600 transition-all duration-300 group"
              >
                <Linkedin className="w-5 h-5 text-blue-400 group-hover:text-white" />
                <div>
                  <div className="font-medium text-sm">LinkedIn</div>
                  <div className="text-xs text-gray-400 group-hover:text-blue-100">2.5K+ connections</div>
                </div>
              </a>
              
              <a 
                href="https://twitter.com/renzodelzo" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-3 p-3 bg-gray-800 rounded-lg hover:bg-sky-500 transition-all duration-300 group"
              >
                <Twitter className="w-5 h-5 text-sky-400 group-hover:text-white" />
                <div>
                  <div className="font-medium text-sm">Twitter</div>
                  <div className="text-xs text-gray-400 group-hover:text-sky-100">1.8K+ followers</div>
                </div>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6 text-electric-blue">Quick Links</h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#home" className="hover:text-electric-blue transition-colors duration-200">Home</a></li>
              <li><a href="#about" className="hover:text-electric-blue transition-colors duration-200">About</a></li>
              <li><a href="#portfolio" className="hover:text-electric-blue transition-colors duration-200">Portfolio</a></li>
              <li><a href="/blog" className="hover:text-electric-blue transition-colors duration-200">Blog</a></li>
              <li><a href="#contact" className="hover:text-electric-blue transition-colors duration-200">Contact</a></li>
            </ul>
            
            <div className="mt-8">
              <h5 className="font-semibold mb-4 text-gray-200">Upcoming Events</h5>
              <div className="space-y-2 text-sm text-gray-400">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-electric-blue" />
                  <span>Strategic Summit - Mar 15</span>
                </div>
                <div className="flex items-center">
                  <Globe className="w-4 h-4 mr-2 text-electric-blue" />
                  <span>Leadership Panel - Mar 22</span>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6 text-electric-blue">Get In Touch</h4>
            <div className="space-y-4 text-gray-300">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-electric-blue" />
                <div>
                  <a href="mailto:hello@renzodelzo.com" className="hover:text-electric-blue transition-colors">
                    hello@renzodelzo.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-electric-blue" />
                <div>
                  <a href="tel:+15551234567" className="hover:text-electric-blue transition-colors">
                    +1 (555) 123-4567
                  </a>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-4 bg-gray-800 rounded-lg">
              <h5 className="font-semibold mb-2">Let's Collaborate</h5>
              <p className="text-sm text-gray-400 mb-3">
                Ready to discuss your next strategic initiative?
              </p>
              <Button 
                className="w-full bg-electric-blue hover:bg-blue-700 text-white text-sm"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start a Conversation
              </Button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-gray-400">
          <p>&copy; 2024 Renzo Delzo. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0 text-sm">
            <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
