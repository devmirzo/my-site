import React, { useState, useEffect } from "react";
import { ChevronDown, Download, Github, Linkedin } from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Hero = () => {
  const [personalInfo, setPersonalInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPersonalInfo = async () => {
      try {
        const response = await axios.get(`${API}/personal-info`);
        setPersonalInfo(response.data);
      } catch (error) {
        console.error('Error fetching personal info:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPersonalInfo();
  }, []);

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400">Yuklanmoqda...</p>
        </div>
      </section>
    );
  }

  if (!personalInfo) {
    return (
      <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="text-center">
          <p className="text-red-400">Ma'lumotlarni yuklashda xatolik yuz berdi</p>
        </div>
      </section>
    );
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900 to-slate-900"></div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="mb-6">
                <p className="text-blue-400 text-lg mb-2 font-medium">Salom, men</p>
                <h1 className="text-5xl lg:text-7xl font-bold text-white mb-4 leading-tight">
                  {personalInfo.name}
                </h1>
                <h2 className="text-2xl lg:text-3xl text-slate-300 mb-6">
                  {personalInfo.profession}
                </h2>
              </div>
              
              <p className="text-xl text-slate-400 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
                {personalInfo.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:transform hover:scale-105 flex items-center justify-center gap-2">
                  <Download size={20} />
                  CV Yuklab olish
                </button>
                <button 
                  onClick={scrollToAbout}
                  className="border border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:transform hover:scale-105"
                >
                  Ko'proq ma'lumot
                </button>
              </div>

              {/* Quick Links */}
              <div className="flex gap-6 justify-center lg:justify-start">
                <a href="https://github.com/humoyunmirzo" className="text-slate-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com/in/humoyunmirzo" className="text-slate-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110">
                  <Linkedin size={24} />
                </a>
              </div>
            </div>

            {/* Right Content - Profile Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Background Decoration */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full blur-3xl transform scale-110"></div>
                
                {/* Main Image Container */}
                <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                  <div className="w-full h-full rounded-full border-4 border-blue-500/30 p-2 bg-gradient-to-br from-blue-600/10 to-transparent">
                    <img
                      src={personalInfo.profileImage}
                      alt={personalInfo.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  
                  {/* Floating Elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-600/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-blue-500/30">
                    <span className="text-blue-400 font-bold text-sm">3+</span>
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-purple-600/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-purple-500/30">
                    <span className="text-purple-400 font-bold text-xs">50+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button onClick={scrollToAbout} className="text-slate-400 hover:text-blue-400 transition-colors duration-300">
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
};

export default Hero;