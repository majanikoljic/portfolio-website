import { useEffect, useRef } from "react";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";

const Skills = () => {
  const skillsRef = useRef<HTMLDivElement>(null);

  const technicalSkills = [
    { name: "JavaScript / React", percentage: 90 },
    { name: "HTML / CSS", percentage: 90 },
    { name: "React Router", percentage: 85 },
    { name: "Python", percentage: 85 },
    { name: "Node.js / Express", percentage: 80 },
    { name: "MongoDB / MERN Stack", percentage: 80 },
    { name: "Git / Version Control", percentage: 85 },
    { name: "Responsive Design", percentage: 85 },
  ];

  const technologies = [
    { name: "HTML", icon: "🌐" },
    { name: "CSS", icon: "🎨" },
    { name: "JavaScript", icon: "📜" },
    { name: "React", icon: "⚛️" },
    { name: "Python", icon: "🐍" },
    { name: "Node.js", icon: "🟢" },
    { name: "Express", icon: "🚀" },
    { name: "MongoDB", icon: "🍃" },
    { name: "Git", icon: "🔧" },
    { name: "Bootstrap", icon: "💎" },
    { name: "REST APIs", icon: "🔗" },
    { name: "JSON", icon: "📋" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('[data-progress]');
            progressBars.forEach((bar) => {
              const target = parseInt(bar.getAttribute('data-progress') || '0');
              setTimeout(() => {
                const progressElement = bar.querySelector('.progress-fill');
                if (progressElement) {
                  (progressElement as HTMLElement).style.width = `${target}%`;
                }
              }, 200);
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Skills & Technologies
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A comprehensive toolkit honed through years of hands-on experience
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12" ref={skillsRef}>
          {/* Technical Skills */}
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-8">
              Technical Skills
            </h3>
            <div className="space-y-6">
              {technicalSkills.map((skill, index) => (
                <div key={index} data-progress={skill.percentage}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-slate-700">
                      {skill.name}
                    </span>
                    <span className="text-slate-500 font-medium">
                      {skill.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="progress-fill bg-gradient-to-r from-blue-600 to-violet-600 h-3 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: "0%" }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack */}
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-8">
              Technology Stack
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {technologies.map((tech, index) => (
                <Card
                  key={index}
                  className="bg-gray-50 p-4 rounded-xl text-center hover:bg-blue-50 hover:shadow-md transition-all duration-300 transform hover:scale-105"
                >
                  <div className="text-3xl mb-2">{tech.icon}</div>
                  <div className="font-medium text-slate-700">{tech.name}</div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
