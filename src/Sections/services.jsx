import React from "react";

function Services() {
  const services = [
    {
      icon: "🎨",
      title: "Perfect UI design",
      description:
        "Creating beautiful and intuitive user interfaces that users love.",
    },
    {
      icon: "⚛️",
      title: "React Development",
      description:
        "Building dynamic and interactive web applications with React.",
    },
    {
      icon: "🎯",
      title: "Web Development",
      description: "Crafting responsive websites that work on all devices.",
    },
    {
      icon: "📱",
      title: "Mobile Responsive",
      description: "Ensuring your website looks perfect on every screen size.",
    },
    {
      icon: "⚡",
      title: "Performance",
      description: "Optimizing code and assets for lightning-fast load times.",
    },
    {
      icon: "🔧",
      title: "Maintenance",
      description: "Providing ongoing support and updates for your projects.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 md:mb-20" data-aos="fade-up">
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            I offer a wide range of web development and design services to help
            bring your projects to life.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 sm:p-8 hover:from-yellow-600 hover:to-gray-900 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <p className="text-4xl sm:text-5xl mb-4">{service.icon}</p>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;
