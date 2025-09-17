import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold text-blue-500">
            Humoyun Mirzo
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('hero')}
              className="text-slate-300 hover:text-blue-400 transition-colors duration-300"
            >
              Bosh sahifa
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-slate-300 hover:text-blue-400 transition-colors duration-300"
            >
              Men haqimda
            </button>
            <button 
              onClick={() => scrollToSection('skills')}
              className="text-slate-300 hover:text-blue-400 transition-colors duration-300"
            >
              Ko'nikmalar
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="text-slate-300 hover:text-blue-400 transition-colors duration-300"
            >
              Loyihalar
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-300"
            >
              Bog'lanish
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-slate-800 pt-4">
            <nav className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('hero')}
                className="text-left text-slate-300 hover:text-blue-400 transition-colors duration-300"
              >
                Bosh sahifa
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-left text-slate-300 hover:text-blue-400 transition-colors duration-300"
              >
                Men haqimda
              </button>
              <button 
                onClick={() => scrollToSection('skills')}
                className="text-left text-slate-300 hover:text-blue-400 transition-colors duration-300"
              >
                Ko'nikmalar
              </button>
              <button 
                onClick={() => scrollToSection('projects')}
                className="text-left text-slate-300 hover:text-blue-400 transition-colors duration-300"
              >
                Loyihalar
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-left bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-300 w-fit"
              >
                Bog'lanish
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;