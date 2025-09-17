import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Code, Server, Database, Image, GitBranch, Layers } from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [loading, setLoading] = useState(true);

  // Icon mapping
  const iconMap = {
    code: <Code className="w-8 h-8" />,
    components: <Layers className="w-8 h-8" />,
    image: <Image className="w-8 h-8" />,
    server: <Server className="w-8 h-8" />,
    database: <Database className="w-8 h-8" />,
    "git-branch": <GitBranch className="w-8 h-8" />
  };

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await axios.get(`${API}/skills`);
        setSkills(response.data);
      } catch (error) {
        console.error('Error fetching skills:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  // Auto-play carousel
  useEffect(() => {
    if (isAutoPlaying && skills.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === skills.length - 1 ? 0 : prevIndex + 1
        );
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, skills.length]);

  const nextSlide = () => {
    setCurrentIndex(currentIndex === skills.length - 1 ? 0 : currentIndex + 1);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? skills.length - 1 : currentIndex - 1);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  if (loading) {
    return (
      <section id="skills" className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-400">Yuklanmoqda...</p>
          </div>
        </div>
      </section>
    );
  }

  if (skills.length === 0) {
    return (
      <section id="skills" className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <p className="text-red-400">Ko'nikmalar ma'lumotlarini yuklashda xatolik yuz berdi</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="skills" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Ko'nikmalarim
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Men ishlagan texnologiyalar va ulardagi tajribam darajasi
            </p>
          </div>

          {/* Skills Carousel */}
          <div className="relative">
            
            {/* Main Carousel Container */}
            <div className="relative overflow-hidden rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {skills.map((skill, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <div className="p-12 text-center">
                      
                      {/* Skill Icon */}
                      <div className="mb-8">
                        <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center border border-blue-500/30">
                          <div className="text-blue-400">
                            {iconMap[skill.icon] || <Code className="w-8 h-8" />}
                          </div>
                        </div>
                      </div>

                      {/* Skill Info */}
                      <div className="mb-8">
                        <h3 className="text-3xl font-bold text-white mb-2">
                          {skill.name}
                        </h3>
                        <span className="inline-block bg-blue-600/20 text-blue-400 px-4 py-2 rounded-full text-sm font-medium border border-blue-500/30">
                          {skill.category}
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="max-w-md mx-auto">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-slate-300 font-medium">Tajriba darajasi</span>
                          <span className="text-blue-400 font-bold">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-3">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-slate-800/80 hover:bg-slate-700 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 border border-slate-600"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-slate-800/80 hover:bg-slate-700 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 border border-slate-600"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-3">
            {skills.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-blue-500 scale-125' 
                    : 'bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          {/* Auto-play Toggle */}
          <div className="text-center mt-6">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className={`text-sm px-4 py-2 rounded-lg transition-colors duration-300 ${
                isAutoPlaying 
                  ? 'text-blue-400 bg-blue-500/20 border border-blue-500/30' 
                  : 'text-slate-400 bg-slate-800/50 border border-slate-600'
              }`}
            >
              {isAutoPlaying ? 'Avtomatik o\'tishni to\'xtatish' : 'Avtomatik o\'tishni yoqish'}
            </button>
          </div>

          {/* Skills Grid Overview */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-16">
            {skills.map((skill, index) => (
              <div 
                key={index}
                onClick={() => goToSlide(index)}
                className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border ${
                  index === currentIndex
                    ? 'bg-blue-600/20 border-blue-500/50 transform scale-105'
                    : 'bg-slate-800/30 border-slate-700 hover:bg-slate-800/50 hover:border-slate-600'
                }`}
              >
                <div className="text-center">
                  <div className="text-blue-400 mb-2 flex justify-center">
                    {iconMap[skill.icon] || <Code className="w-6 h-6" />}
                  </div>
                  <h4 className="text-white font-medium text-sm mb-1">{skill.name}</h4>
                  <p className="text-slate-400 text-xs">{skill.level}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;