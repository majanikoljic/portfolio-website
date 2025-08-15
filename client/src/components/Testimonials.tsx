import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      text: "Alex delivered exceptional work on our e-commerce platform. His attention to detail and problem-solving skills are outstanding. Highly recommended!",
      name: "John Doe",
      position: "CEO, TechStart",
      initials: "JD",
      gradient: "from-blue-400 to-violet-400",
    },
    {
      text: "Working with Alex was a pleasure. He's professional, communicative, and delivers high-quality code. Our project was completed on time and exceeded expectations.",
      name: "Sarah Miller",
      position: "Product Manager, InnovateCo",
      initials: "SM",
      gradient: "from-green-400 to-blue-400",
    },
    {
      text: "Alex's technical expertise and ability to explain complex concepts made our collaboration seamless. He's definitely someone I'd want on my team again.",
      name: "Mike Johnson",
      position: "Lead Developer, DevCorp",
      initials: "MJ",
      gradient: "from-purple-400 to-pink-400",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            What People Say
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Testimonials from colleagues and clients I've had the pleasure to
            work with
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="text-slate-600 mb-4 italic">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div
                    className={`w-12 h-12 bg-gradient-to-r ${testimonial.gradient} rounded-full flex items-center justify-center text-white font-bold mr-3`}
                  >
                    {testimonial.initials}
                  </div>
                  <div>
                    <div className="font-medium text-slate-800">
                      {testimonial.name}
                    </div>
                    <div className="text-slate-500 text-sm">
                      {testimonial.position}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
