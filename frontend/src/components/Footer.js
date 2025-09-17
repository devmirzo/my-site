import React, { useState, useEffect } from "react";
import { Heart, ArrowUp } from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Footer = () => {
  const [personalInfo, setPersonalInfo] = useState(null);

  useEffect(() => {
    const fetchPersonalInfo = async () => {
      try {
        const response = await axios.get(`${API}/personal-info`);
        setPersonalInfo(response.data);
      } catch (error) {
        console.error('Error fetching personal info:', error);
      }
    };

    fetchPersonalInfo();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  if (!personalInfo) {
    return null; // or loading state
  }

  return (
    <footer className="bg-slate-800/50 border-t border-slate-700">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            
            {/* Brand Section */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">
                {personalInfo.name}
              </h3>
              <p className="text-slate-400 mb-4 leading-relaxed">
                Zamonaviy veb-texnologiyalar yordamida mukammal digital yechimlar yaratuvchi Full-stack Developer.
              </p>
              <p className="text-blue-400 font-medium">
                {personalInfo.profession}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">
                Tezkor havolalar
              </h4>
              <nav className="space-y-2">
                <button 
                  onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-slate-400 hover:text-blue-400 transition-colors duration-300"
                >
                  Bosh sahifa
                </button>
                <button 
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-slate-400 hover:text-blue-400 transition-colors duration-300"
                >
                  Men haqimda
                </button>
                <button 
                  onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-slate-400 hover:text-blue-400 transition-colors duration-300"
                >
                  Ko'nikmalar
                </button>
                <button 
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-slate-400 hover:text-blue-400 transition-colors duration-300"
                >
                  Loyihalar
                </button>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-slate-400 hover:text-blue-400 transition-colors duration-300"
                >
                  Bog'lanish
                </button>
              </nav>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">
                Bog'lanish
              </h4>
              <div className="space-y-3">
                <div>
                  <p className="text-slate-400 text-sm">Email:</p>
                  <a 
                    href={`mailto:${personalInfo.email}`}
                    className="text-blue-400 hover:text-blue-300 transition-colors duration-300"
                  >
                    {personalInfo.email}
                  </a>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Telefon:</p>
                  <a 
                    href={`tel:${personalInfo.phone}`}
                    className="text-blue-400 hover:text-blue-300 transition-colors duration-300"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Manzil:</p>
                  <p className="text-slate-300">{personalInfo.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              
              {/* Copyright */}
              <div className="flex items-center gap-2 text-slate-400">
                <span>© {currentYear} {personalInfo.name}. Barcha huquqlar himoyalangan.</span>
              </div>

              {/* Made with love */}
              <div className="flex items-center gap-2 text-slate-400">
                <span>Muhabbat bilan yaratilgan</span>
                <Heart size={16} className="text-red-400 animate-pulse" />
                <span>O'zbekistonda</span>
              </div>

              {/* Back to top */}
              <button
                onClick={scrollToTop}
                className="bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white p-3 rounded-full transition-all duration-300 hover:transform hover:scale-110 border border-blue-500/30 hover:border-blue-500"
              >
                <ArrowUp size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;