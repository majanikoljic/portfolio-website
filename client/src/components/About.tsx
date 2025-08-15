import { Card } from "@/components/ui/card";

const About = () => {
  const stats = [
    { value: "4+", label: "Projects Completed", color: "bg-blue-50 text-blue-600" },
    { value: "3+", label: "Years Experience", color: "bg-violet-50 text-violet-600" },
    { value: "1+", label: "Happy Clients", color: "bg-green-50 text-green-600" },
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
            Passionate Software Engineer with 3+ years of experience building modern
            web applications
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-slate-600 leading-relaxed">
              I've recently completed a comprehensive Software Engineering program through Springboard,
              where I gained hands-on experience in full-stack web development and modern coding practices.
              I'm continuing to expand my skills through ongoing learning, driven by a passion for building
              thoughtful, user-centered web experiences.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              I thrive on solving problems, collaborating with others, and bringing creative ideas to life
              through clean, scalable code. I'm especially drawn to opportunities where I can contribute to
              impactful projects, grow as a developer, and stay at the forefront of an ever-evolving tech landscape.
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
