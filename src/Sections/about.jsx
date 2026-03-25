import React from "react";
import IMG5 from "../assets/IMG5.jpg";

function About() {
  const stats = [
    { number: "3+", label: "Projects Completed", icon: "📁" },
    { number: "1+", label: "Years Experience", icon: "⏱️" },
    { number: "70%", label: "Client Satisfaction", icon: "⭐" },
  ];

  const contactInfo = [
    { icon: "✉️", label: "Email", value: "kogibigman@gmail.com" },
    { icon: "📞", label: "Phone", value: "+234 904 2730 998" },
    { icon: "📍", label: "Location", value: "Port-Harcourt" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          <div data-aos="fade-right">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl">
              <div className="relative mx-auto w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 mb-6 sm:mb-8">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-600 to-yellow-900 rounded-full blur-2xl opacity-20"></div>
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-yellow-600">
                  <img
                    src={IMG5}
                    alt="Kogi Ryker"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="text-center mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  Kogi Ryker Superior
                </h3>
                <p className="text-lg text-yellow-600 font-semibold">
                  Front-End Developer & Prompt Engineer
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-3 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors"
                  >
                    <span className="text-2xl">{info.icon}</span>
                    <div>
                      <p className="text-xs text-gray-400">{info.label}</p>
                      <p className="text-sm text-white font-medium">
                        {info.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div data-aos="fade-left" data-aos-delay="200">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  Passionate About Creating{" "}
                  <span className="text-yellow-600">Digital Experiences</span>
                </h2>
              </div>

              <div className="space-y-4">
                <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                  I'm a dedicated front-end developer with a passion for
                  crafting beautiful, functional, and user-centric digital
                  experiences. With expertise in modern web technologies, I
                  transform ideas into pixel-perfect websites that engage and
                  delight users.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  My journey in web development has been driven by continuous
                  learning and a commitment to excellence. I love collaborating
                  with teams and clients to bring their visions to life while
                  maintaining the highest standards of code quality and design.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 py-6">
                {[
                  "React",
                  "Tailwind CSS",
                  "JavaScript",
                  "Responsive Design",
                ].map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-gray-800 hover:bg-yellow-600 hover:text-black text-gray-300 rounded-lg text-sm font-medium transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-5 pt-8 border-t border-gray-700">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <p className="text-4xl font-bold text-yellow-600 mb-2">
                      {stat.icon} {stat.number}
                    </p>
                    <p className="text-sm text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
