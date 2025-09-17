import React, { useState, useEffect } from "react";
import { User, Award, Users, Briefcase, GraduationCap } from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const About = () => {
  const [aboutInfo, setAboutInfo] = useState(null);
  const [personalInfo, setPersonalInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [aboutResponse, personalResponse] = await Promise.all([
          axios.get(`${API}/about-info`),
          axios.get(`${API}/personal-info`)
        ]);
        setAboutInfo(aboutResponse.data);
        setPersonalInfo(personalResponse.data);
      } catch (error) {
        console.error('Error fetching about info:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <section id="about" className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-400">Yuklanmoqda...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!aboutInfo) {
    return (
      <section id="about" className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <p className="text-red-400">Ma'lumotlarni yuklashda xatolik yuz berdi</p>
          </div>
        </div>
      </section>
    );
  }

  const stats = [
    {
      icon: <Award className="w-8 h-8" />,
      value: aboutInfo.experience,
      label: "Tajriba"
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      value: aboutInfo.projects,
      label: "Loyihalar"
    },
    {
      icon: <Users className="w-8 h-8" />,
      value: aboutInfo.clients,
      label: "Mijozlar"
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-800/50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Men haqimda
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Mening yo'lim, tajribam va maqsadlarim haqida batafsil ma'lumot
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Image */}
            <div className="relative">
              <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=500&fit=crop"
                  alt="About me"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent"></div>
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-6 -right-6 bg-slate-900/90 backdrop-blur-sm border border-slate-700 rounded-xl p-6 max-w-xs">
                <div className="flex items-center gap-3 mb-2">
                  <User className="w-6 h-6 text-blue-400" />
                  <h3 className="text-white font-semibold">Mening maqsadim</h3>
                </div>
                <p className="text-slate-300 text-sm">
                  Har bir loyihada innovatsiya va sifatni birlashtirish
                </p>
              </div>
            </div>

            {/* Right Side - Content */}
            <div>
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Kuchli texnik asoslar bilan
                </h3>
                <p className="text-slate-300 text-lg leading-relaxed mb-6">
                  {aboutInfo.bio}
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-slate-300">Frontend va Backend development</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-slate-300">UI/UX dizayn va Photoshop</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-slate-300">Zamonaviy veb-texnologiyalar</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-slate-900/50 rounded-xl border border-slate-700">
                    <div className="text-blue-400 mb-2 flex justify-center">
                      {stat.icon}
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-slate-400 text-sm">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div>
                <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <GraduationCap className="w-6 h-6 text-blue-400" />
                  Ta'lim
                </h4>
                <div className="space-y-3">
                  {aboutInfo.education.map((edu, index) => (
                    <div key={index} className="bg-slate-900/30 rounded-lg p-4 border border-slate-700">
                      <h5 className="text-white font-medium">{edu.degree}</h5>
                      <p className="text-slate-400 text-sm">{edu.institution}</p>
                      <p className="text-blue-400 text-sm">{edu.year}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;