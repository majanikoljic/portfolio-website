import { Download, Code, Github, Linkedin, Twitter, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const handleDownloadResume = () => {
    // Create a dummy PDF download
    const link = document.createElement("a");
    link.href = "#";
    link.download = "Maja_Nikoljic_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewWork = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-violet-50 pt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-slide-up">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 mb-6 leading-tight">
            Hi, I'm{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">
              Maja Nikoljic
            </span>
          </h1>
          <h2 className="text-xl sm:text-2xl text-slate-600 mb-8 font-medium">
            Software Engineer
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
            I've recently completed a comprehensive Software Engineering program through Springboard,
            where I gained hands-on experience in full-stack web development and modern coding practices.
            Passionate about building thoughtful, user-centered web experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={handleViewWork}
              className="bg-gradient-to-r from-blue-600 to-violet-600 text-white px-8 py-4 rounded-lg font-medium hover:from-blue-700 hover:to-violet-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <Code className="w-4 h-4 mr-2" />
              View My Work
            </Button>
            <Button
              onClick={handleDownloadResume}
              variant="outline"
              className="border-2 border-slate-300 text-slate-700 px-8 py-4 rounded-lg font-medium hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Resume
            </Button>
          </div>
          <div className="flex space-x-6 mt-8">
            <a
              href="https://github.com/majanikoljic"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-blue-600 transition-colors text-2xl transform hover:scale-110 duration-300"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/maja-nikoljic/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-blue-600 transition-colors text-2xl transform hover:scale-110 duration-300"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="#"
              className="text-slate-500 hover:text-blue-600 transition-colors text-2xl transform hover:scale-110 duration-300"
            >
              <Twitter size={24} />
            </a>
            <a
              href="#"
              className="text-slate-500 hover:text-blue-600 transition-colors text-2xl transform hover:scale-110 duration-300"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
        <div className="animate-fade-in lg:order-first order-last">
          <img
            src="https://images.unsplash.com/photo-1527689368864-3a821dbccc34?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
            alt="Professional developer workspace"
            className="rounded-2xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
