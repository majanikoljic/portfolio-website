import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Software Engineer",
      company: "Freelance & Personal Projects",
      duration: "2021 - Present",
      description:
        "Developing full-stack web applications using modern technologies like React, Node.js, and MongoDB. Focused on creating user-centered experiences and implementing clean, scalable code practices.",
      color: "bg-blue-600",
      side: "left",
    },
    {
      title: "Software Engineering Program",
      company: "Springboard",
      duration: "2023 - 2024",
      description:
        "Completed comprehensive Software Engineering bootcamp with hands-on experience in full-stack web development, modern coding practices, and industry-standard workflows.",
      color: "bg-violet-600",
      side: "right",
    },
    {
      title: "Computer Science Coursework",
      company: "College Studies",
      duration: "2020 - 2021",
      description:
        "Completed foundational computer science coursework covering programming fundamentals, data structures, algorithms, and software development principles.",
      color: "bg-green-600",
      side: "left",
    },
  ];

  const handleDownloadResume = () => {
    // Create a dummy PDF download
    const link = document.createElement("a");
    link.href = "#";
    link.download = "Maja_Nikoljic_Full_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            My journey through various roles and companies
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-600 to-violet-600 hidden md:block"></div>

          {/* Experiences */}
          {experiences.map((experience, index) => (
            <div
              key={index}
              className={`relative flex justify-between items-center w-full mb-12 ${
                experience.side === "right" ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="w-full md:w-5/12 md:pr-8 md:text-right">
                <Card className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-0">
                    <h3 className="text-xl font-bold text-slate-800 mb-2">
                      {experience.title}
                    </h3>
                    <h4 className="text-lg font-medium text-blue-600 mb-2">
                      {experience.company}
                    </h4>
                    <p className="text-slate-500 mb-3">{experience.duration}</p>
                    <p className="text-slate-600">{experience.description}</p>
                  </CardContent>
                </Card>
              </div>
              <div
                className={`absolute left-1/2 transform -translate-x-1/2 w-4 h-4 ${experience.color} rounded-full border-4 border-white shadow-lg hidden md:block`}
              ></div>
              <div className="hidden md:block md:w-5/12"></div>
            </div>
          ))}
        </div>

        {/* Download Resume Button */}
        <div className="text-center mt-16">
          <Button
            onClick={handleDownloadResume}
            className="bg-gradient-to-r from-blue-600 to-violet-600 text-white px-8 py-4 rounded-lg font-medium hover:from-blue-700 hover:to-violet-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Download className="w-4 h-4 mr-2" />
            Download Full Resume
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Experience;
