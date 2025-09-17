import React, { useState, useEffect } from "react";
import { ExternalLink, Github, Filter } from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [projectCategories, setProjectCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsResponse, categoriesResponse] = await Promise.all([
          axios.get(`${API}/projects`),
          axios.get(`${API}/project-categories`)
        ]);
        setProjects(projectsResponse.data);
        setProjectCategories(categoriesResponse.data);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCategoryChange = async (category) => {
    setSelectedCategory(category);
    setLoading(true);
    try {
      const response = await axios.get(`${API}/projects${category !== "All" ? `?category=${category}` : ""}`);
      setProjects(response.data);
    } catch (error) {
      console.error('Error fetching filtered projects:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="projects" className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-400">Yuklanmoqda...</p>
          </div>
        </div>
      </section>
    );
  }

  const featuredProjects = projects.filter(project => project.featured);

  return (
    <section id="projects" className="py-20 bg-slate-800/50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Mening loyihalarim
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Men yaratgan va ustida ishlagan loyihalarning namunalari
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center gap-2 text-slate-400 mb-2">
              <Filter size={20} />
              <span>Kategoriya:</span>
            </div>
            {projectCategories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white transform scale-105'
                    : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Featured Projects Banner */}
          {featuredProjects.length > 0 && selectedCategory === "All" && (
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                Asosiy loyihalar
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                {featuredProjects.map((project) => (
                  <div key={project.id} className="group relative overflow-hidden rounded-2xl bg-slate-900/50 border border-slate-700 hover:border-blue-500/50 transition-all duration-300">
                    
                    {/* Project Image */}
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                      
                      {/* Featured Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                          Asosiy
                        </span>
                      </div>

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="flex gap-4">
                          <a
                            href={project.liveUrl}
                            className="bg-white/90 hover:bg-white text-slate-900 p-3 rounded-full transition-all duration-300 hover:scale-110"
                          >
                            <ExternalLink size={20} />
                          </a>
                          <a
                            href={project.githubUrl}
                            className="bg-white/90 hover:bg-white text-slate-900 p-3 rounded-full transition-all duration-300 hover:scale-110"
                          >
                            <Github size={20} />
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-6">
                      <div className="mb-3">
                        <span className="inline-block bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-sm font-medium border border-blue-500/30">
                          {project.category}
                        </span>
                      </div>
                      <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                        {project.title}
                      </h4>
                      <p className="text-slate-400 mb-4 leading-relaxed">
                        {project.description}
                      </p>
                      
                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, index) => (
                          <span
                            key={index}
                            className="bg-slate-800/50 text-slate-300 px-3 py-1 rounded-lg text-sm border border-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* All Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="group relative overflow-hidden rounded-xl bg-slate-900/30 border border-slate-700 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105">
                
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                  
                  {/* Hover Actions */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.liveUrl}
                      className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
                    >
                      <ExternalLink size={16} />
                    </a>
                    <a
                      href={project.githubUrl}
                      className="bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
                    >
                      <Github size={16} />
                    </a>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="mb-2">
                    <span className="inline-block bg-blue-600/20 text-blue-400 px-2 py-1 rounded text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                    {project.title}
                  </h4>
                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <span
                        key={index}
                        className="bg-slate-800/50 text-slate-300 px-2 py-1 rounded text-xs border border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-slate-400 text-xs px-2 py-1">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {projects.length === 0 && !loading && (
            <div className="text-center py-12">
              <div className="text-slate-400 text-lg mb-4">
                Bu kategoriyada loyihalar topilmadi
              </div>
              <button
                onClick={() => handleCategoryChange("All")}
                className="text-blue-400 hover:text-blue-300 font-medium"
              >
                Barcha loyihalarni ko'rish
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;