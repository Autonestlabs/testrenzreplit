import { Linkedin, Twitter, Instagram, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-light-grey py-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="text-3xl font-bold text-charcoal mb-4">Renzo Delzo</div>
          <p className="text-gray-700 mb-6">Professional Excellence & Innovation</p>
          
          <div className="flex justify-center space-x-6 mb-8">
            <a href="#" className="text-gray-600 hover:text-electric-blue transition-colors duration-200 text-xl">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-600 hover:text-electric-blue transition-colors duration-200 text-xl">
              <Twitter className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-600 hover:text-electric-blue transition-colors duration-200 text-xl">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-600 hover:text-electric-blue transition-colors duration-200 text-xl">
              <Github className="w-6 h-6" />
            </a>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <p className="text-gray-600 text-sm">
              © 2024 Renzo Delzo. All rights reserved. Built with passion for excellence.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
