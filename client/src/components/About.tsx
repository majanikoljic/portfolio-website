import { Card } from "@/components/ui/card";

const About = () => {
  const stats = [
    { value: "4+", label: "Years Experience", color: "bg-violet-50 text-violet-600" },
    { value: "10+", label: "Technologies", color: "bg-orange-50 text-orange-600" },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            About Me
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Full-Stack Software Engineer specializing in React, Node.js, and modern web technologies. 
            Fresh graduate from Springboard's intensive program with proven expertise in building 
            production-ready applications that deliver exceptional user experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-slate-600 leading-relaxed">
              As a Software Engineer who recently completed an intensive full-stack development program through Springboard, 
              I bring fresh expertise in modern web technologies and proven ability to build production-ready applications. 
              My portfolio demonstrates proficiency across the entire development lifecycle, from responsive frontend interfaces 
              to robust backend systems, with a focus on creating exceptional user experiences.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              I excel at translating complex problems into elegant, scalable solutions while maintaining clean, 
              maintainable code. My collaborative approach and eagerness to learn make me a valuable team player 
              who's ready to contribute from day one. I'm actively seeking opportunities to apply my skills 
              in a dynamic environment where I can drive meaningful impact while continuing to grow as a developer.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              {stats.map((stat, index) => (
                <Card
                  key={index}
                  className={`text-center p-6 rounded-xl ${stat.color.split(' ')[0]}`}
                >
                  <div className={`text-3xl font-bold mb-2 ${stat.color.split(' ')[1]}`}>
                    {stat.value}
                  </div>
                  <div className="text-slate-600 font-medium">{stat.label}</div>
                </Card>
              ))}
            </div>
          </div>

          <div className="lg:order-first">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Modern tech setup with multiple monitors"
              className="rounded-2xl shadow-xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
