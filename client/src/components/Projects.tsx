import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";

const Projects = () => {

  const projects = [
    {
      id: 1,
      title: "Maison de Café",
      description:
        "A modern café website built with React and responsive design. Features an elegant menu display, location information, and online ordering system with a warm, inviting user interface.",
      image:
        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React.js", "Tailwind CSS", "Framer Motion", "GSAP", "Git", "Netlify"],
      category: "web",
    },
    {
      id: 2,
      title: "Maja's Bakery",
      description:
        "A delightful bakery showcase website featuring product galleries, custom order forms, and integrated payment processing. Built with modern web technologies and optimized for mobile users.",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Full Stack", "React.js", "Node.js", "MongoDB"],
      category: "web",
    },
    {
      id: 3,
      title: "Space Travel",
      description:
        "An immersive space exploration application with interactive planet information, mission planning tools, and stunning visual effects. Features real-time space data and educational content.",
      image:
        "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React.js", "React Router", "Node.js", "Netlify", "CSS Modules", "Git"],
      category: "web",
    },
    {
      id: 4,
      title: "Star Destroyer",
      description:
        "An interactive space-themed game built with modern web technologies. Features engaging gameplay, score tracking, and responsive controls optimized for both desktop and mobile devices.",
      image:
        "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React.js", "JavaScript", "CSS"],
      category: "web",
    },
    {
      id: 5,
      title: "Rating Website",
      description:
        "An interactive star rating application that allows users to submit feedback through an intuitive 5-star rating system. Built with modern JavaScript and featuring a clean, user-friendly interface with smooth interactions.",
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["JavaScript", "CSS", "HTML", "Vite", "Netlify"],
      category: "web",
    },
  ];


  const filteredProjects = projects;

  const getTechColor = (tech: string) => {
    const colors: Record<string, string> = {
      "React.js": "bg-blue-100 text-blue-600",
      "Node.js": "bg-green-100 text-green-600",
      MongoDB: "bg-purple-100 text-purple-600",
      JavaScript: "bg-yellow-100 text-yellow-600",
      CSS: "bg-pink-100 text-pink-600",
      "Tailwind CSS": "bg-teal-100 text-teal-600",
      "Framer Motion": "bg-indigo-100 text-indigo-600",
      GSAP: "bg-red-100 text-red-600",
      Git: "bg-orange-100 text-orange-600",
      Netlify: "bg-cyan-100 text-cyan-600",
      "React Router": "bg-blue-100 text-blue-600",
      "CSS Modules": "bg-pink-100 text-pink-600",
      HTML: "bg-gray-100 text-gray-600",
      Vite: "bg-purple-100 text-purple-600",
      "Full Stack": "bg-gradient-to-r from-blue-100 to-green-100 text-gray-700",
    };
    return colors[tech] || "bg-gray-100 text-gray-600";
  };

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Projects
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A collection of projects that showcase my skills and passion for
            development
          </p>
        </div>


        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-slate-800">
                    {project.title}
                  </h3>
                  <div className="flex space-x-2">
                    <a
                      href={
                        project.id === 1 
                          ? "https://github.com/majanikoljic/coffee" 
                          : project.id === 2 
                          ? "https://github.com/majanikoljic/bakery-frontend"
                          : project.id === 3
                          ? "https://github.com/majanikoljic/Space-Travel"
                          : project.id === 4
                          ? "https://github.com/majanikoljic/Side-Effects"
                          : project.id === 5
                          ? "https://github.com/majanikoljic/rating-app"
                          : "https://github.com/majanikoljic"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-blue-600 transition-colors"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href={
                        project.id === 1 
                          ? "https://maisondecafe.netlify.app/" 
                          : project.id === 2 
                          ? "https://majas-bakery-shop.netlify.app/"
                          : project.id === 3
                          ? "https://travel-tospace.netlify.app/"
                          : project.id === 4
                          ? "https://star-destroyer.netlify.app/"
                          : project.id === 5
                          ? "https://majas-rating-app.netlify.app/"
                          : "#"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-blue-600 transition-colors"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
                <p className="text-slate-600 mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getTechColor(
                        tech
                      )}`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            onClick={() => window.open('https://github.com/majanikoljic', '_blank')}
            className="bg-white text-slate-700 border-2 border-slate-300 px-8 py-4 rounded-lg font-medium hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
          >
            <Github className="w-4 h-4 mr-2" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
